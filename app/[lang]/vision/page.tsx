import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import { VisionCards } from '../../../components/Blocks';
import PageBanner from '../../../components/PageBanner';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'vision');
}

export default async function Vision({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={t('विज़न व संकल्प', 'Vision')}
        tag={t('अमेठी विधानसभा 186', 'Amethi Assembly 186')}
        title={t('अमेठी के लिए हमारी प्राथमिकताएँ', 'Our priorities for Amethi')}
        subtitle={t('जनसेवा, नारी सम्मान, मतदाता जागरूकता, मज़बूत संगठन और सबका विकास — क्षेत्र के समग्र उत्थान का संकल्प।', 'Public service, women’s honour, voter awareness, strong organisation and inclusive development for Amethi.')}
        imageSrc="/assets/img/g/g15.jpg"
        imageAlt={t('जनसभा एवं संकल्प', 'Public gathering and resolve')}
      />
      <SectionWave fromBg="#081621" toBg="#ffffff" darkStroke overlay />
      <section><div className="wrap"><div className="grid3"><VisionCards lang={lang} n={6} /></div>
      </div></section>
    </>
  );
}
