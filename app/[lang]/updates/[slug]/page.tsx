import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LANGS, NAME, SITE_URL, UPDATES, path, tr, type Lang } from '../../../../lib/site';
import DownloadLink from '../../../../components/DownloadLink';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ lang: Lang; slug: string }> {
  return LANGS.flatMap((lang) => UPDATES.map((u) => ({ lang, slug: u.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const item = UPDATES.find((u) => u.slug === slug);
  if (!item) return {};
  const title = `${tr(lang, item.title)} | ${NAME(lang)}`;
  const description = tr(lang, item.summary);
  const url = `${SITE_URL}${path(lang, 'updates')}/${item.slug}`;
  const hiUrl = `${SITE_URL}${path('hi', 'updates')}/${item.slug}`;
  const enUrl = `${SITE_URL}${path('en', 'updates')}/${item.slug}`;
  const ogImg = `${SITE_URL}${item.img}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { hi: hiUrl, en: enUrl, 'x-default': hiUrl },
    },
    openGraph: {
      type: 'article',
      siteName: NAME(lang),
      title: tr(lang, item.title),
      description,
      url,
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      publishedTime: item.dateISO,
      images: [ogImg],
    },
    twitter: {
      card: 'summary_large_image',
      title: tr(lang, item.title),
      description,
      images: [ogImg],
    },
  };
}

export default async function UpdateDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const item = UPDATES.find((u) => u.slug === slug);
  if (!item) notFound();

  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const curIdx = UPDATES.findIndex((u) => u.slug === slug);
  const others = [1, 2, 3]
    .map((offset) => UPDATES[(curIdx + offset) % UPDATES.length])
    .filter((u) => u && u.slug !== item.slug);
  const updateUrl = `${SITE_URL}${path(lang, 'updates')}/${item.slug}`;
  const newsArticleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        headline: tr(lang, item.title),
        description: tr(lang, item.summary),
        image: [`${SITE_URL}${item.img}`],
        datePublished: item.dateISO,
        author: { '@type': 'Person', name: NAME(lang) },
        mainEntityOfPage: updateUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('होम', 'Home'), item: `${SITE_URL}${path(lang, 'index')}` },
          { '@type': 'ListItem', position: 2, name: t('अपडेट्स', 'Updates'), item: `${SITE_URL}${path(lang, 'updates')}` },
          { '@type': 'ListItem', position: 3, name: tr(lang, item.title), item: updateUrl },
        ],
      },
    ],
  };
  const articleText = [
    tr(lang, item.title),
    `${tr(lang, item.date)} · ${tr(lang, item.place)}`,
    '',
    tr(lang, item.summary),
    ...item.details.map((paragraph) => tr(lang, paragraph)),
    '',
    updateUrl,
  ].join('\n\n');
  const articleDownload = `data:text/plain;charset=utf-8,${encodeURIComponent(articleText)}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(newsArticleJsonLd) }} />
      <div className="page-hero">
        <div className="wrap">
          <div className="ph-grid">
            <div className="ph-main">
              <div className="ev-meta" style={{ marginBottom: 12 }}>
                <span className="tag">{tr(lang, item.tag)}</span>
                <time dateTime={item.dateISO}>{tr(lang, item.date)}</time>
                <span>· {tr(lang, item.place)}</span>
              </div>
              <h1>{tr(lang, item.title)}</h1>
              <nav className="crumbs" aria-label={t('ब्रेडक्रम्ब', 'Breadcrumb')}>
                <Link href={path(lang, 'index')}>{t('होम', 'Home')}</Link>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
                <Link href={path(lang, 'updates')}>{t('अपडेट्स', 'Updates')}</Link>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
                <span aria-current="page">{tr(lang, item.tag)}</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="ev-section">
        <div className="wrap">
          <div className="ev-detail">
            <article>
              <p className="lead" style={{ marginBottom: 20 }}>{tr(lang, item.summary)}</p>
              {item.details.map((para, i) => (
                <p key={i}>{tr(lang, para)}</p>
              ))}
              <div className="foot-links">
                <DownloadLink
                  href={articleDownload}
                  filename={`${item.slug}.txt`}
                  label={t('खबर डाउनलोड करें', 'Download news')}
                />
                <Link className="link-arrow" href={path(lang, 'updates')}>
                  ← {t('सभी अपडेट्स पर वापस जाएँ', 'Back to all updates')}
                </Link>
              </div>
            </article>
            <div className="ev-detail-gallery">
              {(item.images && item.images.length > 0 ? item.images : [item.img]).slice(0, 3).map((src, idx) => (
                <div key={src} className={`ev-detail-media${idx === 0 ? ' is-lead' : ''}`}>
                  <img src={src} alt={`${tr(lang, item.title)} (${idx + 1})`} loading={idx === 0 ? 'eager' : 'lazy'} />
                </div>
              ))}
              {item.videos?.map((vsrc) => (
                <div key={vsrc} className="ev-detail-media is-lead">
                  <video src={vsrc} poster={item.img} controls playsInline preload="metadata" style={{ width: '100%', display: 'block' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="upd-list-section" style={{ paddingTop: 0 }} aria-labelledby="more-updates-heading">
        <div className="wrap" style={{ paddingTop: 12 }}>
          <h2 id="more-updates-heading" style={{ marginBottom: 26, fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
            {t('अन्य अपडेट्स', 'More updates')}
          </h2>
          <div className="upd-grid">
            {others.map((u) => (
              <article key={u.slug} className="upd-article">
                <Link tabIndex={-1} aria-hidden="true" className="upd-article-img" href={`${path(lang, 'updates')}/${u.slug}`}>
                  <img src={u.img} alt="" loading="lazy" />
                </Link>
                <div className="upd-article-body">
                  <p className="upd-article-meta">
                    <span className="upd-article-cat">{tr(lang, u.tag)}</span>
                    <span className="upd-article-sep" aria-hidden="true">|</span>
                    <time dateTime={u.dateISO}>{tr(lang, u.date)}</time>
                  </p>
                  <h3>
                    <Link href={`${path(lang, 'updates')}/${u.slug}`}>{tr(lang, u.title)}</Link>
                  </h3>
                  <p className="upd-article-summary">{tr(lang, u.summary)}</p>
                  <Link className="upd-article-more" href={`${path(lang, 'updates')}/${u.slug}`}>
                    <span>{t('आगे पढ़ें', 'Read more')}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
