import type { BlogPost } from '../../lib/blog-types';
import type { Lang } from '../../lib/site';
import BlogCard from './BlogCard';

export default function RelatedBlogs({ posts, lang }: { posts: BlogPost[]; lang: Lang }) {
  if (!posts || posts.length === 0) return null;
  const hi = lang === 'hi';
  return (
    <section className="blog-related-sec" aria-labelledby="related-blogs-heading">
      <div className="wrap">
        <h2 id="related-blogs-heading" className="blog-section-heading">
          {hi ? 'अन्य संबंधित लेख' : 'Related Articles'}
        </h2>
        <div className="blog-grid">
          {posts.slice(0, 3).map((p, idx) => (
            <BlogCard key={p.id} post={p} lang={lang} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
