'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { BlogCategory, BlogPost, BlogStatus } from '../../lib/blog-types';
import { extractYouTubeId } from '../../lib/blog-utils';
import BlogEditor from './BlogEditor';
import BlogImageUploader from './BlogImageUploader';
import BlogSEO from './BlogSEO';
import BlogContent from '../blogs/BlogContent';

function localSlugify(title: string): string {
  const ascii = title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return ascii && ascii.length >= 3 ? ascii.slice(0, 80) : '';
}

export default function BlogForm({ initialPost }: { initialPost?: BlogPost }) {
  const router = useRouter();
  const isEdit = Boolean(initialPost);

  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [title, setTitle] = useState(initialPost?.title || '');
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialPost?.slug));
  const [category, setCategory] = useState(initialPost?.category || 'जनसेवा एवं सामाजिक कार्य');
  const [location, setLocation] = useState(initialPost?.location || 'अमेठी, उत्तर प्रदेश');
  const [author, setAuthor] = useState(initialPost?.author || 'अमरेंद्र सिंह पिंटू जी');
  const [publishedAt, setPublishedAt] = useState(
    (initialPost?.publishedAt || new Date().toISOString()).slice(0, 10)
  );
  const [scheduledAt, setScheduledAt] = useState(
    initialPost?.scheduledAt ? initialPost.scheduledAt.slice(0, 16) : ''
  );
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [featuredImage, setFeaturedImage] = useState(initialPost?.featuredImage || '');
  const [content, setContent] = useState(initialPost?.content || '<p></p>');
  const [quote, setQuote] = useState(initialPost?.quote || '');
  const [gallery, setGallery] = useState<string[]>(initialPost?.gallery || []);
  const [videoUrl, setVideoUrl] = useState(initialPost?.videoUrl || '');
  const [tags, setTags] = useState<string[]>(initialPost?.tags || ['अमेठी', 'जनसेवा']);
  const [tagInput, setTagInput] = useState('');
  const [status, setStatus] = useState<BlogStatus>(initialPost?.status || 'draft');
  const [featured, setFeatured] = useState(Boolean(initialPost?.featured));

  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle || '');
  const [seoDescription, setSeoDescription] = useState(initialPost?.seoDescription || '');
  const [focusKeyword, setFocusKeyword] = useState(initialPost?.focusKeyword || '');
  const [ogImage, setOgImage] = useState(initialPost?.ogImage || '');
  const [canonicalUrl, setCanonicalUrl] = useState(initialPost?.canonicalUrl || '');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmPublish, setConfirmPublish] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  useEffect(() => {
    fetch('/api/admin/categories', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { categories?: BlogCategory[] }) => {
        if (Array.isArray(d.categories) && d.categories.length > 0) {
          setCategories(d.categories);
          if (!initialPost?.category) {
            setCategory(d.categories[0].name);
          }
        }
      })
      .catch(() => {});
  }, [initialPost?.category]);

  function onTitleChange(val: string): void {
    setTitle(val);
    if (!slugTouched) {
      const gen = localSlugify(val);
      if (gen) setSlug(gen);
    }
  }

  function addTag(): void {
    const clean = tagInput.trim().replace(/^#/, '');
    if (clean && !tags.includes(clean)) {
      setTags((prev) => [...prev, clean]);
    }
    setTagInput('');
  }

  async function uploadGalleryFiles(files: FileList | null): Promise<void> {
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    setError('');
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: fd });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) throw new Error(data.error || 'Upload error');
        uploaded.push(data.url);
      }
      setGallery((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'गैलरी अपलोड विफल रहा।');
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  }

  function moveGallery(idx: number, dir: -1 | 1): void {
    const target = idx + dir;
    if (target < 0 || target >= gallery.length) return;
    const copy = [...gallery];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setGallery(copy);
  }

  async function submitWithStatus(nextStatus: BlogStatus): Promise<void> {
    setError('');
    setNotice('');
    if (!title.trim()) {
      setError('कृपया ब्लॉग का शीर्षक (Title) दर्ज करें।');
      return;
    }
    if (!category.trim()) {
      setError('कृपया श्रेणी (Category) चुनें।');
      return;
    }
    if (videoUrl.trim() && !extractYouTubeId(videoUrl)) {
      setError('कृपया मान्य YouTube URL दर्ज करें (उदा. https://www.youtube.com/watch?v=...)।');
      return;
    }
    if (nextStatus === 'scheduled' && !scheduledAt) {
      setError('निर्धारित (Scheduled) प्रकाशन के लिए तारीख़ और समय चुनें।');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title,
        slug,
        excerpt,
        content,
        category,
        location,
        author,
        featuredImage,
        gallery,
        videoUrl,
        quote,
        tags,
        status: nextStatus,
        featured,
        publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
        scheduledAt: nextStatus === 'scheduled' && scheduledAt ? new Date(scheduledAt).toISOString() : null,
        seoTitle,
        seoDescription,
        focusKeyword,
        ogImage,
        canonicalUrl,
      };

      const url = isEdit ? `/api/admin/blogs/${initialPost!.id}` : '/api/admin/blogs';
      const method = isEdit ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { post?: BlogPost; error?: string };
      if (!res.ok || !data.post) {
        throw new Error(data.error || 'सेव करने में त्रुटि हुई।');
      }

      setStatus(data.post.status);
      setSlug(data.post.slug);
      setConfirmPublish(false);
      setNotice(
        nextStatus === 'published'
          ? 'ब्लॉग सफलतापूर्वक प्रकाशित हो गया!'
          : nextStatus === 'scheduled'
            ? 'ब्लॉग प्रकाशन के लिए निर्धारित हो गया!'
            : 'ड्राफ़्ट सुरक्षित कर लिया गया।'
      );
      if (!isEdit) {
        router.push(`/admin/blogs/${data.post.id}/edit`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'त्रुटि हुई।');
    } finally {
      setSaving(false);
    }
  }

  const ytId = extractYouTubeId(videoUrl);

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <h1>{isEdit ? 'ब्लॉग संपादित करें' : 'नया ब्लॉग लिखें'}</h1>
          <p>प्रत्येक अनुभाग को क्रम से भरें और प्रकाशित करने से पहले प्रीव्यू अवश्य देखें।</p>
        </div>
      </div>

      {error ? <div className="adm-alert is-error" role="alert">{error}</div> : null}
      {notice ? <div className="adm-alert is-ok" role="status">{notice}</div> : null}

      <div className="adm-sections-stack">
        {/* SECTION A — BASIC INFORMATION */}
        <section className="adm-section-card">
          <h2>A. मूल जानकारी (Basic Information)</h2>
          <div className="adm-grid-2">
            <label className="adm-field">
              <span>शीर्षक (Title) *</span>
              <input
                type="text"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="अमेठी में जनसंवाद और जनसेवा के माध्यम से लोगों से जुड़ने का प्रयास"
                required
              />
            </label>
            <label className="adm-field">
              <span>Slug (URL)</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                placeholder="amethi-jansamvad-janseva"
              />
            </label>
          </div>

          <div className="adm-grid-2">
            <label className="adm-field">
              <span>श्रेणी (Category) *</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className="adm-field">
              <span>स्थान (Location)</span>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="अमेठी, उत्तर प्रदेश" />
            </label>
          </div>

          <div className="adm-grid-2">
            <label className="adm-field">
              <span>प्रकाशन तिथि (Publish Date)</span>
              <input type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} />
            </label>
            <label className="adm-field">
              <span>लेखक (Author)</span>
              <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="अमरेंद्र सिंह पिंटू जी" />
            </label>
          </div>

          <label className="adm-field">
            <span>संक्षिप्त सारांश (Excerpt)</span>
            <textarea
              rows={2}
              value={excerpt}
              maxLength={280}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="लेख का संक्षिप्त परिचय (खाली छोड़ने पर सामग्री से स्वतः बन जाएगा)"
            />
          </label>
        </section>

        {/* SECTION B — FEATURED IMAGE */}
        <section className="adm-section-card">
          <h2>B. फ़ीचर्ड इमेज (Featured Image)</h2>
          <BlogImageUploader value={featuredImage} onChange={setFeaturedImage} />
        </section>

        {/* SECTION C — ARTICLE CONTENT */}
        <section className="adm-section-card">
          <h2>C. लेख की मुख्य सामग्री (Article Content)</h2>
          <BlogEditor value={content} onChange={setContent} />
        </section>

        {/* SECTION D — SPECIAL QUOTE */}
        <section className="adm-section-card">
          <h2>D. विशेष संदेश / Quote (वैकल्पिक)</h2>
          <label className="adm-field">
            <span>हाइलाइटेड उद्धरण</span>
            <textarea
              rows={2}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="जनसेवा का अर्थ केवल सहायता पहुँचाना नहीं, बल्कि हर नागरिक के साथ सम्मान और विश्वास का रिश्ता निभाना है।"
            />
          </label>
        </section>

        {/* SECTION E — GALLERY */}
        <section className="adm-section-card">
          <h2>E. फ़ोटो गैलरी (Gallery)</h2>
          <div className="adm-gallery-actions">
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              onChange={(e) => void uploadGalleryFiles(e.target.files)}
            />
            <button type="button" className="adm-btn-secondary" onClick={() => galleryInputRef.current?.click()} disabled={uploadingGallery}>
              {uploadingGallery ? 'अपलोड हो रहा है...' : '+ एकाधिक तस्वीरें अपलोड करें'}
            </button>
          </div>
          {gallery.length > 0 ? (
            <div className="adm-gallery-grid">
              {gallery.map((src, i) => (
                <div key={`${src}-${i}`} className="adm-gal-item">
                  <img src={src} alt={`Gallery ${i + 1}`} />
                  <div className="adm-gal-bar">
                    <button type="button" onClick={() => moveGallery(i, -1)} disabled={i === 0} title="बाएँ">←</button>
                    <button type="button" onClick={() => moveGallery(i, 1)} disabled={i === gallery.length - 1} title="दाएँ">→</button>
                    <button type="button" className="is-del" onClick={() => setGallery((g) => g.filter((_, idx) => idx !== i))} title="हटाएँ">×</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="adm-muted-note">अभी कोई गैलरी तस्वीर नहीं जोड़ी गई है।</p>
          )}
        </section>

        {/* SECTION F — VIDEO */}
        <section className="adm-section-card">
          <h2>F. वीडियो (YouTube URL — वैकल्पिक)</h2>
          <label className="adm-field">
            <span>YouTube लिंक</span>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=XXXXXXXX"
            />
          </label>
          {ytId ? (
            <div className="adm-yt-preview">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                title="YouTube preview"
                allowFullScreen
              />
            </div>
          ) : null}
        </section>

        {/* SECTION G — TAGS */}
        <section className="adm-section-card">
          <h2>G. टैग्स (Tags)</h2>
          <div className="adm-tag-input-row">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="टैग लिखें (जैसे: अमेठी, किसान, विकास)"
            />
            <button type="button" className="adm-btn-secondary" onClick={addTag}>जोड़ें</button>
          </div>
          <div className="adm-tags-list">
            {tags.map((tag) => (
              <span key={tag} className="adm-tag-chip">
                #{tag}
                <button type="button" aria-label={`${tag} हटाएँ`} onClick={() => setTags((t) => t.filter((x) => x !== tag))}>×</button>
              </span>
            ))}
          </div>
        </section>

        {/* SECTION H — SEO */}
        <section className="adm-section-card">
          <h2>H. SEO सेटिंग्स</h2>
          <BlogSEO
            title={title}
            slug={slug}
            excerpt={excerpt}
            featuredImage={featuredImage}
            seoTitle={seoTitle}
            seoDescription={seoDescription}
            focusKeyword={focusKeyword}
            ogImage={ogImage}
            canonicalUrl={canonicalUrl}
            onChange={(patch) => {
              if (patch.seoTitle !== undefined) setSeoTitle(patch.seoTitle);
              if (patch.seoDescription !== undefined) setSeoDescription(patch.seoDescription);
              if (patch.focusKeyword !== undefined) setFocusKeyword(patch.focusKeyword);
              if (patch.ogImage !== undefined) setOgImage(patch.ogImage);
              if (patch.canonicalUrl !== undefined) setCanonicalUrl(patch.canonicalUrl);
            }}
          />
        </section>

        {/* SECTION I — PUBLISHING */}
        <section className="adm-section-card">
          <h2>I. प्रकाशन नियंत्रण (Publishing)</h2>
          <div className="adm-grid-2">
            <label className="adm-field">
              <span>वर्तमान स्थिति (Status)</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as BlogStatus)}>
                <option value="draft">Draft (ड्राफ़्ट)</option>
                <option value="scheduled">Scheduled (निर्धारित)</option>
                <option value="published">Published (प्रकाशित)</option>
              </select>
            </label>
            {status === 'scheduled' ? (
              <label className="adm-field">
                <span>निर्धारित तिथि व समय</span>
                <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} />
              </label>
            ) : (
              <label className="adm-check-field">
                <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                <span>इसे प्रमुख (Featured) ब्लॉग के रूप में शीर्ष पर दिखाएँ</span>
              </label>
            )}
          </div>

          <div className="adm-publish-actions">
            <button type="button" className="adm-btn-secondary" disabled={saving} onClick={() => void submitWithStatus('draft')}>
              Save Draft
            </button>
            <button type="button" className="adm-btn-secondary" onClick={() => setPreviewOpen(true)}>
              Preview
            </button>
            <button
              type="button"
              className="adm-btn-secondary"
              disabled={saving}
              onClick={() => {
                setStatus('scheduled');
                if (scheduledAt) void submitWithStatus('scheduled');
              }}
            >
              Schedule
            </button>
            <button type="button" className="adm-btn-primary" disabled={saving} onClick={() => setConfirmPublish(true)}>
              Publish
            </button>
          </div>
        </section>
      </div>

      {previewOpen ? (
        <div className="adm-modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setPreviewOpen(false); }}>
          <div className="adm-modal is-wide">
            <div className="adm-modal-head">
              <h2>प्रीव्यू: {title || 'बिना शीर्षक'}</h2>
              <button type="button" className="adm-btn-secondary" onClick={() => setPreviewOpen(false)}>बंद करें ×</button>
            </div>
            <div className="adm-preview-body">
              {featuredImage ? <img src={featuredImage} alt={title} className="adm-preview-cover" /> : null}
              <BlogContent html={content} quote={quote} />
            </div>
          </div>
        </div>
      ) : null}

      {confirmPublish ? (
        <div className="adm-modal-backdrop" role="dialog" aria-modal="true">
          <div className="adm-modal">
            <h2>क्या आप इस ब्लॉग को प्रकाशित करना चाहते हैं?</h2>
            <p>
              <strong>{title || 'नया ब्लॉग'}</strong> पब्लिक वेबसाइट के <code>/blogs</code> पेज पर दिखाई देने लगेगा।
            </p>
            <div className="adm-modal-actions">
              <button type="button" className="adm-btn-secondary" onClick={() => setConfirmPublish(false)}>रद्द करें</button>
              <button type="button" className="adm-btn-primary" disabled={saving} onClick={() => void submitWithStatus('published')}>
                {saving ? 'प्रकाशित हो रहा है...' : 'हाँ, Publish करें'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
