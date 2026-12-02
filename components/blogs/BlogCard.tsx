import Link from 'next/link';
import type { BlogPost } from '../../lib/blog-types';
import type { Lang } from '../../lib/site';
import { path } from '../../lib/site';
import { localizePost } from '../../lib/blog-i18n';
import { formatBlogDate } from './BlogMeta';

export default function BlogCard({ post, lang, index = 0 }: { post: BlogPost; lang: Lang; index?: number }) {
  const hi = lang === 'hi';
  const href = `${path(lang, 'blogs')}/${post.slug}`;
  const loc = localizePost(post, lang);
  const delayCls = index % 2 === 1 ? ' zen-d1' : '';
  const rawDate = post.publishedAt || post.scheduledAt || post.createdAt;
  const formattedDate = formatBlogDate(rawDate, lang);

  return (
    <Link href={href} className={`home-upd-card zen-reveal${delayCls}`}>
      <div className="home-upd-media">
        {post.featuredImage ? (
          <img src={post.featuredImage} alt={loc.title} loading="lazy" />
        ) : (
          <div className="blog-img-placeholder" aria-hidden="true">
            <span>{loc.category}</span>
          </div>
        )}
        {loc.category ? <span className="home-upd-badge">{loc.category}</span> : null}
      </div>
      <div className="home-upd-body">
        <h3>{loc.title}</h3>
        <p className="home-upd-summary">{loc.excerpt}</p>
        <span className="home-upd-more">
          {hi ? 'आगे पढ़ें' : 'Read more'} →
        </span>
      </div>
      <div className="home-upd-foot">
        {formattedDate ? <time dateTime={rawDate || undefined}>{formattedDate}</time> : null}
      </div>
    </Link>
  );
}
