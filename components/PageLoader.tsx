'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/site';

const INITIAL_MIN_VISIBLE_MS = 1400;
const NAV_MIN_VISIBLE_MS = 550;
const NAVIGATION_FALLBACK_MS = 10000;

export default function PageLoader(_props: { lang: Lang }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const startedAt = useRef(Date.now());
  const previousPath = useRef(pathname);
  const hideTimer = useRef<number | null>(null);
  const fallbackTimer = useRef<number | null>(null);

  useEffect(() => {
    let loaded = document.readyState === 'complete';
    let minimumElapsed = false;
    const hideWhenReady = () => {
      if (loaded && minimumElapsed) setVisible(false);
    };
    const onLoad = () => {
      loaded = true;
      hideWhenReady();
    };
    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true;
      hideWhenReady();
    }, INITIAL_MIN_VISIBLE_MS);

    window.addEventListener('load', onLoad, { once: true });
    if (loaded) hideWhenReady();

    const triggerNavLoader = () => {
      startedAt.current = Date.now();
      setVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      fallbackTimer.current = window.setTimeout(() => setVisible(false), NAVIGATION_FALLBACK_MS);
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download') || anchor.target === '_blank') return;

      const nextUrl = new URL(anchor.href, window.location.href);
      if (nextUrl.origin !== window.location.origin) return;
      if (nextUrl.pathname === window.location.pathname && nextUrl.search === window.location.search) return;

      triggerNavLoader();
    };

    document.addEventListener('click', onDocumentClick, true);
    window.addEventListener('popstate', triggerNavLoader);
    return () => {
      clearTimeout(minimumTimer);
      window.removeEventListener('load', onLoad);
      document.removeEventListener('click', onDocumentClick, true);
      window.removeEventListener('popstate', triggerNavLoader);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    const remaining = Math.max(0, NAV_MIN_VISIBLE_MS - (Date.now() - startedAt.current));
    hideTimer.current = window.setTimeout(() => setVisible(false), remaining);
  }, [pathname]);

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
  }, []);

  return (
    <div
      id="preloader"
      className={`preloader${visible ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Amrendra Singh Pintu"
      aria-hidden={!visible}
    >
      <div className="preloader-wrapper">
        <div className="preloader-content">
          <svg
            className="preloader-ring-outer"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="preloaderTriOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f26b1d" stopOpacity="0.95" />
                <stop offset="48%" stopColor="#ffbe5c" stopOpacity="0.72" />
                <stop offset="82%" stopColor="#f8e6a4" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#f8e6a4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 152 24 A 95 95 0 1 1 42 42"
              stroke="url(#preloaderTriOuter)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <svg
            className="preloader-ring"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="preloaderTriInner" x1="10%" y1="15%" x2="90%" y2="85%">
                <stop offset="0%" stopColor="#f26b1d" />
                <stop offset="35%" stopColor="#ffbe5c" />
                <stop offset="68%" stopColor="#f8e6a4" />
                <stop offset="100%" stopColor="#c8500c" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="86"
              stroke="url(#preloaderTriInner)"
              strokeWidth="2.6"
            />
          </svg>

          <img
            className="preloader-logo"
            src="/assets/img/logo.png"
            alt="Amrendra Singh 'Pintu'"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
