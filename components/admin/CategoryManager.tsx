'use client';
import { useEffect, useState, type FormEvent } from 'react';
import type { BlogCategory } from '../../lib/blog-types';

type CatWithCount = BlogCategory & { count: number };

export default function CategoryManager() {
  const [categories, setCategories] = useState<CatWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load(): Promise<void> {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories', { cache: 'no-store' });
      const data = (await res.json()) as { categories?: CatWithCount[] };
      setCategories(data.categories || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleAdd(e: FormEvent): Promise<void> {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!newName.trim()) return;
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || 'श्रेणी जोड़ने में त्रुटि।');
      return;
    }
    setNewName('');
    setNotice('नई श्रेणी सफलतापूर्वक जोड़ी गई।');
    await load();
  }

  async function handleSaveEdit(id: string): Promise<void> {
    setError('');
    setNotice('');
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editName }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || 'श्रेणी अपडेट करने में त्रुटि।');
      return;
    }
    setEditingId(null);
    setNotice('श्रेणी अपडेट हो गई।');
    await load();
  }

  async function handleDelete(cat: CatWithCount): Promise<void> {
    setError('');
    setNotice('');
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: 'DELETE' });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || 'श्रेणी हटाई नहीं जा सकी।');
      return;
    }
    setNotice(`"${cat.name}" श्रेणी हटा दी गई।`);
    await load();
  }

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <h1>ब्लॉग श्रेणियाँ (Categories)</h1>
          <p>नई श्रेणी जोड़ें, नाम संपादित करें या उपयोग में न आने वाली श्रेणियाँ हटाएँ।</p>
        </div>
      </div>

      {error ? <div className="adm-alert is-error" role="alert">{error}</div> : null}
      {notice ? <div className="adm-alert is-ok" role="status">{notice}</div> : null}

      <section className="adm-section-card" style={{ marginBottom: 24 }}>
        <form onSubmit={handleAdd} className="adm-cat-add-form">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="नई श्रेणी का नाम लिखें (जैसे: किसान संवाद)"
            required
          />
          <button type="submit" className="adm-btn-primary">+ श्रेणी जोड़ें</button>
        </form>
      </section>

      <section className="adm-section-card">
        {loading ? (
          <p>लोड हो रहा है...</p>
        ) : (
          <div className="adm-cat-list">
            {categories.map((cat) => (
              <div key={cat.id} className="adm-cat-row">
                {editingId === cat.id ? (
                  <div className="adm-cat-edit">
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <button type="button" className="adm-btn-primary" onClick={() => void handleSaveEdit(cat.id)}>सेव</button>
                    <button type="button" className="adm-btn-secondary" onClick={() => setEditingId(null)}>रद्द</button>
                  </div>
                ) : (
                  <>
                    <div>
                      <strong>{cat.name}</strong>
                      <small className="adm-cat-count">{cat.count} ब्लॉग</small>
                    </div>
                    <div className="adm-row-actions">
                      <button
                        type="button"
                        className="adm-act-btn"
                        onClick={() => {
                          setEditingId(cat.id);
                          setEditName(cat.name);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="adm-act-btn is-danger"
                        onClick={() => void handleDelete(cat)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
