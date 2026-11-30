import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NAME, SITE_URL, path, type Lang } from '../../../../lib/site';
import { getPublicBlogBySlug } from '../../../../lib/blog-store';
import { localizePost } from '../../../../lib/blog-i18n';
import BlogMeta from '../../../../components/blogs/BlogMeta';
import BlogContent from '../../../../components/blogs/BlogContent';
import BlogVideo from '../../../../components/blogs/BlogVideo';
import RelatedBlogs from '../../../../components/blogs/RelatedBlogs';
import SectionWave from '../../../../components/SectionWave';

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
  const canonical = post.canonicalUrl || `${SITE_URL}${path(lang, 'blogs')}/${post.slug}`;
  const ogImg = post.ogImage || post.featuredImage || '/assets/img/g/g01.jpg';
  const fullOg = ogImg.startsWith('http') ? ogImg : `${SITE_URL}${ogImg}`;

  return {
    title,
    description,
    keywords: post.focusKeyword ? [post.focusKeyword, ...loc.tags] : loc.tags,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      images: [fullOg],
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
  const shareUrl = `${SITE_URL}${path(lang, 'blogs')}/${post.slug}`;
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: loc.title,
    description: loc.seoDescription || loc.excerpt,
    image: post.featuredImage ? `${SITE_URL}${post.featuredImage}` : undefined,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: loc.author || NAME(lang),
    },
    mainEntityOfPage: shareUrl,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }} />

      <article className="blog-detail-page">
        <header className="blog-detail-hero">
          <div className="wrap blog-detail-head">
            <nav className="about-crumbs" aria-label={hi ? 'ब्रेडक्रम्ब' : 'Breadcrumb'}>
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

            <span className="blog-cat-badge" style={{ marginTop: 14, marginBottom: 12 }}>
              {loc.category}
            </span>
            <h1 className="blog-detail-title">{loc.title}</h1>
            <BlogMeta
              date={post.publishedAt || post.scheduledAt || post.createdAt}
              location={loc.location}
              author={loc.author}
              lang={lang}
            />
          </div>
        </header>

        <SectionWave fromBg="#fff7ec" toBg="#ffffff" />

        <div className="wrap blog-detail-wrap">
          {post.featuredImage ? (
            <figure className="blog-detail-cover">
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
