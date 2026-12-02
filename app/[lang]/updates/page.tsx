import type { Metadata } from 'next';
import Link from 'next/link';
import { UPDATES, path, tr, type Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import PageBanner from '../../../components/PageBanner';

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
        imageSrc="/assets/img/banner/updaes%20banner%20desk.png"
        imageAlt={t('जनसंपर्क एवं क्षेत्रीय दौरे', 'Public outreach and field visits')}
        fitImageHeight
      />

      <section className="upd-list-section" aria-labelledby="all-updates-heading">
        <h2 id="all-updates-heading" className="sr-only">{t('सभी अपडेट्स', 'All updates')}</h2>
        <div className="wrap">
          <div className="home-upd-grid">
            {UPDATES.map((u, i) => {
              const delayCls = i % 2 === 1 ? ' zen-d1' : '';
              return (
                <Link
                  key={u.slug}
                  className={`home-upd-card zen-reveal${delayCls}`}
                  href={`${path(lang, 'updates')}/${u.slug}`}
                >
                  <div className="home-upd-media">
                    <img src={u.img} alt={tr(lang, u.title)} loading="lazy" />
                    <span className="home-upd-badge">{tr(lang, u.tag)}</span>
                  </div>
                  <div className="home-upd-body">
                    <h3>{tr(lang, u.title)}</h3>
                    <p className="home-upd-summary">{tr(lang, u.summary)}</p>
                    <span className="home-upd-more">
                      {t('आगे पढ़ें', 'Read more')} →
                    </span>
                  </div>
                  <div className="home-upd-foot">
                    <time dateTime={u.dateISO}>{tr(lang, u.date)}</time>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
