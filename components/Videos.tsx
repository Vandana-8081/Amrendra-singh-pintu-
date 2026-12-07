'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { VIDEOS, idx, path, type Lang } from '../lib/site';
import DownloadLink from './DownloadLink';

export default function Videos({ lang, home = false }: { lang: Lang; home?: boolean }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const i = idx(lang);
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const current = VIDEOS[active];

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  return (
    <section id="videos" aria-labelledby="videos-title" className={`videos-section alt${home ? ' videos-home-section' : ''}`}>
      <div className="wrap">
        <div className="sec-head" style={{ marginBottom: 28 }}>
          <div>
            <h2 id="videos-title">{t('वीडियो', 'Videos')}</h2>
            <p className="videos-sub" style={{ marginBottom: 0 }}>{t('ज़मीन से झलक', 'From the field')}</p>
          </div>
          {home ? (
            <Link className="btn btn-ghost btn-sm" href={`${path(lang, 'gallery')}#videos`}>
              {t('सभी वीडियो देखें', 'View all videos')} →
            </Link>
          ) : null}
        </div>

        <div className={`videos-grid${home ? ' videos-grid-home' : ''}`}>
          <div className={home ? 'videos-home-media' : 'videos-media-col'}>
            <div className={`video-feature-card${home ? ' video-feature-card-home' : ''}`}>
              <button
                type="button"
                aria-label={`${t('वीडियो चलाएँ:', 'Play video:')} ${current.title[i]}`}
                className="video-feature-btn"
                onClick={() => setModalOpen(true)}
              >
                <video
                  src={`${current.src}#t=0.5`}
                  poster={current.poster}
                  muted
                  playsInline
                  preload="metadata"
                  className="video-feature-preview"
                />
                <span className="video-feature-shade" aria-hidden="true" />
                {home ? (
                  <span className="video-home-pill" aria-hidden="true">
                    {current.date[i]} · {current.place[i]}
                  </span>
                ) : null}
                <span className="video-play-wrap" aria-hidden="true">
                  <span className="video-play-btn">
                    <span className="video-play-ring" />
                    <span className="video-play-tri">▶</span>
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div className={home ? 'videos-home-info' : 'videos-info-col'}>
            <div className="video-meta">
              <span className="video-meta-date">{current.date[i]}</span>
              <span className="video-meta-sep">{current.place[i]}</span>
              <span className="video-meta-sep">{current.tag[i]}</span>
            </div>

            <h3 className="video-title">{current.title[i]}</h3>
            <p className="video-desc">{current.text[i]}</p>

            {home ? (
              <div className="video-home-actions">
                <button type="button" className="video-btn-primary" onClick={() => setModalOpen(true)}>
                  <span>{t('वीडियो देखें', 'Watch video')}</span>
                  <span aria-hidden="true">▶</span>
                </button>
              </div>
            ) : (
              <>
                <button type="button" className="video-watch-link" onClick={() => setModalOpen(true)}>
                  {t('वीडियो देखें', 'Watch video')} <span aria-hidden="true">▶</span>
                </button>

                <div className="video-more">
                  <p className="video-more-heading">{t('अन्य वीडियो', 'More videos')}</p>
                  <ul className="video-list">
                    {VIDEOS.map((v, idxNum) => (
                      <li key={v.id}>
                        <button
                          type="button"
                          className={`video-list-item${idxNum === active ? ' is-active' : ''}`}
                          onClick={() => {
                            setActive(idxNum);
                            setModalOpen(true);
                          }}
                        >
                          <span className="video-thumb">
                            <img src={v.poster} alt="" loading="lazy" />
                            <span className="video-thumb-play" aria-hidden="true">▶</span>
                          </span>
                          <span className="video-list-text">
                            <span className="video-list-date">{v.date[i]} · {v.place[i]}</span>
                            <span className="video-list-title">{v.title[i]}</span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={current.title[i]}
          onClick={() => setModalOpen(false)}
        >
          <button
            type="button"
            className="video-modal-close"
            aria-label={t('वीडियो बंद करें', 'Close video')}
            onClick={() => setModalOpen(false)}
          >
            ×
          </button>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              className="video-modal-player"
            />
            <p className="video-modal-caption">{current.title[i]}</p>
            <DownloadLink
              href={current.src}
              filename={current.src.split('/').pop() || 'video.mp4'}
              label={t('वीडियो डाउनलोड करें', 'Download video')}
            />
          </div>
        </div>
      )}
    </section>
  );
}
