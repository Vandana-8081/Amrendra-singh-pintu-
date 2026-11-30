import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './../globals.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Behaviors from '../../components/Behaviors';
import Assistant from '../../components/Assistant';
import { LANGS, SITE_URL, EMAIL, PHONE_TEL, FB, X, IG, type Lang } from '../../lib/site';

export const dynamicParams = false;
export function generateStaticParams(): Array<{ lang: Lang }> {
  return LANGS.map((lang) => ({ lang }));
}
export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: '#f26b1d' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: "अमरेंद्र सिंह 'पिन्टू'",
  alternateName: ['Amarendra Singh Pintu', 'Amrendra Singh Pintu', 'अमरेंद्र सिंह पिंटू', 'Pintu Singh Amethi'],
  jobTitle: 'Politician',
  affiliation: { '@type': 'Organization', name: 'भारतीय जनता पार्टी (Bharatiya Janata Party)' },
  homeLocation: { '@type': 'Place', name: 'Amethi, Uttar Pradesh, India' },
  url: SITE_URL,
  image: `${SITE_URL}/assets/img/portrait-formal.jpg`,
  email: `mailto:${EMAIL}`,
  telephone: PHONE_TEL,
  sameAs: [FB, X, IG],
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
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;600;700&family=Mukta:wght@400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">{lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to content'}</a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Assistant lang={lang} />
        <Behaviors />
      </body>
    </html>
  );
}
