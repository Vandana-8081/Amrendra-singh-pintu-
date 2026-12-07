import Link from 'next/link';
import { NAV, PAGES, path, tr, NAME, EMAIL, FB, X, IG, type Lang } from '../lib/site';

export default function Footer({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo" href={path(lang, 'index')}><img src="/assets/img/logo.png" alt={NAME(lang)} /></Link>
            <p style={{ marginTop: 12, maxWidth: '34ch' }}>
              {hi ? 'भारतीय जनता पार्टी · 186 विधानसभा अमेठी' : 'Bharatiya Janata Party · Assembly 186, Amethi'}<br />
              {hi ? 'सेवा ही संकल्प' : 'Seva hi Sankalp'}
            </p>
          </div>
          <div><h4>{hi ? 'पेज' : 'Pages'}</h4><ul>{PAGES.filter((p) => NAV[p] && (NAV[p][0] || NAV[p][1])).map((p) => <li key={p}><Link href={path(lang, p)}>{tr(lang, NAV[p])}</Link></li>)}</ul></div>
          <div><h4>{hi ? 'संपर्क' : 'Contact'}</h4><ul>
            <li><a href={`mailto:${EMAIL}`}>✉️ {EMAIL}</a></li>
            <li className="footer-social">
              <a href={FB} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="footer-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.6v8h3.4z" />
                </svg>
              </a>
              <a href={X} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)" className="footer-social-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="footer-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </li>
          </ul></div>
        </div>
        <div className="legal">
          <span>© 2026 {NAME(lang)}</span>
          <a
            href="https://praibadvisors.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-partner-pill"
          >
            <span className="footer-partner-copy">
              <span className="footer-partner-kicker">DIGITAL EXPERIENCE PARTNER</span>
              <span className="footer-partner-name">PRAIB Advisors LLP</span>
            </span>
            <span className="footer-partner-arrow" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
