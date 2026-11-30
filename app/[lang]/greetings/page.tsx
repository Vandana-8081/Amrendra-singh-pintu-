import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import ECard from '../../../components/ECard';
import SectionWave from '../../../components/SectionWave';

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
        <div className="ecard-container">
          <div className="ecard-hero-inner">
            <h1>{t('e-Card: अपने नाम से शुभकामनाएँ भेजें', 'e-Card: send greetings with your name')}</h1>
            <p>
              {t(
                'अवसर चुनें, अपना नाम और फ़ोटो जोड़ें, तथा कार्ड डाउनलोड करें या सीधे WhatsApp पर साझा करें।',
                'Choose an occasion, add your name and photo, and download the card or share it straight to WhatsApp.'
              )}
            </p>
            <div className="ecard-hero-bar" aria-hidden="true" />
          </div>
        </div>
      </header>

      <SectionWave fromBg="#fbfaf7" toBg="#ffffff" flip />

      <div className="ecard-container ecard-body">
        <ECard lang={lang} />
      </div>
    </div>
  );
}
