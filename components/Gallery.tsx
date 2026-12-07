'use client';
import { useEffect, useState } from 'react';
import { G, idx, type GalleryItem, type Lang } from '../lib/site';
import DownloadLink from './DownloadLink';

type GalleryFilter = 'all' | 'leaders' | 'seva' | 'prog' | 'org';

export default function Gallery({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const chips: ReadonlyArray<readonly [GalleryFilter, string]> = [
    ['all', hi ? 'सभी' : 'All'],
    ['leaders', hi ? 'नेताओं / अतिथियों के साथ' : 'With leaders & guests'],
    ['seva', hi ? 'जनसेवा' : 'Service'],
    ['prog', hi ? 'कार्यक्रम' : 'Programmes'],
    ['org', hi ? 'संगठन / साथी' : 'Organisation'],
  ];
  const [f, setF] = useState<GalleryFilter>('all');
  const [cur, setCur] = useState<number | null>(null);
  const vis = G.filter((g) => f === 'all' || g[3] === f);
  const cap = (g: GalleryItem): string => g[4 + idx(lang)] as string;

  useEffect(() => {
    if (cur === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCur(null);
      if (e.key === 'ArrowLeft') setCur((c) => (c === null ? 0 : (c + vis.length - 1) % vis.length));
      if (e.key === 'ArrowRight') setCur((c) => (c === null ? 0 : (c + 1) % vis.length));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [cur, vis.length]);

  const open = cur !== null ? vis[cur] : null;
  return (
    <>
      <div className="chips">
        {chips.map(([k, v]) => (
          <button key={k} className={`chip${f === k ? ' on' : ''}`} onClick={() => { setF(k); setCur(null); }}>{v}</button>
        ))}
      </div>
      <div className="masonry">
        {vis.map((g, i) => (
          <figure key={g[0]} className={i === 0 ? 'feat' : undefined} onClick={() => setCur(i)}>
            <img src={`/assets/img/t/${g[0]}.jpg`} alt={cap(g)} loading="lazy" width={g[1]} height={g[2]} /><figcaption>{cap(g)}</figcaption>
          </figure>
        ))}
      </div>
      <div className={`lb${open ? ' on' : ''}`} role="dialog" aria-label="Photo viewer" onClick={(e) => { if (e.target === e.currentTarget) setCur(null); }}>
        <button className="x" aria-label="Close" onClick={() => setCur(null)}>×</button>
        <button className="pv" aria-label="Previous" onClick={() => setCur(cur === null ? 0 : (cur + vis.length - 1) % vis.length)}>‹</button>
        {open ? <>
          <img src={`/assets/img/g/${open[0]}.jpg`} alt={cap(open)} />
          <p>{cap(open)}</p>
          <DownloadLink
            href={`/assets/img/g/${open[0]}.jpg`}
            filename={`${open[0]}.jpg`}
            label={hi ? 'फोटो डाउनलोड करें' : 'Download photo'}
            overlay
            onClick={(e) => e.stopPropagation()}
          />
        </> : null}
        <button className="nx" aria-label="Next" onClick={() => setCur(cur === null ? 0 : (cur + 1) % vis.length)}>›</button>
      </div>
    </>
  );
}
