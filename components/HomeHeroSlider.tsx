'use client';

import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function HomeHeroSlider({ name, lang }: { name: string; lang: 'hi' | 'en' }) {
  const surname = lang === 'hi' ? 'सिंह' : 'Singh';
  const nameParts = name.split(surname);
  const nameTail = nameParts.slice(1).join(surname);
  const nickname = nameTail.match(/(['‘][^'’]+['’])/)?.[1];
  const nameTailParts = nickname ? nameTail.split(nickname) : [nameTail];
  return (
    <section className="hero-banner" aria-label="Amarendra Singh Pintu campaign banners">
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
            <p className="hero-banner-name">
              {nameParts[0]}<span className="hero-banner-surname">{surname}</span>
              {nickname ? <>{nameTailParts[0]}<span className="hero-banner-nickname">{nickname}</span>{nameTailParts.slice(1).join(nickname)}</> : nameTail}
            </p>
            <p className="hero-banner-tagline">{lang === 'hi' ? 'भारतीय जनता पार्टी के सदस्य' : 'Member of the Bharatiya Janata Party'}</p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <picture>
            <source media="(max-width: 767px)" srcSet="/assets/img/banner%20mobile2.jpg.jpeg" />
            <img src="/assets/img/banner2.jpg.jpeg" alt={`${name} at a public programme`} width={1920} height={800} />
          </picture>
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
