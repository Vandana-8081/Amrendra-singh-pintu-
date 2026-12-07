import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import ECard from '../../../components/ECard';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'greetings');
}

export default async function Greetings({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  return (
    <div className="ecard-page">
      <header className="ecard-hero">
        <picture className="ecard-hero-picture" aria-hidden="true">
          <source media="(max-width: 767px)" srcSet="/assets/img/banner/blog%20banner%20mobile.png" />
          <img src="/assets/img/banner/ecard%20desk%20b.png" alt="" />
        </picture>
        <div className="ecard-container">
          <div className="ecard-hero-inner">
            <h1>{t('ई-कार्ड: अपने नाम से शुभकामनाएँ भेजें', 'e-Card: send greetings with your name')}</h1>
            <p>
              {t(
                'अवसर चुनें, अपना नाम और फ़ोटो जोड़ें, तथा कार्ड डाउनलोड करें या सीधे WhatsApp पर साझा करें।',
                'Choose an occasion, add your name and photo, and download the card or share it straight to WhatsApp.'
              )}
            </p>
          </div>
        </div>
      </header>


      <div className="ecard-container ecard-body">
        <ECard lang={lang} />
      </div>
    </div>
  );
}
