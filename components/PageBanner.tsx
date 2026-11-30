import Link from 'next/link';
import { path, type Lang } from '../lib/site';

interface PageBannerProps {
  lang: Lang;
  title: string;
  subtitle: string;
  crumbLabel: string;
  imageSrc: string;
  imageAlt: string;
  tag?: string;
}

export default function PageBanner({
  lang,
  title,
  subtitle,
  crumbLabel,
  imageSrc,
  imageAlt,
}: PageBannerProps) {
  const hi = lang === 'hi';

  return (
    <header className="pg-banner">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="pg-banner-bg"
        fetchPriority="high"
      />
      <div className="pg-banner-overlay" aria-hidden="true" />
      <div className="pg-banner-glow" aria-hidden="true" />

      <div className="wrap pg-banner-inner">
        <nav className="pg-banner-crumbs" aria-label={hi ? 'ब्रेडक्रम्ब' : 'Breadcrumb'}>
          <ol>
            <li>
              <Link href={path(lang, 'index')}>{hi ? 'मुख्य पृष्ठ' : 'Home'}</Link>
              <span aria-hidden="true">›</span>
            </li>
            <li>
              <span aria-current="page">{crumbLabel}</span>
            </li>
          </ol>
        </nav>

        <div className="pg-banner-copy">
          <h1>{title}</h1>
          <p className="pg-banner-sub">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}
