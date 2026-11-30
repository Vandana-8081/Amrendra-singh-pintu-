import Link from 'next/link';
import { VISION, NEWS, TIMELINE, MEETINGS, path, tr, idx, type Lang, type GalleryItem } from '../lib/site';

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
        <p><a className="more" href={n.url} target="_blank" rel="noopener">{lang === 'hi' ? 'पूरी खबर पढ़ें' : 'Read the full report'} ↗</a></p></div>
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
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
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

        <div className="meetings-list">
          {MEETINGS.map((m, i) => (
            <article key={m.id} className={`meeting-row rv ${i % 2 === 0 ? 'meeting-row-wide' : 'meeting-row-compact'}`}>
              <div className="meeting-media">
                <img src={m.img} alt={tr(lang, m.alt)} width={m.width} height={m.height} loading="lazy" />
              </div>
              <div className="meeting-body">
                <h3>{tr(lang, m.title)}</h3>
                <p>{tr(lang, m.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
