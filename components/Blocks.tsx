import Link from 'next/link';
import { VISION, NEWS, TIMELINE, MEETINGS, path, tr, idx, type Lang, type GalleryItem } from '../lib/site';
import MeetingsSlider from './MeetingsSlider';

export function PageTitle({ title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="ptitle"><div className="wrap">
      <h1>{title}</h1>{lead ? <p className="lead">{lead}</p> : null}
    </div></section>
  );
}

export function VisionCards({ lang, n = 6 }: { lang: Lang; n?: number }) {
  return VISION.slice(0, n).map(([ic, ti, tx], i) => (
    <article key={i} className={`card rv d${(i % 3) + 1}`}><div className="ico">{ic}</div><h3>{tr(lang, ti)}</h3><p>{tr(lang, tx)}</p></article>
  ));
}

export function Timeline({ lang }: { lang: Lang }) {
  return (
    <div className="timeline">
      {TIMELINE.map((t, i) => (
        <div className="tl rv" key={i}><time>{tr(lang, t.date)}</time><h3>{tr(lang, t.title)}</h3>
          <p>{tr(lang, t.text)}{t.url ? <> <a href={t.url} target="_blank" rel="noopener">{lang === 'hi' ? 'स्रोत' : 'Source'} ↗</a></> : null}</p></div>
      ))}
    </div>
  );
}

export function NewsCards({ lang }: { lang: Lang }) {
  return NEWS.map((n, i) => (
    <article className="card news rv" key={i}>
      <div className="src">{tr(lang, n.src)}</div>
      <div><time className="note">{tr(lang, n.date)}</time><h3>{tr(lang, n.title)}</h3><p>{tr(lang, n.text)}</p>
        <p><a className="more" href={n.url} target="_blank" rel="noopener">{lang === 'hi' ? 'पूरी खबर पढ़ें' : 'Read the full report'} ↗</a></p>
        <a
          className="download-pill"
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(`${tr(lang, n.title)}\n\n${tr(lang, n.text)}\n\n${n.url}`)}`}
          download={`news-${i + 1}.txt`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M5 20h14v-2H5v2ZM11 3h2v8.17l2.59-2.58L17 10l-5 5-5-5 1.41-1.41L11 11.17V3Z" /></svg>
          <span>{lang === 'hi' ? 'खबर का सार डाउनलोड करें' : 'Download news summary'}</span>
        </a>
      </div>
    </article>
  ));
}

export function PhotoCard({ g, lang }: { g: GalleryItem; lang: Lang }) {
  const cap = g[4 + idx(lang)] as string;
  return (
    <figure className="photo-card"><img src={`/assets/img/t/${g[0]}.jpg`} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>
  );
}

export function MeetingsSection({ lang }: { lang: Lang }) {
  return <MeetingsSlider lang={lang} items={MEETINGS} />;
}
