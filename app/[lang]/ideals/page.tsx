import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import IdealsGrid from '../../../components/IdealsGrid';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'ideals');
}

export default async function IdealsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  return (
    <div className="ideals-page">
      <section className="ideals-hero">
        <div className="wrap ideals-hero-grid">
          <div className="ideals-hero-copy">
            <h1>{t('हमारे आदर्श', 'Our Ideals')}</h1>
            <p className="ideals-hero-lead">
              {t(
                "राष्ट्र प्रथम, अंत्योदय और संगठन। अमरेंद्र सिंह 'पिन्टू' जिन विचारों का अनुसरण करते हैं, वे संघ, भाजपा और स्वामी विवेकानंद व डॉ. कलाम जैसे राष्ट्र-निर्माताओं से आते हैं।",
                "Nation first, Antyodaya and organisation. The ideas Amarendra Singh 'Pintu' follows come from the Sangh, from the BJP and from nation-builders such as Swami Vivekananda and Dr. Kalam."
              )}
            </p>

            <div className="ideals-quote-block">
              <svg width="30" height="24" viewBox="0 0 30 24" fill="currentColor" aria-hidden="true" className="ideals-quote-mark">
                <path d="M12.5 0C5.6 2.8 1.4 8.2 1.4 15.2c0 4.6 2.8 8 6.8 8 3.5 0 6-2.5 6-5.9 0-3.3-2.3-5.6-5.5-5.6-.7 0-1.5.1-2 .4.6-3.7 2.8-6.8 6.8-8.7L12.5 0zm16 0c-6.9 2.8-11.1 8.2-11.1 15.2 0 4.6 2.8 8 6.8 8 3.5 0 6-2.5 6-5.9 0-3.3-2.3-5.6-5.5-5.6-.7 0-1.5.1-2 .4.6-3.7 2.8-6.8 6.8-8.7L28.5 0z" />
              </svg>
              <blockquote>
                {t(
                  '“छोटे मन से कोई बड़ा नहीं होता, टूटे मन से कोई खड़ा नहीं होता।”',
                  '“No one becomes great with a small mind, and no one stands tall with a broken spirit.”'
                )}
              </blockquote>
              <p className="ideals-quote-attr">
                <b>{t('भारत रत्न अटल बिहारी वाजपेयी', 'Bharat Ratna Atal Bihari Vajpayee')}</b>
                <br />
                {t('भाजपा के संस्थापक अध्यक्ष, पूर्व प्रधानमंत्री', 'Founding president of the BJP, former Prime Minister')}
              </p>
            </div>
          </div>

          <div className="ideals-hero-media">
            <figure className="ideals-portrait">
              <img
                src="/assets/img/ideals/atal-bihari-vajpayee.jpg"
                alt={t('भारत रत्न अटल बिहारी वाजपेयी', 'Bharat Ratna Atal Bihari Vajpayee')}
                width={1280}
                height={1600}
                fetchPriority="high"
              />
              <figcaption>1924–2018</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#fbfaf7" toBg="#ffffff" />

      <IdealsGrid lang={lang} />
    </div>
  );
}
