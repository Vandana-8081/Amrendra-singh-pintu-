import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import PageBanner from '../../../components/PageBanner';
import Gallery from '../../../components/Gallery';
import PressClippings from '../../../components/PressClippings';
import Videos from '../../../components/Videos';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'gallery');
}

export default async function GalleryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  return (
    <>
      <PageBanner
        lang={lang}
        crumbLabel={t('चित्र', 'Gallery')}
        tag={t('फ़ोटो एवं वीडियो ', 'Photos & Videos')}
        title={t('तस्वीरें और वीडियो', 'Photos & Videos')}
        subtitle={t(
          'वरिष्ठ अतिथियों के साथ सौजन्य भेंट, जनसेवा कार्यक्रम, संगठन बैठकें और ज़मीनी अभियानों की झलकियाँ।',
          'Photographs with senior leaders, public service programmes, organisational meetings and moments from the ground.'
        )}
        imageSrc="/assets/img/banner/media%20banner%20desk.jpg.jpeg"
        imageAlt={t('???????? ?? ??????', 'Photos & Videos')}
        mobileImageSrc="/assets/img/banner/media%20banner%20mobile.jpg.jpeg"
        artworkOnly
        bannerClassName="media-page-banner"
      />
      <section id="photos" className="gallery-photos-section">
        <div className="wrap">
          <Gallery lang={lang} />
        </div>
      </section>
      <PressClippings lang={lang} />
      <Videos lang={lang} />
    </>
  );
}
