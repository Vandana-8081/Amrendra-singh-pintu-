'use client';

import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Hero3DShowcase from './Hero3DShowcase';

export default function HomeHeroSlider({ name, lang }: { name: string; lang: 'hi' | 'en' }) {
  const surname = lang === 'hi' ? 'सिंह' : 'Singh';
  const nameParts = name.split(surname);
  const nameTail = nameParts.slice(1).join(surname);
  const nickname = nameTail.match(/(['‘][^'’]+['’])/)?.[1];
  return (
    <section
      className="hero-banner"
      aria-label="Amarendra Singh Pintu campaign banners"
    >
      <h1 className="sr-only">{name}</h1>
      <Swiper
        modules={[Autoplay, Navigation]}
        className="hero-banner-swiper"
        slidesPerView={1}
        loop
        speed={550}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        navigation={{ prevEl: '.hero-banner-prev', nextEl: '.hero-banner-next' }}
      >
        <SwiperSlide>
          <picture>
            <source media="(max-width: 767px)" srcSet="/assets/img/banner%20mobile1.jpg.jpeg" />
            <img src="/assets/img/banner%20desk1.jpg.jpeg" alt={name} width={1920} height={800} fetchPriority="high" />
          </picture>
          <div className="hero-banner-copy" aria-hidden="true">
            <div className="hero-banner-kicker">
              <span className="hero-banner-kicker-bar" />
              <div className="hero-banner-kicker-text">
                <span className="hero-banner-kicker-role">
                  {lang === 'hi' ? 'सदस्य' : 'MEMBER'}
                </span>
                <span className="hero-banner-kicker-org">
                  {lang === 'hi' ? 'भारतीय जनता पार्टी • अमेठी' : 'BHARATIYA JANATA PARTY • AMETHI'}
                </span>
              </div>
            </div>
            <p className="hero-banner-name">
              <span className="hero-banner-line1">{nameParts[0].trim()}</span>
              <span className="hero-banner-line2">
                <span className="hero-banner-surname">{surname}</span>
                {nickname ? (
                  <> <span className="hero-banner-nickname">{nickname}</span></>
                ) : (
                  nameTail && ` ${nameTail.trim()}`
                )}
              </span>
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide className="hero-banner-3d-slide">
          <Hero3DShowcase lang={lang} />
        </SwiperSlide>
      </Swiper>
      <button type="button" className="hero-banner-control hero-banner-prev" aria-label="Previous banner">
        <span aria-hidden="true">‹</span>
      </button>
      <button type="button" className="hero-banner-control hero-banner-next" aria-label="Next banner">
        <span aria-hidden="true">›</span>
      </button>
    </section>
  );
}
