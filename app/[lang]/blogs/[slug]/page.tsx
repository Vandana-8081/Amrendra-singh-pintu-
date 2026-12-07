import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NAME, path, type Lang } from '../../../../lib/site';
import { META_SITE_URL } from '../../../../lib/meta';
import { getPublicBlogBySlug } from '../../../../lib/blog-store';
import { localizePost } from '../../../../lib/blog-i18n';
import BlogContent from '../../../../components/blogs/BlogContent';
import BlogVideo from '../../../../components/blogs/BlogVideo';
import RelatedBlogs from '../../../../components/blogs/RelatedBlogs';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const data = await getPublicBlogBySlug(slug);
  if (!data) return {};

  const { post } = data;
  const loc = localizePost(post, lang);
  const title = loc.seoTitle || `${loc.title} | ${NAME(lang)}`;
  const description = loc.seoDescription || loc.excerpt;
  const canonical = post.canonicalUrl || `${META_SITE_URL}${path(lang, 'blogs')}/${post.slug}`;
  const fullOg = `${META_SITE_URL}/assets/img/portrait-formal.jpg`;

  const hiUrl = `${META_SITE_URL}${path('hi', 'blogs')}/${post.slug}`;
  const enUrl = `${META_SITE_URL}${path('en', 'blogs')}/${post.slug}`;

  return {
    title,
    description,
    keywords: post.focusKeyword ? [post.focusKeyword, ...loc.tags] : loc.tags,
    alternates: {
      canonical,
      languages: { hi: hiUrl, en: enUrl, 'x-default': hiUrl },
    },
    openGraph: {
      type: 'article',
      siteName: NAME(lang),
      title,
      description,
      url: canonical,
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      images: [{ url: fullOg, width: 1000, height: 1196, alt: NAME(lang) }],
      publishedTime: post.publishedAt || post.createdAt,
      authors: [loc.author],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullOg],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';

  const data = await getPublicBlogBySlug(slug);
  if (!data) notFound();

  const { post, related } = data;
  const loc = localizePost(post, lang);
  const shareUrl = `${META_SITE_URL}${path(lang, 'blogs')}/${post.slug}`;
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: loc.title,
        description: loc.seoDescription || loc.excerpt,
        image: post.featuredImage ? `${META_SITE_URL}${post.featuredImage}` : undefined,
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Person',
          name: loc.author || NAME(lang),
        },
        mainEntityOfPage: shareUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: hi ? 'होम' : 'Home', item: `${META_SITE_URL}${path(lang, 'index')}` },
          { '@type': 'ListItem', position: 2, name: hi ? 'विचार एवं ब्लॉग' : 'Blogs', item: `${META_SITE_URL}${path(lang, 'blogs')}` },
          { '@type': 'ListItem', position: 3, name: loc.title, item: shareUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }} />

      <article className="blog-detail-page zen-blog-page">
        <header className="blog-detail-hero zen-blog-hero">
          <div className="wrap zen-blog-head">
            <nav className="about-crumbs zen-blog-crumbs" aria-label={hi ? 'ब्रेडक्रम्ब' : 'Breadcrumb'}>
              <ol>
                <li>
                  <Link href={path(lang, 'index')}>{hi ? 'मुख्य पृष्ठ' : 'Home'}</Link>
                  <span aria-hidden="true">›</span>
                </li>
                <li>
                  <Link href={path(lang, 'blogs')}>{hi ? 'विचार एवं ब्लॉग' : 'Blogs'}</Link>
                  <span aria-hidden="true">›</span>
                </li>
                <li>
                  <span aria-current="page">{loc.category}</span>
                </li>
              </ol>
            </nav>

            <h1 className="blog-detail-title zen-blog-title">{loc.title}</h1>

            {loc.excerpt ? <p className="zen-blog-excerpt">{loc.excerpt}</p> : null}
          </div>
        </header>

        <div className="wrap blog-detail-wrap zen-blog-wrap">
          {post.featuredImage ? (
            <figure className="blog-detail-cover zen-blog-cover">
              <img src={post.featuredImage} alt={loc.title} />
            </figure>
          ) : null}

          <BlogContent html={loc.content} quote={loc.quote} />

          <BlogVideo videoUrl={post.videoUrl} title={loc.title} lang={lang} />

        </div>
      </article>

      <RelatedBlogs posts={related} lang={lang} />
    </>
  );
}
