'use client';
import { useState } from 'react';
import { VIDEOS, idx, type Lang } from '../lib/site';

export default function Videos({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const i = idx(lang);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = VIDEOS[active];

  return (
    <section id="videos" aria-labelledby="videos-title" className="videos-section alt">
      <div className="wrap">
        <h2 id="videos-title">{t('वीडियो', 'Videos')}</h2>
        <p className="videos-sub">{t('ज़मीन से झलक', 'From the field')}</p>

        <div className="videos-grid">
          <div className="videos-media-col">
            <div className="video-feature-card">
              {playing ? (
                <video key={current.src} src={current.src} poster={current.poster} controls autoPlay playsInline className="video-feature-preview" onEnded={() => setPlaying(false)} />
              ) : (
                <button type="button" aria-label={`${t('वीडियो चलाएँ:', 'Play video:')} ${current.title[i]}`} className="video-feature-btn" onClick={() => setPlaying(true)}>
                  <video src={`${current.src}#t=0.5`} poster={current.poster} muted playsInline preload="metadata" className="video-feature-preview" />
                  <span className="video-feature-shade" aria-hidden="true" />
                  <span className="video-play-wrap" aria-hidden="true"><span className="video-play-btn"><span className="video-play-ring" /><span className="video-play-tri">▶</span></span></span>
                </button>
              )}
            </div>
          </div>

          <div className="videos-info-col">
            <div className="video-meta">
              <span className="video-meta-date">{current.date[i]}</span>
              <span className="video-meta-sep">{current.place[i]}</span>
              <span className="video-meta-sep">{current.tag[i]}</span>
            </div>

            <h3 className="video-title">{current.title[i]}</h3>
            <p className="video-desc">{current.text[i]}</p>

            <button type="button" className="video-watch-link" onClick={() => setPlaying(true)}>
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
                        setPlaying(true);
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
          </div>
        </div>
      </div>
    </section>
  );
}
