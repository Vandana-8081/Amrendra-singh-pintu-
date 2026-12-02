import Link from 'next/link';
import type { BlogPost } from '../../lib/blog-types';
import type { Lang } from '../../lib/site';
import { path } from '../../lib/site';
import { localizePost } from '../../lib/blog-i18n';
import BlogMeta from './BlogMeta';

export default function FeaturedBlog({ post, lang }: { post: BlogPost; lang: Lang }) {
  const hi = lang === 'hi';
  const href = `${path(lang, 'blogs')}/${post.slug}`;
  const loc = localizePost(post, lang);
  return (
    <article className="blog-featured zen-reveal">
      <Link href={href} className="blog-featured-media">
        {post.featuredImage ? (
          <img src={post.featuredImage} alt={loc.title} loading="eager" />
        ) : (
          <div className="blog-img-placeholder" aria-hidden="true">
            <span>{loc.category}</span>
          </div>
        )}
      </Link>
      <div className="blog-featured-body">
        <h2 className="blog-featured-title">
          <Link href={href}>{loc.title}</Link>
        </h2>
        <p className="blog-featured-excerpt">{loc.excerpt}</p>
        <BlogMeta date={post.publishedAt || post.scheduledAt || post.createdAt} location={loc.location} lang={lang} />
        <Link href={href} className="blog-read-cta">
          <span>{hi ? 'पूरा लेख पढ़ें' : 'Read full article'}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
