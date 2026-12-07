import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './../globals.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Behaviors from '../../components/Behaviors';
import PageLoader from '../../components/PageLoader';
import AssistantWidget from '../../components/AssistantWidget';
import { LANGS, EMAIL, FB, X, IG, type Lang } from '../../lib/site';
import { META_SITE_URL } from '../../lib/meta';

export const dynamicParams = false;
export function generateStaticParams(): Array<{ lang: Lang }> {
  return LANGS.map((lang) => ({ lang }));
}
export const metadata: Metadata = {
  metadataBase: new URL(META_SITE_URL),
  authors: [{ name: "अमरेंद्र सिंह 'पिन्टू' (Amarendra Singh Pintu)", url: META_SITE_URL }],
  creator: "Amarendra Singh 'Pintu'",
  publisher: "Amarendra Singh 'Pintu'",
  robots: {
    index: true,
    follow: true,
  },
};
export const viewport: Viewport = { themeColor: '#f26b1d' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${META_SITE_URL}/#person`,
      name: "अमरेंद्र सिंह 'पिन्टू'",
      alternateName: ['Amarendra Singh Pintu', 'Amrendra Singh Pintu', 'अमरेंद्र सिंह पिंटू', 'Pintu Singh Amethi'],
      jobTitle: 'Politician & Social Worker',
      description: 'Member of Bharatiya Janata Party active in Amethi Assembly (186) through public service, social welfare and organisational outreach.',
      affiliation: { '@type': 'Organization', name: 'भारतीय जनता पार्टी (Bharatiya Janata Party)' },
      homeLocation: {
        '@type': 'Place',
        name: 'Ramgarh, Amethi, Uttar Pradesh, India',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Amethi',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
      },
      knowsAbout: ['Public Service', 'Rural Development', 'Organisational Outreach', 'Amethi Assembly 186'],
      url: META_SITE_URL,
      image: `${META_SITE_URL}/assets/img/portrait-formal.jpg`,
      email: `mailto:${EMAIL}`,
      sameAs: [FB, X, IG],
    },
    {
      '@type': 'WebSite',
      '@id': `${META_SITE_URL}/#website`,
      url: META_SITE_URL,
      name: "अमरेंद्र सिंह 'पिन्टू' | Amarendra Singh 'Pintu'",
      inLanguage: ['hi-IN', 'en-IN'],
      publisher: { '@id': `${META_SITE_URL}/#person` },
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bitter:wght@700;800&family=Cormorant+Garamond:wght@500;600;700&family=Karma:wght@400;500;600;700&family=Rozha+One&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <PageLoader lang={lang} />
        <a className="skip" href="#main">{lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to content'}</a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <AssistantWidget lang={lang} />
        <Behaviors />
      </body>
    </html>
  );
}
