import type { Metadata } from 'next';
import { SITE_URL, TITLE, DESC, NAME, idx, path, type Lang, type PageKey } from './site';

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const META_SITE_URL = vercelProductionHost
  ? `https://${vercelProductionHost.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
  : SITE_URL;

const PAGE_KEYWORDS: Record<PageKey, Record<Lang, readonly string[]>> = {
  index: {
    hi: ['अमरेन्द्र सिंह पिन्टू', 'अमेठी भाजपा नेता', 'अमेठी विधानसभा 186', 'जनसेवा अमेठी', 'Amrendra Singh Pintu Amethi', 'Amethi BJP Leader'],
    en: ['Amrendra Singh Pintu Amethi', 'Amrendra Singh Pintu', 'Amethi BJP Leader', 'BJP Leader Amethi Uttar Pradesh', 'Amrendra Singh Official Website', 'Amethi Social Worker'],
  },
  about: {
    hi: ['अमरेंद्र सिंह पिन्टू परिचय', 'अमरेंद्र सिंह पिन्टू जीवन परिचय', 'अमरेंद्र सिंह पिन्टू का राजनीतिक सफर', 'अमरेंद्र सिंह पिन्टू की शिक्षा', 'अमेठी जिला पंचायत सदस्य', 'अमेठी ब्लॉक प्रमुख'],
    en: ['Amrendra Singh Pintu Biography', 'Amrendra Singh Pintu Profile', 'Amrendra Singh Pintu Age', 'Amrendra Singh Pintu Education', 'Amrendra Singh Pintu Political Journey', 'Former Block Pramukh Amethi'],
  },
  vision: {
    hi: ['अमेठी ग्रामीण विकास', 'गांव का विकास अमेठी', 'अमेठी जनकल्याणकारी योजनाएं', 'बूथ स्तर पर जनजागरूकता'],
    en: ['Rural Development Amethi', 'Village Development Amethi', 'Amethi Political Development', 'Government Welfare Schemes Amethi'],
  },
  seva: {
    hi: ['गरीब परिवार सहायता अमेठी', 'अमेठी राशन वितरण', 'ग्रामीण स्वास्थ्य शिविर', 'गरीबों को कंबल वितरण', 'गरीब कन्याओं के विवाह में सहायता', 'मातृशक्ति सम्मान'],
    en: ['Amrendra Singh Pintu Social Work', 'Public Service in Amethi', 'Free Ration Distribution Amethi', 'Free Health Camp Amethi', 'Blanket Distribution Amethi', 'Marriage Assistance for Poor Families'],
  },
  ideals: {
    hi: ['अमरेन्द्र सिंह पिन्टू आदर्श', 'राष्ट्रवाद एवं अंत्योदय', 'अमेठी भाजपा संगठन'],
    en: ['Amrendra Singh Pintu Ideals', 'BJP Organization Amethi', 'Antyodaya Public Service'],
  },
  gallery: {
    hi: ['अमरेन्द्र सिंह पिन्टू फोटो', 'अमेठी जनसभा', 'अमेठी जनसेवा कार्यक्रम'],
    en: ['Amrendra Singh Pintu Photos', 'Amethi Public Meeting', 'Amethi Public Service Activities'],
  },
  updates: {
    hi: ['अमेठी राजनीतिक गतिविधियाँ', 'भाजपा सदस्यता अभियान अमेठी', 'अमरेंद्र सिंह जनसंपर्क', 'अमेठी मतदाता जागरूकता', 'आंगनवाड़ी कार्यकर्ता', 'आशा कार्यकर्ता'],
    en: ['Amrendra Singh Pintu BJP', 'Amethi Political Activities', 'BJP Membership Campaign Amethi', 'Amethi Jan Sampark', 'Voter Awareness Amethi', 'Women Empowerment Amethi'],
  },
  blogs: {
    hi: ['अमेठी सामाजिक विकास', 'प्रधानमंत्री आवास योजना सहायता', 'आयुष्मान कार्ड जागरूकता', 'विधवा पेंशन सहायता', 'वृद्धावस्था पेंशन योजना', 'मतदाता जागरूकता अभियान'],
    en: ['Amethi Social Development', 'PM Awas Yojana Amethi', 'Ayushman Card Awareness Amethi', 'Widow Pension Assistance', 'Old Age Pension Scheme', 'Youth Voter Awareness'],
  },
  news: {
    hi: ['अमरेन्द्र सिंह पिन्टू समाचार', 'अमेठी मीडिया कवरेज', 'अमरेंद्र सिंह जनसंपर्क'],
    en: ['Amrendra Singh Pintu News', 'Amethi Media Coverage', 'Amrendra Singh Pintu Public Interaction'],
  },
  greetings: {
    hi: ['अमरेन्द्र सिंह पिन्टू शुभकामना ई-कार्ड', 'अमेठी भाजपा समर्थक कार्ड'],
    en: ['Amrendra Singh Pintu Greeting Card', 'Amethi Supporter e-Card'],
  },
  contact: {
    hi: ['अमरेन्द्र सिंह पिन्टू संपर्क', 'जनसमस्याओं का समाधान', 'अमेठी कार्यालय पता'],
    en: ['Amrendra Singh Pintu Contact', 'Public Grievance Assistance Amethi', 'Amethi BJP Office Contact'],
  },
};

export function pageMeta(lang: Lang, p: PageKey): Metadata {
  const i = idx(lang);
  const title = `${TITLE[p][i]} | ${NAME(lang)}`;
  const description = DESC[p][i];
  const url = META_SITE_URL + path(lang, p === 'index' ? 'index' : p);
  const hiUrl = META_SITE_URL + path('hi', p);
  const enUrl = META_SITE_URL + path('en', p);
  return customPageMeta({
    lang,
    title,
    description,
    url,
    hiUrl,
    enUrl,
    keywords: PAGE_KEYWORDS[p][lang],
  });
}

export function customPageMeta({
  lang,
  title,
  description,
  url,
  hiUrl,
  enUrl,
  keywords,
  ogImage = `${META_SITE_URL}/assets/img/portrait-formal.jpg`,
}: {
  lang: Lang;
  title: string;
  description: string;
  url: string;
  hiUrl: string;
  enUrl: string;
  keywords: readonly string[];
  ogImage?: string;
}): Metadata {
  return {
    title,
    description,
    keywords: [...keywords],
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
          width: 1000,
          height: 1196,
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
