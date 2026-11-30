import Link from 'next/link';
import type { BlogPost } from '../../lib/blog-types';
import type { Lang } from '../../lib/site';
import { path } from '../../lib/site';
import { localizePost } from '../../lib/blog-i18n';
import BlogMeta from './BlogMeta';

export default function BlogCard({ post, lang }: { post: BlogPost; lang: Lang }) {
  const hi = lang === 'hi';
  const href = `${path(lang, 'blogs')}/${post.slug}`;
  const loc = localizePost(post, lang);
  return (
    <article className="blog-card">
      <Link href={href} className="blog-card-img">
        {post.featuredImage ? (
          <img src={post.featuredImage} alt={loc.title} loading="lazy" />
        ) : (
          <div className="blog-img-placeholder" aria-hidden="true">
            <span>{loc.category}</span>
          </div>
        )}
      </Link>
      <div className="blog-card-body">
        <h3 className="blog-card-title">
          <Link href={href}>{loc.title}</Link>
        </h3>
        <p className="blog-card-excerpt">{loc.excerpt}</p>
        <div className="blog-card-foot">
          <BlogMeta date={post.publishedAt || post.scheduledAt || post.createdAt} location={loc.location} lang={lang} />
          <Link href={href} className="blog-card-more">
            <span>{hi ? 'पढ़ें' : 'Read'}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
