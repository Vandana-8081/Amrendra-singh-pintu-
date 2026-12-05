'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/site';

interface FrameItem {
  id: string;
  src: string;
  altHi: string;
  altEn: string;
}

const FRAMES: readonly FrameItem[] = [
  {
    id: 'f1',
    src: '/assets/img/g/g12.jpg',
    altHi: 'अयोध्या नगर में कंबल वितरण एवं जनसेवा अभियान',
    altEn: 'Blanket distribution and Janseva drive at Ayodhya Nagar',
  },
  {
    id: 'f2',
    src: '/assets/img/g/g10.jpg',
    altHi: 'रक्षाबंधन नारी सम्मान समारोह, सेमरा (भेंटुआ)',
    altEn: 'Raksha Bandhan Nari Samman Samaroh, Semra (Bhentua)',
  },
  {
    id: 'f3',
    src: '/assets/img/g/g15.jpg',
    altHi: 'अमेठी में जनसभा एवं जनसंवाद कार्यक्रम',
    altEn: 'Public gathering and dialogue programme in Amethi',
  },
  {
    id: 'f4',
    src: '/assets/img/g/g19.jpg',
    altHi: 'क्षेत्रीय जनसंपर्क एवं नागरिक संवाद',
    altEn: 'Public outreach and citizen engagement',
  },
  {
    id: 'f5',
    src: '/assets/img/g/g32.jpg',
    altHi: 'वरिष्ठ नागरिक एवं बुज़ुर्गों का सम्मान समारोह',
    altEn: 'Senior citizen felicitation and honouring elders ceremony',
  },
];

export default function Hero3DShowcase({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string) => (hi ? a : b);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = FRAMES.length;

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
    }, 2000);
    return () => window.clearInterval(timer);
  }, [total, paused]);

  return (
    <div
      className="hero3d"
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
          e.stopPropagation();
          step(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        dragStartX.current = null;
      }}
    >
      {/* Decorative upper-left dot matrix */}
      <div className="hero3d-dots" aria-hidden="true" />

      {/* Background champagne-orange floating orbs/arcs */}
      <div className="hero3d-orb hero3d-orb-1" aria-hidden="true" />
      <div className="hero3d-orb hero3d-orb-2" aria-hidden="true" />
      <div className="hero3d-ambient" aria-hidden="true" />

      {/* Flowing bottom waves */}
      <svg
        className="hero3d-waves"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="hero3d-wave-back"
          d="M0,110 C260,155 480,70 760,108 C1040,146 1260,92 1440,56 L1440,160 L0,160 Z"
        />
        <path
          className="hero3d-wave-front"
          d="M0,126 C290,162 560,104 860,128 C1140,150 1310,118 1440,72 L1440,160 L0,160 Z"
        />
      </svg>

      {/* Left Content Column (Moments of Public Service) */}
      <div className="hero3d-left">
        <h2 className="hero3d-heading">
          <span className="hero3d-h-navy">{t('समाज सेवा के', 'Moments of')}</span>
          <span className="hero3d-h-saffron">{t('यादगार पल', 'Public Service')}</span>
        </h2>
        <svg className="hero3d-swoosh" viewBox="0 0 240 24" aria-hidden="true">
          <path d="M4,12 C64,19 156,14 236,4 C172,15 80,22 4,12 Z" fill="#f26b1d" />
          <path d="M22,18 C82,22 162,17 228,9 C168,19 88,24 22,18 Z" fill="#138808" />
        </svg>
      </div>

      {/* 3D Perspective Gallery Stage */}
      <div className="hero3d-stage">
        <div className="hero3d-perspective">
          {FRAMES.map((frame, i) => {
            let offset = i - active;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const posClass =
              offset === 0
                ? 'is-center'
                : offset === -1
                  ? 'is-left'
                  : offset === 1
                    ? 'is-right'
                    : offset <= -2
                      ? 'is-back-left'
                      : 'is-back-right';

            const alt = lang === 'hi' ? frame.altHi : frame.altEn;

            return (
              <div
                key={frame.id}
                className={`hero3d-frame-wrap ${posClass} swiper-no-swiping`}
                onClick={(e) => {
                  if (offset !== 0) {
                    e.stopPropagation();
                    setActive(i);
                  }
                }}
                role={offset !== 0 ? 'button' : undefined}
                tabIndex={offset !== 0 ? 0 : undefined}
                aria-label={offset !== 0 ? alt : undefined}
                onKeyDown={(e) => {
                  if (offset !== 0 && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    e.stopPropagation();
                    setActive(i);
                  }
                }}
              >
                <div className="hero3d-frame">
                  <img
                    src={frame.src}
                    alt={alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
                <div className="hero3d-reflection" aria-hidden="true">
                  <img src={frame.src} alt="" loading="lazy" draggable={false} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination dots */}
      <div className="hero3d-pagination swiper-no-swiping" role="tablist" aria-label={lang === 'hi' ? 'स्लाइड चुनें' : 'Choose slide'}>
        {FRAMES.map((frame, i) => (
          <button
            key={frame.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`${lang === 'hi' ? 'तस्वीर' : 'Photo'} ${i + 1}`}
            className={`hero3d-pag-dot${i === active ? ' is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setActive(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
