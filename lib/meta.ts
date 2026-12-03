import type { Metadata } from 'next';
import { SITE_URL, TITLE, DESC, NAME, idx, path, type Lang, type PageKey } from './site';

const PAGE_KEYWORDS: Record<Lang, readonly string[]> = {
  hi: [
    'अमरेंद्र सिंह पिंटू',
    "अमरेन्द्र सिंह 'पिन्टू'",
    'अमेठी भाजपा',
    'अमेठी विधानसभा 186',
    'जनसेवा अमेठी',
    'भारतीय जनता पार्टी अमेठी',
    'Amarendra Singh Pintu',
    'BJP Amethi',
  ],
  en: [
    'Amarendra Singh Pintu',
    'Amrendra Singh Pintu',
    'Amethi BJP',
    'Amethi Assembly 186',
    'Public Service Amethi',
    'Bharatiya Janata Party Amethi',
    'Ramgarh Amethi',
  ],
};

export function pageMeta(lang: Lang, p: PageKey): Metadata {
  const i = idx(lang);
  const title = `${TITLE[p][i]} | ${NAME(lang)}`;
  const description = DESC[p][i];
  const url = SITE_URL + path(lang, p === 'index' ? 'index' : p);
  const hiUrl = SITE_URL + path('hi', p);
  const enUrl = SITE_URL + path('en', p);
  const ogImage = `${SITE_URL}/assets/img/g/g01.jpg`;

  return {
    title,
    description,
    keywords: [...PAGE_KEYWORDS[lang]],
    alternates: {
      canonical: url,
      languages: { hi: hiUrl, en: enUrl, 'x-default': hiUrl },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      siteName: NAME(lang),
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 1065,
          alt: NAME(lang),
        },
      ],
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: [lang === 'hi' ? 'en_IN' : 'hi_IN'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
