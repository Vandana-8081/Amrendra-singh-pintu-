import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import type { BlogCategory, BlogDatabase, BlogPost, BlogStatus, PaginatedBlogsResult } from './blog-types';
import { INITIAL_BLOG_DB } from './blog-seed';
import { sanitizeRichHtml, slugifyTitle, stripHtml } from './blog-security';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'blogs.json');

async function ensureDbFile(): Promise<BlogDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as BlogDatabase;
    if (Array.isArray(parsed.posts) && Array.isArray(parsed.categories)) {
      return parsed;
    }
  } catch {
    // Initialize file with seed data on first read
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(INITIAL_BLOG_DB, null, 2), 'utf8');
  return structuredClone(INITIAL_BLOG_DB);
}

async function writeDb(db: BlogDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

export function isPostPubliclyVisible(post: BlogPost, now = Date.now()): boolean {
  if (post.status === 'published') return true;
  if (post.status === 'scheduled' && post.scheduledAt) {
    const t = Date.parse(post.scheduledAt);
    return Number.isFinite(t) && t <= now;
  }
  return false;
}

function effectiveDateMs(post: BlogPost): number {
  return Date.parse(post.publishedAt || post.scheduledAt || post.createdAt) || 0;
}

export async function listPublicBlogs(opts: {
  category?: string;
  q?: string;
  page?: number;
  limit?: number;
} = {}): Promise<PaginatedBlogsResult> {
  const db = await ensureDbFile();
  const now = Date.now();
  const page = Math.max(1, Number(opts.page || 1));
  const limit = Math.min(24, Math.max(1, Number(opts.limit || 6)));
  const category = (opts.category || '').trim();
  const q = (opts.q || '').trim().toLowerCase();

  let visible = db.posts
    .filter((p) => isPostPubliclyVisible(p, now))
    .sort((a, b) => effectiveDateMs(b) - effectiveDateMs(a));

  const isUnfiltered = (!category || category === 'all' || category === 'सभी') && !q;
  const featured = isUnfiltered ? visible.find((p) => p.featured) || visible[0] || null : null;

  if (category && category !== 'all' && category !== 'सभी') {
    visible = visible.filter((p) => p.category === category);
  }
  if (q) {
    visible = visible.filter((p) =>
      [p.title, p.excerpt, p.category, p.location, p.author, ...p.tags]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }

  const listItems = featured && isUnfiltered ? visible.filter((p) => p.id !== featured.id) : visible;
  const total = listItems.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const items = listItems.slice(start, start + limit);

  return {
    items,
    featured,
    total,
    page,
    limit,
    totalPages,
    hasMore: page < totalPages,
  };
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  const db = await ensureDbFile();
  const now = Date.now();
  return db.posts.filter((p) => isPostPubliclyVisible(p, now)).map((p) => p.slug);
}

export async function getAllPublicBlogs(): Promise<BlogPost[]> {
  const db = await ensureDbFile();
  const now = Date.now();
  return db.posts
    .filter((post) => isPostPubliclyVisible(post, now))
    .sort((a, b) => effectiveDateMs(b) - effectiveDateMs(a));
}

export async function getPublicBlogBySlug(slug: string): Promise<{ post: BlogPost; related: BlogPost[] } | null> {
  const db = await ensureDbFile();
  const now = Date.now();
  const visible = db.posts
    .filter((p) => isPostPubliclyVisible(p, now))
    .sort((a, b) => effectiveDateMs(b) - effectiveDateMs(a));
  const post = visible.find((p) => p.slug === slug);
  if (!post) return null;

  const sameCat = visible.filter((p) => p.id !== post.id && p.category === post.category);
  const devPriority = ['जनसेवा एवं सामाजिक कार्य', 'सरकारी योजनाएँ'];
  const priorityMatches =
    post.category === 'विकास कार्य'
      ? visible.filter((p) => p.id !== post.id && devPriority.includes(p.category))
      : [];
  const usedIds = new Set([post.id, ...sameCat.map((p) => p.id), ...priorityMatches.map((p) => p.id)]);
  const others = visible.filter((p) => !usedIds.has(p.id));
  const related = [...sameCat, ...priorityMatches, ...others].slice(0, 3);
  return { post, related };
}

export async function listAdminBlogs(opts: {
  q?: string;
  category?: string;
  status?: string;
  date?: string;
} = {}): Promise<BlogPost[]> {
  const db = await ensureDbFile();
  let items = [...db.posts].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  if (opts.status && opts.status !== 'all') {
    items = items.filter((p) => p.status === opts.status);
  }
  if (opts.category && opts.category !== 'all') {
    items = items.filter((p) => p.category === opts.category);
  }
  if (opts.date) {
    items = items.filter((p) => (p.publishedAt || p.scheduledAt || p.createdAt).slice(0, 10) === opts.date);
  }
  if (opts.q && opts.q.trim()) {
    const q = opts.q.trim().toLowerCase();
    items = items.filter((p) =>
      [p.title, p.slug, p.category, p.location, p.author, ...p.tags].join(' ').toLowerCase().includes(q)
    );
  }
  return items;
}

export async function getAdminBlogById(id: string): Promise<BlogPost | null> {
  const db = await ensureDbFile();
  return db.posts.find((p) => p.id === id) || null;
}

function uniqueSlug(base: string, posts: BlogPost[], excludeId?: string): string {
  const clean = slugifyTitle(base || 'blog');
  let candidate = clean;
  let counter = 2;
  while (posts.some((p) => p.slug === candidate && p.id !== excludeId)) {
    candidate = `${clean}-${counter}`;
    counter += 1;
  }
  return candidate;
}

export interface BlogInputPayload {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  category: string;
  location?: string;
  author?: string;
  featuredImage?: string;
  gallery?: string[];
  videoUrl?: string;
  quote?: string;
  tags?: string[];
  status?: BlogStatus;
  featured?: boolean;
  publishedAt?: string | null;
  scheduledAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export async function createBlog(input: BlogInputPayload): Promise<BlogPost> {
  const db = await ensureDbFile();
  const nowIso = new Date().toISOString();
  const title = input.title.trim();
  const cleanContent = sanitizeRichHtml(input.content || '');
  const plainText = stripHtml(cleanContent);
  const excerpt = (input.excerpt || '').trim() || plainText.slice(0, 180);
  const status: BlogStatus = input.status === 'published' || input.status === 'scheduled' ? input.status : 'draft';
  const slug = uniqueSlug(input.slug?.trim() || title, db.posts);

  const post: BlogPost = {
    id: `blog-${crypto.randomBytes(5).toString('hex')}`,
    title,
    slug,
    excerpt,
    content: cleanContent,
    category: input.category.trim(),
    location: (input.location || '').trim() || 'अमेठी, उत्तर प्रदेश',
    author: (input.author || '').trim() || 'अमरेंद्र सिंह पिंटू जी',
    featuredImage: (input.featuredImage || '').trim(),
    gallery: Array.isArray(input.gallery) ? input.gallery.filter(Boolean) : [],
    videoUrl: (input.videoUrl || '').trim(),
    quote: (input.quote || '').trim(),
    tags: Array.isArray(input.tags) ? input.tags.map((t) => t.trim()).filter(Boolean) : [],
    status,
    featured: Boolean(input.featured),
    publishedAt: status === 'published' ? input.publishedAt || nowIso : input.publishedAt || null,
    scheduledAt: status === 'scheduled' ? input.scheduledAt || nowIso : null,
    seoTitle: (input.seoTitle || '').trim() || `${title} | अमरेंद्र सिंह पिंटू जी`,
    seoDescription: (input.seoDescription || '').trim() || excerpt.slice(0, 160),
    focusKeyword: (input.focusKeyword || '').trim(),
    ogImage: (input.ogImage || '').trim() || (input.featuredImage || '').trim(),
    canonicalUrl: (input.canonicalUrl || '').trim(),
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  db.posts.unshift(post);
  await writeDb(db);
  return post;
}

export async function updateBlog(id: string, input: Partial<BlogInputPayload>): Promise<BlogPost | null> {
  const db = await ensureDbFile();
  const idx = db.posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = db.posts[idx];
  const nowIso = new Date().toISOString();
  const title = input.title !== undefined ? input.title.trim() : existing.title;
  const content = input.content !== undefined ? sanitizeRichHtml(input.content) : existing.content;
  const plainText = stripHtml(content);
  const excerpt =
    input.excerpt !== undefined
      ? input.excerpt.trim() || plainText.slice(0, 180)
      : existing.excerpt;
  const status = input.status ?? existing.status;
  const slug =
    input.slug !== undefined
      ? uniqueSlug(input.slug.trim() || title, db.posts, id)
      : existing.slug;

  const updated: BlogPost = {
    ...existing,
    title,
    slug,
    excerpt,
    content,
    category: input.category !== undefined ? input.category.trim() : existing.category,
    location: input.location !== undefined ? input.location.trim() : existing.location,
    author: input.author !== undefined ? input.author.trim() : existing.author,
    featuredImage: input.featuredImage !== undefined ? input.featuredImage.trim() : existing.featuredImage,
    gallery: input.gallery !== undefined ? input.gallery.filter(Boolean) : existing.gallery,
    videoUrl: input.videoUrl !== undefined ? input.videoUrl.trim() : existing.videoUrl,
    quote: input.quote !== undefined ? input.quote.trim() : existing.quote,
    tags: input.tags !== undefined ? input.tags.map((t) => t.trim()).filter(Boolean) : existing.tags,
    status,
    featured: input.featured !== undefined ? Boolean(input.featured) : existing.featured,
    publishedAt:
      status === 'published'
        ? input.publishedAt || existing.publishedAt || nowIso
        : input.publishedAt !== undefined
          ? input.publishedAt
          : existing.publishedAt,
    scheduledAt:
      status === 'scheduled'
        ? input.scheduledAt || existing.scheduledAt || nowIso
        : null,
    seoTitle: input.seoTitle !== undefined ? input.seoTitle.trim() : existing.seoTitle,
    seoDescription: input.seoDescription !== undefined ? input.seoDescription.trim() : existing.seoDescription,
    focusKeyword: input.focusKeyword !== undefined ? input.focusKeyword.trim() : existing.focusKeyword,
    ogImage: input.ogImage !== undefined ? input.ogImage.trim() : existing.ogImage,
    canonicalUrl: input.canonicalUrl !== undefined ? input.canonicalUrl.trim() : existing.canonicalUrl,
    updatedAt: nowIso,
  };

  db.posts[idx] = updated;
  await writeDb(db);
  return updated;
}

export async function deleteBlog(id: string): Promise<boolean> {
  const db = await ensureDbFile();
  const next = db.posts.filter((p) => p.id !== id);
  if (next.length === db.posts.length) return false;
  db.posts = next;
  await writeDb(db);
  return true;
}

export async function duplicateBlog(id: string): Promise<BlogPost | null> {
  const db = await ensureDbFile();
  const src = db.posts.find((p) => p.id === id);
  if (!src) return null;
  const nowIso = new Date().toISOString();
  const copyTitle = `${src.title} (प्रतिलिपि)`;
  const copy: BlogPost = {
    ...src,
    id: `blog-${crypto.randomBytes(5).toString('hex')}`,
    title: copyTitle,
    slug: uniqueSlug(`${src.slug}-copy`, db.posts),
    status: 'draft',
    featured: false,
    publishedAt: null,
    scheduledAt: null,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  db.posts.unshift(copy);
  await writeDb(db);
  return copy;
}

// --- Categories ---
export async function listCategoriesWithCounts(): Promise<Array<BlogCategory & { count: number }>> {
  const db = await ensureDbFile();
  return db.categories.map((cat) => ({
    ...cat,
    count: db.posts.filter((p) => p.category === cat.name).length,
  }));
}

export async function createCategory(name: string, description?: string): Promise<BlogCategory> {
  const db = await ensureDbFile();
  const cleanName = name.trim();
  if (db.categories.some((c) => c.name === cleanName)) {
    throw new Error('CATEGORY_EXISTS');
  }
  const cat: BlogCategory = {
    id: `cat-${crypto.randomBytes(4).toString('hex')}`,
    name: cleanName,
    slug: slugifyTitle(cleanName),
    description: description?.trim(),
    createdAt: new Date().toISOString(),
  };
  db.categories.push(cat);
  await writeDb(db);
  return cat;
}

export async function updateCategory(id: string, name: string, description?: string): Promise<BlogCategory | null> {
  const db = await ensureDbFile();
  const cat = db.categories.find((c) => c.id === id);
  if (!cat) return null;
  const oldName = cat.name;
  const newName = name.trim();
  if (newName !== oldName && db.categories.some((c) => c.name === newName)) {
    throw new Error('CATEGORY_EXISTS');
  }
  cat.name = newName;
  cat.slug = slugifyTitle(newName);
  if (description !== undefined) cat.description = description.trim();
  // Keep posts referencing this category in sync
  if (oldName !== newName) {
    db.posts = db.posts.map((p) => (p.category === oldName ? { ...p, category: newName } : p));
  }
  await writeDb(db);
  return cat;
}

export async function deleteCategory(id: string): Promise<{ deleted: boolean; reason?: 'NOT_FOUND' | 'IN_USE'; count?: number }> {
  const db = await ensureDbFile();
  const cat = db.categories.find((c) => c.id === id);
  if (!cat) return { deleted: false, reason: 'NOT_FOUND' };
  const dependentCount = db.posts.filter((p) => p.category === cat.name).length;
  if (dependentCount > 0) {
    return { deleted: false, reason: 'IN_USE', count: dependentCount };
  }
  db.categories = db.categories.filter((c) => c.id !== id);
  await writeDb(db);
  return { deleted: true };
}
