import Link from 'next/link';
import type { ReactNode } from 'react';
import { SITE_URL, path, type Lang } from '../lib/site';

interface PageBannerProps {
  lang: Lang;
  title: string;
  mobileTitle?: string;
  subtitle: string;
  crumbLabel: string;
  imageSrc: string;
  imageAlt: string;
  tag?: string;
  mobileImageSrc?: string;
  artworkOnly?: boolean;
  fitImageHeight?: boolean;
  showBreadcrumb?: boolean;
  bannerClassName?: string;
  children?: ReactNode;
}

export default function PageBanner({
  lang,
  title,
  mobileTitle,
  subtitle,
  crumbLabel,
  imageSrc,
  imageAlt,
  mobileImageSrc,
  artworkOnly = false,
  fitImageHeight = false,
  showBreadcrumb = true,
  bannerClassName = '',
  children,
}: PageBannerProps) {
  const hi = lang === 'hi';
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: hi ? 'मुख्य पृष्ठ' : 'Home',
        item: `${SITE_URL}${path(lang, 'index')}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: crumbLabel,
      },
    ],
  };

  return (
    <header className={`pg-banner${artworkOnly ? ' pg-banner-art-only' : ''}${fitImageHeight ? ' pg-banner-fit-image' : ''}${bannerClassName ? ` ${bannerClassName}` : ''}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <picture className={artworkOnly ? 'pg-banner-picture' : undefined}>
        {mobileImageSrc ? <source media="(max-width: 767px)" srcSet={mobileImageSrc} /> : null}
        <img src={imageSrc} alt={imageAlt} className="pg-banner-bg" fetchPriority="high" />
      </picture>
      {!artworkOnly ? <div className="pg-banner-overlay" aria-hidden="true" /> : null}
      {!artworkOnly ? <div className="pg-banner-glow" aria-hidden="true" /> : null}

      <div className="wrap pg-banner-inner">
        {showBreadcrumb && <nav className="pg-banner-crumbs" aria-label={hi ? 'ब्रेडक्रम्ब' : 'Breadcrumb'}>
          <ol>
            <li>
              <Link href={path(lang, 'index')}>{hi ? 'मुख्य पृष्ठ' : 'Home'}</Link>
              <span aria-hidden="true">›</span>
            </li>
            <li>
              <span aria-current="page">{crumbLabel}</span>
            </li>
          </ol>
        </nav>}

        <div className={artworkOnly ? (bannerClassName === 'media-page-banner' ? 'pg-banner-art-copy' : 'sr-only') : 'pg-banner-copy'}>
          <h1>
            <span className={mobileTitle ? 'pg-banner-title-desktop' : undefined}>{title}</span>
            {mobileTitle ? <span className="pg-banner-title-mobile">{mobileTitle}</span> : null}
          </h1>
          <p className="pg-banner-sub">{subtitle}</p>
          {children}
        </div>
      </div>
    </header>
  );
}
