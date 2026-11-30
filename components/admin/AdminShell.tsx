'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/admin/blogs';
  const searchParams = useSearchParams();
  const statusParam = searchParams.get('status') || '';

  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: { authenticated?: boolean }) => {
        if (alive) {
          setAuthenticated(Boolean(data?.authenticated));
          setChecking(false);
        }
      })
      .catch(() => {
        if (alive) setChecking(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  async function handleLogin(e: FormEvent): Promise<void> {
    e.preventDefault();
    setSubmitting(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || 'लॉगिन असफल रहा।');
      } else {
        setAuthenticated(true);
        setPassword('');
      }
    } catch {
      setAuthError('नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout(): Promise<void> {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  }

  if (checking) {
    return (
      <div className="adm-loading-screen">
        <p>डैशबोर्ड लोड हो रहा है...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="adm-login-screen">
        <form className="adm-login-card" onSubmit={handleLogin}>
          <span className="adm-login-badge">अमरेंद्र सिंह पिंटू जी · Admin</span>
          <h1>ब्लॉग प्रबंधन लॉगिन</h1>
          <p>लेख प्रकाशित करने, संपादित करने और श्रेणियाँ प्रबंधित करने के लिए एडमिन पासवर्ड दर्ज करें।</p>
          <label className="adm-field">
            <span>एडमिन पासवर्ड</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="पासवर्ड दर्ज करें"
              required
              autoFocus
            />
          </label>
          {authError ? <p className="adm-error-msg" role="alert">{authError}</p> : null}
          <button type="submit" className="adm-btn-primary" disabled={submitting}>
            {submitting ? 'जाँच हो रही है...' : 'लॉगिन करें'}
          </button>
          <Link href="/blogs" className="adm-back-link">← वेबसाइट पर वापस जाएँ</Link>
        </form>
      </div>
    );
  }

  const navItems = [
    { href: '/admin/blogs', label: 'All Blogs', hi: 'सभी ब्लॉग', active: pathname === '/admin/blogs' && !statusParam },
    { href: '/admin/blogs/new', label: 'Add New Blog', hi: 'नया ब्लॉग लिखें', active: pathname === '/admin/blogs/new' },
    { href: '/admin/blogs?status=draft', label: 'Drafts', hi: 'ड्राफ़्ट', active: pathname === '/admin/blogs' && statusParam === 'draft' },
    { href: '/admin/blogs?status=scheduled', label: 'Scheduled', hi: 'निर्धारित', active: pathname === '/admin/blogs' && statusParam === 'scheduled' },
    { href: '/admin/blogs?status=published', label: 'Published', hi: 'प्रकाशित', active: pathname === '/admin/blogs' && statusParam === 'published' },
    { href: '/admin/blogs/categories', label: 'Categories', hi: 'श्रेणियाँ', active: pathname === '/admin/blogs/categories' },
  ];

  return (
    <div className="adm-layout">
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <Link href="/admin/blogs" className="adm-brand-title">अमरेंद्र सिंह ‘पिन्टू’</Link>
          <small>Blogs Admin Panel</small>
        </div>

        <nav className="adm-nav" aria-label="Blogs Admin Navigation">
          <span className="adm-nav-group">Blogs</span>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`adm-nav-link${item.active ? ' is-active' : ''}`}>
              <span>{item.hi}</span>
              <small>{item.label}</small>
            </Link>
          ))}
        </nav>

        <div className="adm-sidebar-foot">
          <Link href="/blogs" target="_blank" className="adm-nav-link">
            <span>पब्लिक ब्लॉग देखें ↗</span>
          </Link>
          <button type="button" className="adm-logout-btn" onClick={() => void handleLogout()}>
            लॉगआउट
          </button>
        </div>
      </aside>

      <main className="adm-main">{children}</main>
    </div>
  );
}
