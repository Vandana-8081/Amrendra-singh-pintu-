'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type { Lang } from '../lib/site';

export interface PresencePhoto {
  id: string;
  src: string;
  caption: string;
  width: number;
  height: number;
}

export default function PublicPresenceSlider({
  photos,
  lang,
}: {
  photos: PresencePhoto[];
  lang: Lang;
}) {
  const hi = lang === 'hi';

  return (
    <div className="public-presence-slider-wrap rv d1">
      <div className="public-presence-slider-frame">
        <Swiper
          className="public-presence-swiper"
          modules={[Autoplay, Keyboard, Navigation, Pagination]}
          slidesPerView={1}
          loop
          speed={650}
          grabCursor
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: '.public-presence-prev',
            nextEl: '.public-presence-next',
          }}
          pagination={{
            el: '.public-presence-dots',
            clickable: true,
          }}
        >
          {photos.map((photo, index) => (
            <SwiperSlide key={photo.id}>
              <figure className="public-presence-slide">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width={photo.width}
                  height={photo.height}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          className="public-presence-nav-btn public-presence-prev"
          aria-label={hi ? 'पिछली तस्वीर' : 'Previous photo'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          type="button"
          className="public-presence-nav-btn public-presence-next"
          aria-label={hi ? 'अगली तस्वीर' : 'Next photo'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
      <div className="public-presence-dots" />
    </div>
  );
}
