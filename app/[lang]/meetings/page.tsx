import type { Metadata } from 'next';
import { NAME, type Lang } from '../../../lib/site';
import { customPageMeta, META_SITE_URL } from '../../../lib/meta';
import { MeetingsSection } from '../../../components/Blocks';
import PageBanner from '../../../components/PageBanner';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const hiUrl = `${META_SITE_URL}/meetings`;
  const enUrl = `${META_SITE_URL}/en/meetings`;
  return customPageMeta({
    lang,
    title: hi ? `अमरेन्द्र सिंह पिन्टू भेंट एवं जनसंवाद | ${NAME(lang)}` : `Amrendra Singh Pintu Public Meetings & Dialogue | ${NAME(lang)}`,
    description: hi
      ? 'वरिष्ठ नेतृत्व, जनप्रतिनिधियों और अमेठी के नागरिकों के साथ अमरेन्द्र सिंह पिन्टू की प्रमुख भेंट एवं जनसंवाद।'
      : "Key courtesy meetings and public-interest dialogues of Amrendra Singh 'Pintu' with senior BJP leadership and Amethi citizens.",
    url: hi ? hiUrl : enUrl,
    hiUrl,
    enUrl,
    keywords: hi
      ? ['अमरेंद्र सिंह जनसंपर्क', 'अमेठी जनसभा', 'अमेठी जनसंवाद', 'अमरेन्द्र सिंह पिन्टू भेंट']
      : ['Amrendra Singh Pintu Public Meetings', 'Amethi Public Meeting', 'Amethi Jan Sampark', 'Amrendra Singh Pintu Public Interaction'],
  });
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
      <MeetingsSection lang={lang} />
    </>
  );
}
