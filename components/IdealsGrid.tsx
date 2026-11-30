'use client';
import { useState } from 'react';
import { IDEALS, idx, type IdealItem, type Lang } from '../lib/site';

type IdealFilter = 'all' | IdealItem['cat'];

export default function IdealsGrid({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const i = idx(lang);
  const [cat, setCat] = useState<IdealFilter>('all');

  const filters: ReadonlyArray<{ key: IdealFilter; label: string; count: number }> = [
    { key: 'all', label: hi ? 'सभी' : 'All', count: IDEALS.length },
    { key: 'rss', label: hi ? 'राष्ट्रीय स्वयंसेवक संघ' : 'Rashtriya Swayamsevak Sangh', count: IDEALS.filter((x) => x.cat === 'rss').length },
    { key: 'bjp', label: hi ? 'भारतीय जनता पार्टी' : 'Bharatiya Janata Party', count: IDEALS.filter((x) => x.cat === 'bjp').length },
    { key: 'nation', label: hi ? 'राष्ट्र-निर्माता' : 'Nation-builders', count: IDEALS.filter((x) => x.cat === 'nation').length },
  ];

  const items = cat === 'all' ? IDEALS : IDEALS.filter((x) => x.cat === cat);

  return (
    <section className="ideals-section">
      <div className="wrap">
        <h2 className="sr-only">{hi ? 'हमारे आदर्श: सूची' : 'Our ideals: the list'}</h2>

        <div role="group" aria-label={hi ? 'श्रेणी' : 'Category'} className="ideals-filters">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={cat === f.key}
              className={`ideals-filter-btn${cat === f.key ? ' is-active' : ''}`}
              onClick={() => setCat(f.key)}
            >
              <span>{f.label}</span>
              <small>{f.count}</small>
            </button>
          ))}
        </div>

        <div className="ideals-grid">
          {items.map((item) => (
            <figure key={item.id} className="ideals-card">
              <div className="ideals-card-media">
                <img src={item.img} alt={item.name[i]} width={640} height={800} loading="lazy" />
                <span className="ideals-year-badge">{item.years[i]}</span>
              </div>
              <figcaption className="ideals-card-body">
                <h3>{item.name[i]}</h3>
                <span className="ideals-role">{item.role[i]}</span>
                {item.isQuote ? (
                  <blockquote className="ideals-card-quote">“{item.text[i]}”</blockquote>
                ) : (
                  <p className="ideals-card-desc">{item.text[i]}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
