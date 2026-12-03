'use client';
// Lenis smooth scroll, GSAP ScrollTrigger + SplitText responsive line splits (excluding hero), counters, and sliders.
import type LenisType from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const HERO_EXCLUSION = '.hero-banner, .contact-hero, .service-hero, .ptitle, .stats, .record-band, form, nav, .lb, .video-modal, .ec, [data-no-split]';

export default function Behaviors() {
  const pathname = usePathname();
  useEffect(() => {
    const d = document;
    const $ = <T extends Element = Element>(s: string, r?: ParentNode | null): T | null => (r || d).querySelector<T>(s);
    const $$ = <T extends Element = Element>(s: string, r?: ParentNode | null): T[] => Array.from((r || d).querySelectorAll<T>(s));
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const undo: Array<() => void> = [];
    const savedLangYRaw = window.sessionStorage.getItem('language-switch-scroll-y');
    const savedLangTsRaw = window.sessionStorage.getItem('language-switch-scroll-ts');
    const isFreshLangSwitch =
      savedLangYRaw !== null &&
      savedLangTsRaw !== null &&
      Number.isFinite(Number(savedLangYRaw)) &&
      Date.now() - Number(savedLangTsRaw) < 2500;
    let pendingLangY: number | null = isFreshLangSwitch ? Number(savedLangYRaw) : null;
    if (!isFreshLangSwitch && (savedLangYRaw !== null || savedLangTsRaw !== null)) {
      window.sessionStorage.removeItem('language-switch-scroll-y');
      window.sessionStorage.removeItem('language-switch-scroll-ts');
    }
    if (pendingLangY !== null) {
      window.scrollTo({ top: pendingLangY, left: 0, behavior: 'auto' });
      const clearTimer = window.setTimeout(() => {
        window.sessionStorage.removeItem('language-switch-scroll-y');
        window.sessionStorage.removeItem('language-switch-scroll-ts');
      }, 800);
      undo.push(() => window.clearTimeout(clearTimer));
    } else if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    d.documentElement.classList.add('motion-ready');
    undo.push(() => d.documentElement.classList.remove('motion-ready'));

    const on = <K extends keyof HTMLElementEventMap>(
      t: EventTarget,
      e: K | string,
      f: EventListenerOrEventListenerObject,
      o?: boolean | AddEventListenerOptions
    ): void => {
      t.addEventListener(e, f, o);
      undo.push(() => t.removeEventListener(e, f, o));
    };

    const t1 = setTimeout(() => d.documentElement.classList.add('loaded'), 80);
    undo.push(() => clearTimeout(t1));

    // reveal
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          if (e.target.classList.contains('zen-reveal')) {
            e.target.classList.add('is-in');
          }
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    const rafReveal = requestAnimationFrame(() => {
      $$('.rv, .zen-reveal').forEach((n) => io.observe(n));
    });
    undo.push(() => {
      cancelAnimationFrame(rafReveal);
      io.disconnect();
    });

    // counters
    const count = (el: Element): void => {
      const to = parseFloat(el.getAttribute('data-to') || '0');
      const suf = el.getAttribute('data-suf') || '';
      if (reduce) {
        el.textContent = to.toLocaleString('en-IN') + suf;
        return;
      }
      let t0: number | null = null;
      const step = (t: number): void => {
        if (!t0) t0 = t;
        const p = Math.min(1, (t - t0) / 1600);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * e).toLocaleString('en-IN') + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const co = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          count(e.target);
          co.unobserve(e.target);
        }
      }),
      { threshold: 0.5 }
    );
    $$('[data-to]').forEach((n) => co.observe(n));
    undo.push(() => co.disconnect());

    // swipe sliders: scroll-snap + mouse drag + arrows
    $$('.slider').forEach((s) => {
      const rail = $<HTMLElement>('.rail', s);
      if (!rail) return;
      const step = () => Math.max(260, rail.clientWidth * 0.7);
      const pv = $('[data-prev]', s);
      const nx = $('[data-next]', s);
      if (pv) on(pv, 'click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
      if (nx) on(nx, 'click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
      let down = false;
      let sx = 0;
      let sl = 0;
      let moved = false;
      on(rail, 'pointerdown', (ev) => {
        const e = ev as PointerEvent;
        if (e.pointerType !== 'mouse') return;
        down = true;
        moved = false;
        sx = e.clientX;
        sl = rail.scrollLeft;
      });
      on(window, 'pointermove', (ev) => {
        const e = ev as PointerEvent;
        if (!down) return;
        const dx = e.clientX - sx;
        if (Math.abs(dx) > 4) {
          moved = true;
          rail.classList.add('drag');
        }
        rail.scrollLeft = sl - dx;
      });
      on(window, 'pointerup', () => {
        if (!down) return;
        down = false;
        rail.classList.remove('drag');
      });
      on(rail, 'click', (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      }, true);
    });

    // Lenis smooth scroll + GSAP Responsive Line Splits on Scroll
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;
    let lenis: LenisType | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let gsapRef: { ticker: { remove: (fn: (time: number) => void) => void } } | null = null;

    if (!reduce) {
      Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('gsap/SplitText'),
      ]).then(async ([{ default: Lenis }, { default: gsap }, { ScrollTrigger }, { SplitText }]) => {
        if (cancelled) return;
        gsapRef = gsap;
        gsap.registerPlugin(ScrollTrigger, SplitText);

        const lenisInstance = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 0.95,
        });
        lenis = lenisInstance;
        lenisInstance.on('scroll', ScrollTrigger.update);
        tickerFn = (time: number) => {
          lenisInstance.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        const getHeaderOffset = (targetTop: number): number => {
          const hdr = d.querySelector<HTMLElement>('.hdr');
          const currentH = hdr ? Math.round(hdr.getBoundingClientRect().height) : 72;
          if (targetTop > 20) {
            return window.innerWidth <= 640 ? 66 : 70;
          }
          return currentH + 4;
        };

        const scrollToHash = (immediate = false): void => {
          if (pendingLangY !== null) {
            const yNum = pendingLangY;
            lenisInstance.resize();
            window.scrollTo({ top: yNum, left: 0, behavior: 'auto' });
            lenisInstance.scrollTo(yNum, { immediate: true, force: true });
            return;
          }
          const hash = window.location.hash;
          if (!hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            lenisInstance.scrollTo(0, { immediate: true });
            return;
          }
          const target = d.getElementById(decodeURIComponent(hash.slice(1)));
          if (target) {
            const scrollNow = (isImmediate: boolean) => {
              lenisInstance.resize();
              const rawTop = target.getBoundingClientRect().top + window.scrollY;
              const offset = getHeaderOffset(rawTop - 70);
              const y = Math.max(0, Math.round(rawTop - offset));
              if (isImmediate) {
                window.scrollTo({ top: y, left: 0, behavior: 'auto' });
                lenisInstance.scrollTo(y, { immediate: true, force: true });
              } else {
                lenisInstance.scrollTo(y, { duration: 0.7, force: true });
              }
            };
            scrollNow(immediate);
            if (immediate) {
              requestAnimationFrame(() => scrollNow(true));
              setTimeout(() => scrollNow(true), 60);
              setTimeout(() => scrollNow(true), 180);
              setTimeout(() => scrollNow(true), 400);
            }
          }
        };
        const onHashChange = () => {
          pendingLangY = null;
          scrollToHash(false);
        };
        on(window, 'hashchange', onHashChange);
        on(d, 'click', (e) => {
          const anchor = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
          if (!anchor) return;
          const url = new URL(anchor.href, window.location.origin);
          if (url.pathname === window.location.pathname && url.hash) {
            pendingLangY = null;
            setTimeout(() => scrollToHash(false), 20);
          }
        });
        scrollToHash(true);

        if (d.fonts && d.fonts.ready) {
          await d.fonts.ready;
        }
        if (cancelled) return;
        scrollToHash(true);

        ctx = gsap.context(() => {
          const targets = $$(
            'main h1, main h2, main h3, main p.lead, main .sec-head p, main .card p, main .tl p, main .news p, main .contact-sidebar > p, main .video-desc, main .about-grid p, main .service-programme p, main .service-section-head > p, main .meeting-body p'
          ).filter((el) => !el.closest(HERO_EXCLUSION) && (el.textContent || '').trim().length > 0);

          targets.forEach((el) => {
            SplitText.create(el, {
              type: 'lines',
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  y: 22,
                  opacity: 0,
                  duration: 0.72,
                  stagger: 0.075,
                  ease: 'power3.out',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    once: true,
                  },
                });
              },
            });
          });
          ScrollTrigger.refresh();
          scrollToHash(true);
        });
      });
    }

    return () => {
      cancelled = true;
      if (tickerFn && gsapRef) gsapRef.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
      if (ctx) ctx.revert();
      undo.forEach((f) => f());
    };
  }, [pathname]);
  return null;
}
