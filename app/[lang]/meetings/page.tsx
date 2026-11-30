import type { Metadata } from 'next';
import { NAME, type Lang } from '../../../lib/site';
import { MeetingsSection } from '../../../components/Blocks';
import PageBanner from '../../../components/PageBanner';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  return {
    title: hi ? `भेंट एवं संवाद – ${NAME(lang)}` : `Meetings & Dialogue – ${NAME(lang)}`,
    description: hi ? 'सार्वजनिक जीवन से जुड़ी प्रमुख भेंट एवं संवाद।' : 'Key meetings and dialogues from public life.',
  };
}

export default async function MeetingsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={t('भेंट एवं संवाद', 'Meetings')}
        tag={t('संगठन एवं नेतृत्व संवाद', 'Leadership & Dialogue')}
        title={t('भेंट एवं संवाद', 'Meetings & Dialogue')}
        subtitle={t('वरिष्ठ नेतृत्व, जनप्रतिनिधियों और क्षेत्र के नागरिकों के साथ सौजन्य भेंट एवं जनहित संवाद।', 'Key courtesy meetings and public-interest dialogues with senior leadership and citizens.')}
        imageSrc="/assets/img/g/g01.jpg"
        imageAlt={t('सौजन्य भेंट', 'Courtesy meeting')}
      />
      <SectionWave fromBg="#081621" toBg="#ffffff" darkStroke overlay />
      <MeetingsSection lang={lang} />
    </>
  );
}
