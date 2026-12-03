'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { path, tr, type Lang, type MeetingItem } from '../lib/site';

interface MeetingsSliderProps {
  lang: Lang;
  items: readonly MeetingItem[];
}

export default function MeetingsSlider({ lang, items }: MeetingsSliderProps) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const total = items.length;
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

  if (total === 0) return null;

  return (
    <section id="meetings" aria-labelledby="meetings-title" className="meetings-section">
      <div className="wrap">
        <div className="sec-head meetings-head rv">
          <div>
            <h2 id="meetings-title">{t('भेंट एवं संवाद', 'Meetings & Dialogue')}</h2>
            <p className="lead">{t('सार्वजनिक जीवन से जुड़ी प्रमुख भेंट एवं संवाद।', 'Key meetings and dialogues from public life.')}</p>
          </div>
          <Link className="meetings-all-link" href={`${path(lang, 'gallery')}#photos`}>
            <span>{t('सारा मीडिया', 'All media')}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="meetings-swiper-shell rv">
          {total > 1 && (
            <>
              <button
                ref={setPrevEl}
                type="button"
                className="meetings-nav-btn meetings-nav-prev"
                aria-label={t('पिछली भेंट', 'Previous meeting')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                ref={setNextEl}
                type="button"
                className="meetings-nav-btn meetings-nav-next"
                aria-label={t('अगली भेंट', 'Next meeting')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}

          <Swiper
            className="meetings-swiper"
            modules={[Navigation, Pagination, Keyboard]}
            slidesPerView={1}
            spaceBetween={32}
            navigation={total > 1 ? { prevEl, nextEl } : false}
            pagination={total > 1 ? { clickable: true } : false}
            keyboard={{ enabled: true }}
            loop={total > 1}
          >
            {items.map((m, i) => (
              <SwiperSlide key={m.id}>
                <article className="meeting-row meeting-slide-row">
                  <div className="meeting-media">
                    <img
                      src={m.img}
                      alt={tr(lang, m.alt)}
                      width={m.width}
                      height={m.height}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="meeting-body">
                    <h3>{tr(lang, m.title)}</h3>
                    <p>{tr(lang, m.text)}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
