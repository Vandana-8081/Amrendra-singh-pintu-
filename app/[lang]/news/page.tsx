import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import { NewsCards } from '../../../components/Blocks';
import PageBanner from '../../../components/PageBanner';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'news');
}

export default async function News({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={t('समाचार', 'News')}
        tag={t('मीडिया एवं प्रेस कवरेज', 'Media & Press')}
        title={t('समाचारों में', 'In the news')}
        subtitle={t('स्थानीय और क्षेत्रीय समाचार-पत्रों में प्रकाशित जनसेवा, कार्यक्रमों और अभियानों की प्रमुख खबरें।', 'Coverage of public service drives, programmes and initiatives in local and regional media.')}
        imageSrc="/assets/img/g/g24.jpg"
        imageAlt={t('सम्मान समारोह एवं मीडिया कवरेज', 'Felicitation programme and media coverage')}
      />
      <SectionWave fromBg="#081621" toBg="#ffffff" darkStroke overlay />
      <section><div className="wrap"><div style={{ display: 'grid', gap: 22 }}><NewsCards lang={lang} /></div>
        <p className="note" style={{ marginTop: 24 }}>{t('और समाचार जुड़ते रहेंगे। अपने पास की कटिंग भेजने के लिए संपर्क करें।', 'More coverage will be added. Contact us to send clippings.')}</p></div></section>
    </>
  );
}
