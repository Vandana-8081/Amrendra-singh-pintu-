'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { idx, path, type GalleryItem, type Lang } from '../lib/site';

interface InfinitePhotoSliderProps {
  items: readonly GalleryItem[];
  lang: Lang;
}

export default function InfinitePhotoSlider({ items, lang }: InfinitePhotoSliderProps) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const dragStartX = useRef<number | null>(null);
  const total = items.length;

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + total) % total);
  };

  useEffect(() => {
    if (total <= 1 || paused) return;
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [total, paused]);

  useEffect(() => {
    if (total === 0) return;
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 680;
    const stepX = isMobile ? 68 : 84;

    items.forEach((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return;

      let offset = i - active;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const visible = abs <= 2;
      const xPercent = offset * stepX;
      const scale = abs === 0 ? 1.06 : abs === 1 ? 0.84 : 0.68;
      const opacity = abs === 0 ? 1 : abs === 1 ? 0.86 : abs === 2 ? 0.42 : 0;
      const zIndex = 10 - abs * 2;

      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = visible ? 'auto' : 'none';

      gsap.to(el, {
        xPercent,
        scale,
        opacity,
        duration: reduce ? 0 : 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
  }, [active, items, total]);

  return (
    <section id="visuals" className="jsv-visuals">
      <div className="wrap">
        <div className="jsv-visuals-head rv">
          <div>
            <h2>
              {t('सेवा की तस्वीरें', 'Photographs of service')}{' '}
              <span>{t('शब्दों से अधिक कहती हैं', 'often say more than words')}</span>
            </h2>
            <p>
              {t(
                'जनसंपर्क, सेवा और प्रत्यक्ष सहभागिता के ये क्षण इस यात्रा का सबसे जीवंत प्रमाण हैं।',
                'Moments of presence, assistance and direct engagement form the most vivid record of this journey.'
              )}
            </p>
          </div>
          <div className="jsv-visuals-actions">
            <div className="nav-btns">
              <button type="button" onClick={() => step(-1)} aria-label={t('पिछला', 'Previous')}>
                ←
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('अगला', 'Next')}>
                →
              </button>
            </div>
            <Link className="meetings-all-link" href={`${path(lang, 'gallery')}#photos`}>
              {t('पूरी गैलरी', 'Full gallery')} →
            </Link>
          </div>
        </div>

        <div
          className="inf-slider-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartX.current === null) return;
            const dx = e.clientX - dragStartX.current;
            dragStartX.current = null;
            if (Math.abs(dx) > 40) {
              step(dx < 0 ? 1 : -1);
            }
          }}
        >
          {items.map((g, i) => {
            const cap = g[4 + idx(lang)] as string;
            const isCenter = i === active;
            return (
              <figure
                key={g[0]}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`photo-card inf-slider-card${isCenter ? ' is-center' : ''}`}
                onClick={() => {
                  if (!isCenter) setActive(i);
                }}
              >
                <img src={`/assets/img/t/${g[0]}.jpg`} alt={cap} loading="lazy" draggable={false} />
                <figcaption>{cap}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
