'use client';

import { useState, useRef } from 'react';
import type { Lang } from '../lib/site';

interface GallerySlide {
  id: string;
  mainImg: string;
  mainAltHi: string;
  mainAltEn: string;
  satellites: readonly [string, string, string];
  ribbon: readonly [string, string, string];
}

const SLIDES: readonly GallerySlide[] = [
  {
    id: 'gs1',
    mainImg: '/assets/img/dharampal-singh-meeting.jpg',
    mainAltHi: "कैबिनेट मंत्री श्री धर्मपाल सिंह जी के साथ भेंट में अमरेंद्र सिंह 'पिन्टू'",
    mainAltEn: "Amarendra Singh 'Pintu' during a courtesy meeting with Cabinet Minister Shri Dharampal Singh Ji",
    satellites: ['/assets/img/g/g01.jpg', '/assets/img/smriti-irani-meeting.jpg', '/assets/img/t/g05.jpg'],
    ribbon: ['/assets/img/g/g01.jpg', '/assets/img/smriti-irani-meeting.jpg', '/assets/img/t/g12.jpg'],
  },
  {
    id: 'gs2',
    mainImg: '/assets/img/g/g01.jpg',
    mainAltHi: 'माननीय रक्षा मंत्री श्री राजनाथ सिंह जी से सौजन्य भेंट',
    mainAltEn: "Courtesy meeting with Hon'ble Defence Minister Shri Rajnath Singh Ji",
    satellites: ['/assets/img/smriti-irani-meeting.jpg', '/assets/img/t/g05.jpg', '/assets/img/dharampal-singh-meeting.jpg'],
    ribbon: ['/assets/img/smriti-irani-meeting.jpg', '/assets/img/t/g05.jpg', '/assets/img/dharampal-singh-meeting.jpg'],
  },
  {
    id: 'gs3',
    mainImg: '/assets/img/smriti-irani-meeting.jpg',
    mainAltHi: 'पूर्व केंद्रीय मंत्री श्रीमती स्मृति ईरानी जी से भेंट एवं संवाद',
    mainAltEn: 'Meeting and dialogue with former Union Minister Smt. Smriti Irani Ji',
    satellites: ['/assets/img/t/g05.jpg', '/assets/img/dharampal-singh-meeting.jpg', '/assets/img/g/g01.jpg'],
    ribbon: ['/assets/img/dharampal-singh-meeting.jpg', '/assets/img/g/g01.jpg', '/assets/img/t/g05.jpg'],
  },
  {
    id: 'gs4',
    mainImg: '/assets/img/t/g05.jpg',
    mainAltHi: 'अमेठी में जनसेवा एवं सामाजिक संवाद कार्यक्रम',
    mainAltEn: 'Public service and social outreach programme in Amethi',
    satellites: ['/assets/img/dharampal-singh-meeting.jpg', '/assets/img/g/g01.jpg', '/assets/img/smriti-irani-meeting.jpg'],
    ribbon: ['/assets/img/t/g12.jpg', '/assets/img/dharampal-singh-meeting.jpg', '/assets/img/g/g01.jpg'],
  },
];

