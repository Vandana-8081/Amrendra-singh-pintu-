export type BlogStatus = 'draft' | 'scheduled' | 'published';

export interface BlogCategory {
  id: string;
  name: string;
  nameEn?: string;
  slug: string;
  description?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleEn?: string;
  slug: string;
  excerpt: string;
  excerptEn?: string;
  content: string;
  contentEn?: string;
  category: string;
  location: string;
  locationEn?: string;
  author: string;
  authorEn?: string;
  featuredImage: string;
  gallery: string[];
  videoUrl: string;
  quote: string;
  quoteEn?: string;
  tags: string[];
  tagsEn?: string[];
  status: BlogStatus;
  featured?: boolean;
  publishedAt: string | null;
  scheduledAt: string | null;
  seoTitle: string;
  seoTitleEn?: string;
  seoDescription: string;
  seoDescriptionEn?: string;
  focusKeyword: string;
  ogImage: string;
  canonicalUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogDatabase {
  categories: BlogCategory[];
  posts: BlogPost[];
}

export interface PaginatedBlogsResult {
  items: BlogPost[];
  featured: BlogPost | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}
