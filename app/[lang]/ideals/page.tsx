import type { Metadata } from 'next';
import type { Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import IdealsGrid from '../../../components/IdealsGrid';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'ideals');
}

export default async function IdealsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  return (
    <div className="ideals-page">
      <section className="ideals-hero">
        <picture className="ideals-hero-picture" aria-hidden="true">
          <source media="(max-width: 767px)" srcSet="/assets/img/banner/ideals%20mobileb.png" />
          <img src="/assets/img/banner/ideals%20deskb.png" alt="" />
        </picture>
        <div className="wrap">
          <h1 className="ideals-page-title">{hi ? 'हमारे आदर्श' : 'Our Ideals'}</h1>
        </div>
      </section>


      <IdealsGrid lang={lang} />
    </div>
  );
}
