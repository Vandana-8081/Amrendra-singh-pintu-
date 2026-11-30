'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { BlogCategory, BlogPost } from '../../lib/blog-types';
import BlogStatusBadge from '../blogs/BlogStatusBadge';
import { formatBlogDate } from '../blogs/BlogMeta';

export default function BlogTable() {
  const sp = useSearchParams();
  const initialStatus = sp.get('status') || 'all';

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState(initialStatus);
  const [date, setDate] = useState('');

  const [confirmAction, setConfirmAction] = useState<{
    type: 'delete' | 'unpublish';
    post: BlogPost;
  } | null>(null);
  const [busyId, setBusyId] = useState('');

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus]);

  async function load(): Promise<void> {
    setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams({ q, category, status, date });
      const res = await fetch(`/api/admin/blogs?${qs.toString()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('लोड करने में त्रुटि');
      const data = (await res.json()) as { posts: BlogPost[]; categories: BlogCategory[] };
      setPosts(data.posts || []);
      setCategories(data.categories || []);
    } catch {
      setError('ब्लॉग सूची लोड नहीं हो सकी।');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => void load(), 180);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category, status, date]);

  async function handleDuplicate(post: BlogPost): Promise<void> {
    setBusyId(post.id);
    try {
      const res = await fetch(`/api/admin/blogs/${post.id}`, { method: 'POST' });
      if (res.ok) await load();
    } finally {
      setBusyId('');
    }
  }

  async function executeConfirm(): Promise<void> {
    if (!confirmAction) return;
    const { type, post } = confirmAction;
    setBusyId(post.id);
    try {
      if (type === 'delete') {
        await fetch(`/api/admin/blogs/${post.id}`, { method: 'DELETE' });
      } else if (type === 'unpublish') {
        await fetch(`/api/admin/blogs/${post.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'draft' }),
        });
      }
      setConfirmAction(null);
      await load();
    } finally {
      setBusyId('');
    }
  }

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <h1>Blogs</h1>
          <p>सभी लेख देखें, फ़िल्टर करें और प्रबंधित करें।</p>
        </div>
        <Link href="/admin/blogs/new" className="adm-btn-primary">
          + नया ब्लॉग
        </Link>
      </div>

      <div className="adm-filters-grid">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="शीर्षक, स्थान या टैग खोजें..."
          aria-label="खोजें"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="श्रेणी फ़िल्टर">
          <option value="all">सभी श्रेणियाँ</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="स्थिति फ़िल्टर">
          <option value="all">सभी स्थितियाँ</option>
          <option value="published">प्रकाशित (Published)</option>
          <option value="scheduled">निर्धारित (Scheduled)</option>
          <option value="draft">ड्राफ़्ट (Draft)</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="तारीख़ फ़िल्टर"
        />
      </div>

      {error ? <p className="adm-error-msg">{error}</p> : null}

      {loading ? (
        <div className="adm-empty-box"><p>लोड हो रहा है...</p></div>
      ) : posts.length === 0 ? (
        <div className="adm-empty-box">
          <p>कोई ब्लॉग नहीं मिला।</p>
          <Link href="/admin/blogs/new" className="adm-btn-primary">+ नया ब्लॉग लिखें</Link>
        </div>
      ) : (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>इमेज</th>
                  <th>शीर्षक</th>
                  <th>श्रेणी</th>
                  <th>स्थान</th>
                  <th>तारीख़</th>
                  <th>स्थिति</th>
                  <th>कार्य (Actions)</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      {post.featuredImage ? (
                        <img src={post.featuredImage} alt="" className="adm-thumb" />
                      ) : (
                        <span className="adm-thumb-empty">—</span>
                      )}
                    </td>
                    <td>
                      <strong className="adm-row-title">{post.title}</strong>
                      <small className="adm-row-slug">/{post.slug}</small>
                    </td>
                    <td>{post.category}</td>
                    <td>{post.location}</td>
                    <td>{formatBlogDate(post.publishedAt || post.scheduledAt || post.createdAt, 'hi')}</td>
                    <td><BlogStatusBadge status={post.status} /></td>
                    <td>
                      <div className="adm-row-actions">
                        <Link href={`/admin/blogs/${post.id}/edit`} className="adm-act-btn">Edit</Link>
                        {post.status === 'published' ? (
                          <Link href={`/blogs/${post.slug}`} target="_blank" className="adm-act-btn">Preview ↗</Link>
                        ) : null}
                        <button type="button" className="adm-act-btn" disabled={busyId === post.id} onClick={() => void handleDuplicate(post)}>
                          Duplicate
                        </button>
                        {post.status === 'published' ? (
                          <button type="button" className="adm-act-btn" disabled={busyId === post.id} onClick={() => setConfirmAction({ type: 'unpublish', post })}>
                            Unpublish
                          </button>
                        ) : null}
                        <button type="button" className="adm-act-btn is-danger" disabled={busyId === post.id} onClick={() => setConfirmAction({ type: 'delete', post })}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="adm-mobile-cards">
            {posts.map((post) => (
              <article key={post.id} className="adm-mobile-card">
                <div className="adm-mc-top">
                  {post.featuredImage ? <img src={post.featuredImage} alt="" className="adm-thumb" /> : null}
                  <div>
                    <BlogStatusBadge status={post.status} />
                    <h3>{post.title}</h3>
                    <small>{post.category} · {post.location}</small>
                  </div>
                </div>
                <div className="adm-row-actions">
                  <Link href={`/admin/blogs/${post.id}/edit`} className="adm-act-btn">Edit</Link>
                  {post.status === 'published' ? (
                    <Link href={`/blogs/${post.slug}`} target="_blank" className="adm-act-btn">Preview ↗</Link>
                  ) : null}
                  <button type="button" className="adm-act-btn" onClick={() => void handleDuplicate(post)}>Duplicate</button>
                  {post.status === 'published' ? (
                    <button type="button" className="adm-act-btn" onClick={() => setConfirmAction({ type: 'unpublish', post })}>Unpublish</button>
                  ) : null}
                  <button type="button" className="adm-act-btn is-danger" onClick={() => setConfirmAction({ type: 'delete', post })}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {confirmAction ? (
        <div className="adm-modal-backdrop" role="dialog" aria-modal="true">
          <div className="adm-modal">
            <h2>
              {confirmAction.type === 'delete'
                ? 'क्या आप इस ब्लॉग को हटाना चाहते हैं?'
                : 'क्या आप इस ब्लॉग को Unpublish करना चाहते हैं?'}
            </h2>
            <p>
              <strong>{confirmAction.post.title}</strong>
              <br />
              {confirmAction.type === 'delete'
                ? 'हटाने के बाद यह लेख वापस नहीं लाया जा सकेगा।'
                : 'यह लेख ड्राफ़्ट में चला जाएगा और पब्लिक वेबसाइट पर नहीं दिखेगा।'}
            </p>
            <div className="adm-modal-actions">
              <button type="button" className="adm-btn-secondary" onClick={() => setConfirmAction(null)}>
                रद्द करें
              </button>
              <button type="button" className="adm-btn-danger" disabled={Boolean(busyId)} onClick={() => void executeConfirm()}>
                {confirmAction.type === 'delete' ? 'हाँ, हटाएँ' : 'हाँ, Unpublish करें'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
