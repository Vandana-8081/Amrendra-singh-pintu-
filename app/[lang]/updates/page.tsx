import type { Metadata } from 'next';
import Link from 'next/link';
import { UPDATES, path, tr, type Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import PageBanner from '../../../components/PageBanner';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'updates');
}

export default async function UpdatesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={t('अपडेट्स', 'Updates')}
        tag={t('क्षेत्रीय दौरे एवं जनसेवा', 'Field Visits & Service')}
        title={t('अपडेट्स एवं गतिविधियाँ', 'Updates & Activities')}
        subtitle={t(
          'अमेठी क्षेत्र में किए जा रहे दौरों, जनसंपर्क, जनसेवा के कार्यों, धार्मिक-सांस्कृतिक सहभागिता और प्रमुख गतिविधियों की ताज़ा जानकारी।',
          'Follow recent field visits, public outreach, Sewa Sankalp programmes, community gatherings and service initiatives across Amethi.'
        )}
        imageSrc="/assets/img/g/g19.jpg"
        imageAlt={t('जनसंपर्क एवं क्षेत्रीय दौरे', 'Public outreach and field visits')}
      />

      <SectionWave fromBg="#081621" toBg="#ffffff" darkStroke overlay />

      <section className="upd-list-section" aria-labelledby="all-updates-heading">
        <h2 id="all-updates-heading" className="sr-only">{t('सभी अपडेट्स', 'All updates')}</h2>
        <div className="wrap">
          <div className="upd-grid">
            {UPDATES.map((u) => (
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
