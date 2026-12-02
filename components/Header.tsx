'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { NAV, PAGES, path, tr, NAME, type Lang, type PageKey } from '../lib/site';

interface DropdownItem {
  href: string;
  label: string;
}

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [expandedDropdown, setExpandedDropdown] = useState<PageKey | null>(null);
  const [dismissedDropdown, setDismissedDropdown] = useState<PageKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const hi = lang === 'hi';

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpandedDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const savedY = window.sessionStorage.getItem('language-switch-scroll-y');
    if (savedY === null) return;
    window.sessionStorage.removeItem('language-switch-scroll-y');
    const y = Number(savedY);
    if (!Number.isFinite(y)) return;
    const restore = () => window.scrollTo(0, y);
    const firstFrame = requestAnimationFrame(() => requestAnimationFrame(restore));
    const afterPaint = window.setTimeout(restore, 100);
    const afterLayout = window.setTimeout(restore, 350);
    return () => {
      cancelAnimationFrame(firstFrame);
      window.clearTimeout(afterPaint);
      window.clearTimeout(afterLayout);
    };
  }, [pathname]);

  useEffect(() => {
    if (!expandedDropdown) return;
    const onOutside = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest('.nav-dd')) {
        setExpandedDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedDropdown(null);
    };
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [expandedDropdown]);

  const closeMenus = (ddKey?: PageKey) => {
    setOpen(false);
    setExpandedDropdown(null);
    if (ddKey) setDismissedDropdown(ddKey);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const norm = (s: string): string => (s.length > 1 ? s.replace(/\/$/, '') : s);
  const cur = norm(pathname.replace(/^\/hi(?=\/|$)/, '') || '/');
  const here = (p: PageKey): boolean =>
    norm(path(lang, p)) === cur || (p === 'gallery' && norm(path(lang, 'videos')) === cur);
  const switchLangHref = (target: Lang): string => {
    const routeWithoutLocalePrefix = pathname.replace(/^\/(?:en|hi)(?=\/|$)/, '') || '/';
    if (target === 'hi') return routeWithoutLocalePrefix;
    return `/en${routeWithoutLocalePrefix === '/' ? '' : routeWithoutLocalePrefix}`;
  };
  const enHref = switchLangHref('en');
  const hiHref = switchLangHref('hi');
  const preserveScrollOnLanguageSwitch = (target: Lang, href: string, event: MouseEvent<HTMLAnchorElement>) => {
    if (target === lang) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const currentPath = window.location.pathname;
    const currentRoute = currentPath.replace(/^\/(?:en|hi)(?=\/|$)/, '') || '/';
    const targetHref = target === 'hi'
      ? currentRoute
      : `/en${currentRoute === '/' ? '' : currentRoute}`;
    const y = Math.round(Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop));
    window.sessionStorage.setItem('language-switch-scroll-y', String(y));
    router.push(targetHref || href, { scroll: false });
  };
  const aboutHref = path(lang, 'about');
  const galleryHref = path(lang, 'gallery');

  const dropdowns: Partial<Record<PageKey, DropdownItem[]>> = {
    about: [
      { href: `${aboutHref}#biography`, label: hi ? 'जीवन परिचय' : 'Biography' },
      { href: `${aboutHref}#journey`, label: hi ? 'राजनीतिक यात्रा' : 'Political journey' },
      { href: `${aboutHref}#milestones`, label: hi ? 'प्रमुख पड़ाव' : 'Milestones' },
    ],
    gallery: [
      { href: `${galleryHref}#photos`, label: hi ? 'तस्वीरें' : 'Photographs' },
      { href: `${galleryHref}#videos`, label: hi ? 'वीडियो' : 'Videos' },
    ],
  };

  return (
    <header className={`hdr${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap">
        <Link className="logo" href={path(lang, 'index')} aria-label={NAME(lang)}>
          <img src="/assets/img/logo.png" alt={NAME(lang)} width="138" height="46" />
        </Link>

        <nav id="primary-navigation" className={`main${open ? ' open' : ''}`} aria-label="Primary">
          {PAGES.filter((p) => NAV[p] && (NAV[p][0] || NAV[p][1])).map((p) =>
            dropdowns[p] ? (
              <div
                key={p}
                className={`nav-dd${here(p) ? ' is-active' : ''}${expandedDropdown === p ? ' is-expanded' : ''}${dismissedDropdown === p ? ' is-dismissed' : ''}`}
                onMouseLeave={() => {
                  if (dismissedDropdown === p) setDismissedDropdown(null);
                }}
              >
                <div className="nav-dd-row">
                  <Link
                    href={path(lang, p)}
                    aria-current={here(p) ? 'page' : undefined}
                    className="nav-link nav-dd-trigger"
                    onClick={() => closeMenus(p)}
                  >
                    {tr(lang, NAV[p])}
                  </Link>
                  <button
                    type="button"
                    className="nav-caret"
                    aria-label={`${expandedDropdown === p ? 'Close' : 'Open'} ${tr(lang, NAV[p])} submenu`}
                    aria-expanded={expandedDropdown === p}
                    aria-controls={`nav-dd-menu-${p}`}
                    onClick={() => {
                      setDismissedDropdown(null);
                      setExpandedDropdown((current) => (current === p ? null : p));
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
                <div id={`nav-dd-menu-${p}`} className={`nav-dd-menu${expandedDropdown === p ? ' is-open' : ''}`} role="menu">
                  <ul>
                    {dropdowns[p]!.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={() => closeMenus(p)}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={p}
                href={path(lang, p)}
                className="nav-link"
                aria-current={here(p) ? 'page' : undefined}
                onClick={() => closeMenus()}
              >
                {tr(lang, NAV[p])}
              </Link>
            )
          )}
        </nav>

        <div className="hdr-right">
          <nav aria-label="Switch language" className="lang-switch">
            <Link
              href={enHref}
              scroll={false}
              onClick={(event) => preserveScrollOnLanguageSwitch('en', enHref, event)}
              hrefLang="en"
              lang="en"
              aria-current={lang === 'en' ? 'true' : undefined}
              className={lang === 'en' ? 'is-active' : ''}
            >
              <span className="lang-short">EN</span>
              <span className="lang-full">English</span>
            </Link>
            <span aria-hidden="true" className="lang-sep">|</span>
            <Link
              href={hiHref}
              scroll={false}
              onClick={(event) => preserveScrollOnLanguageSwitch('hi', hiHref, event)}
              hrefLang="hi"
              lang="hi"
              aria-current={lang === 'hi' ? 'true' : undefined}
              className={lang === 'hi' ? 'is-active' : ''}
            >
              <span className="lang-short">हिं</span>
              <span className="lang-full">हिन्दी</span>
            </Link>
          </nav>

          <button
            className="burger"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="primary-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
