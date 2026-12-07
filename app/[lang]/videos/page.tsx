import type { Metadata } from 'next';
import { NAME, type Lang } from '../../../lib/site';
import { customPageMeta, META_SITE_URL } from '../../../lib/meta';
import Videos from '../../../components/Videos';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const hiUrl = `${META_SITE_URL}/videos`;
  const enUrl = `${META_SITE_URL}/en/videos`;
  return customPageMeta({
    lang,
    title: hi ? `वीडियो व कार्यक्रम झलकियाँ | ${NAME(lang)}` : `Videos & Public Service Highlights | ${NAME(lang)}`,
    description: hi
      ? 'अमेठी में अमरेन्द्र सिंह पिन्टू के जनसेवा अभियान, कंबल वितरण, नारी सम्मान और जनसंवाद कार्यक्रमों के वीडियो।'
      : "Watch videos of Amrendra Singh 'Pintu's public service drives, community programmes and outreach in Amethi.",
    url: hi ? hiUrl : enUrl,
    hiUrl,
    enUrl,
    keywords: hi
      ? ['अमरेन्द्र सिंह पिन्टू वीडियो', 'अमेठी जनसेवा कार्यक्रम', 'अमेठी जनसंवाद']
      : ['Amrendra Singh Pintu Videos', 'Amethi Public Service Activities', 'Amethi Jan Sampark'],
  });
}

export default async function VideosPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';

  return (
    <div className="videos-page">
      <Videos lang={lang} />
    </div>
  );
}