export default function HeroGalleryShowcase({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string) => (hi ? a : b);
  const [active, setActive] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const total = SLIDES.length;
  const current = SLIDES[active];

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + total) % total);
  };

  return (
    <div
      className="hero4"
      onPointerDown={(e) => {
        dragStartX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (dragStartX.current === null) return;
        const dx = e.clientX - dragStartX.current;
        dragStartX.current = null;
        if (Math.abs(dx) > 45) {
          e.stopPropagation();
          step(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        dragStartX.current = null;
      }}
    >
      {/* Subtle abstract curved champagne-ivory background waves (matching Image 1) */}
      <svg className="hero4-bg-curves" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="h4WaveA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#efe2cc" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="h4WaveB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8f1e4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#e8d6b8" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path d="M520,0 C740,140 1050,40 1440,180 L1440,0 Z" fill="url(#h4WaveA)" />
        <path d="M0,470 C360,550 860,520 1440,340 L1440,600 L0,600 Z" fill="url(#h4WaveB)" />
        <path d="M460,540 C820,540 1120,420 1440,250" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" />
      </svg>

      {/* Main Centered-Left Circular Composition + Right Curved 3D Golden Ribbon */}
      <div className="hero4-stage">
        {/* Golden curved orbital arc + dots on left of main circle */}
        <svg className="hero4-orbit-svg" viewBox="0 0 340 460" aria-hidden="true">
          <defs>
            <linearGradient id="h4OrbitGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6aa38" stopOpacity="0.15" />
              <stop offset="30%" stopColor="#d99422" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#d99422" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#e6aa38" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path
            d="M250,18 C52,96 42,364 250,442"
            fill="none"
            stroke="url(#h4OrbitGold)"
            strokeWidth="2.5"
          />
          <circle cx="176" cy="52" r="5" fill="#e09b26" />
          <circle cx="114" cy="148" r="4.5" fill="#e09b26" />
          <circle cx="104" cy="296" r="4.5" fill="#e09b26" />
          <circle cx="176" cy="408" r="5" fill="#e09b26" />
        </svg>

        {/* 3 Small Satellite Circles along the Left Arc */}
        <div className="hero4-satellites">
          {current.satellites.map((src, idx) => (
            <button
              key={`${current.id}-sat-${idx}`}
              type="button"
              className={`hero4-sat hero4-sat-${idx + 1} swiper-no-swiping`}
              onClick={(e) => {
                e.stopPropagation();
                setActive((active + idx + 1) % total);
              }}
              aria-label={t('तस्वीर देखें', 'View photo')}
            >
              <img src={src} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>

        {/* Continuous Curved Golden 3D Photo Ribbon extending from behind the circle to the right */}
        <div className="hero4-ribbon-wrap" aria-hidden="true">
          <svg className="hero4-ribbon-gold-bg" viewBox="0 0 820 340" preserveAspectRatio="none">
            <defs>
              <linearGradient id="h4RibbonGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#c78b2a" />
                <stop offset="28%" stopColor="#f3d285" />
                <stop offset="56%" stopColor="#d1932e" />
                <stop offset="85%" stopColor="#f8df9c" />
                <stop offset="100%" stopColor="#c98824" />
              </linearGradient>
              <linearGradient id="h4RibbonBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e8d2ab" />
                <stop offset="50%" stopColor="#f6ead4" />
                <stop offset="100%" stopColor="#e2c38f" />
              </linearGradient>
            </defs>
            {/* Soft drop shadow path */}
            <path
              d="M0,78 C240,72 560,115 820,42 L820,248 C560,295 240,268 0,322 Z"
              fill="rgba(120,82,25,0.16)"
              transform="translate(0,12)"
            />
            {/* Main ribbon golden outer frame */}
            <path
              d="M0,70 C240,64 560,108 820,34 L820,240 C560,288 240,260 0,314 Z"
              fill="url(#h4RibbonGold)"
            />
            {/* Inner ribbon body */}
            <path
              d="M0,80 C240,74 560,116 820,44 L820,230 C560,278 240,250 0,304 Z"
              fill="url(#h4RibbonBody)"
            />
          </svg>

          <div className="hero4-ribbon-panels">
            {current.ribbon.map((src, idx) => (
              <div key={`${current.id}-rib-${idx}`} className={`hero4-ribbon-panel hero4-ribbon-panel-${idx + 1}`}>
                <img src={src} alt="" loading="lazy" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        {/* Central Dominant Double-Gold Circular Photograph */}
        <div key={current.id} className="hero4-main-circle">
          <div className="hero4-main-ring">
            <div className="hero4-main-photo">
              <img
                src={current.mainImg}
                alt={hi ? current.mainAltHi : current.mainAltEn}
                loading="eager"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Small Pagination Dots at Bottom-Left/Center */}
      <div className="hero4-dots swiper-no-swiping" role="tablist" aria-label={t('स्लाइड चुनें', 'Choose slide')}>
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`${t('स्लाइड', 'Slide')} ${i + 1}`}
            className={`hero4-dot${i === active ? ' is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setActive(i);
            }}
          />
        ))}
      </div>

      {/* Minimal Circular Navigation Arrows near Bottom-Right */}
      <div className="hero4-nav-group swiper-no-swiping">
        <button
          type="button"
          className="hero4-nav-btn"
          onClick={(e) => {
            e.stopPropagation();
            step(-1);
          }}
          aria-label={t('पिछली तस्वीर', 'Previous slide')}
        >
          ←
        </button>
        <button
          type="button"
          className="hero4-nav-btn"
          onClick={(e) => {
            e.stopPropagation();
            step(1);
          }}
          aria-label={t('अगली तस्वीर', 'Next slide')}
        >
          →
        </button>
      </div>
    </div>
  );
}
