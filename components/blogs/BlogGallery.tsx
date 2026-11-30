'use client';
import { useState } from 'react';

export default function BlogGallery({ images, title, lang = 'hi' }: { images: string[]; title: string; lang?: 'hi' | 'en' }) {
  const [active, setActive] = useState<string | null>(null);
  if (!images || images.length === 0) return null;
  const hi = lang === 'hi';

  return (
    <section className="blog-detail-gallery" aria-label={hi ? 'फ़ोटो गैलरी' : 'Photo gallery'}>
      <h3>{hi ? 'संबंधित तस्वीरें' : 'Photo Gallery'}</h3>
      <div className="blog-detail-gallery-grid">
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            className="blog-gallery-thumb"
            onClick={() => setActive(src)}
            aria-label={`${title} (${i + 1})`}
          >
            <img src={src} alt={`${title} (${i + 1})`} loading="lazy" />
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="lb on"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <button type="button" className="x" aria-label={hi ? 'बंद करें' : 'Close'} onClick={() => setActive(null)}>
            ×
          </button>
          <img src={active} alt={title} />
        </div>
      ) : null}
    </section>
  );
}
