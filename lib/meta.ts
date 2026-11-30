import type { Metadata } from 'next';
import { SITE_URL, TITLE, DESC, NAME, idx, path, type Lang, type PageKey } from './site';

export function pageMeta(lang: Lang, p: PageKey): Metadata {
  const i = idx(lang);
  const title = `${TITLE[p][i]} | ${NAME(lang)}`;
  const description = DESC[p][i];
  const url = SITE_URL + path(lang, p === 'index' ? 'index' : p);
  const hiUrl = SITE_URL + path('hi', p);
  const enUrl = SITE_URL + path('en', p);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { hi: hiUrl, en: enUrl, 'x-default': hiUrl } },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      images: [`${SITE_URL}/assets/img/g/g01.jpg`],
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
    },
    twitter: { card: 'summary_large_image' },
  };
}
