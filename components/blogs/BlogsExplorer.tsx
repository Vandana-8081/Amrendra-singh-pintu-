'use client';
import { useEffect, useRef, useState } from 'react';
import type { BlogCategory, BlogPost } from '../../lib/blog-types';
import type { Lang } from '../../lib/site';
import BlogFilters from './BlogFilters';
import FeaturedBlog from './FeaturedBlog';
import BlogCard from './BlogCard';

export default function BlogsExplorer({
  initialItems,
  initialFeatured,
  initialHasMore,
  initialCategories,
  lang,
}: {
  initialItems: BlogPost[];
  initialFeatured: BlogPost | null;
  initialHasMore: boolean;
  initialCategories: Array<BlogCategory & { count?: number }>;
  lang: Lang;
}) {
  const hi = lang === 'hi';
  const [items, setItems] = useState<BlogPost[]>(initialItems);
  const [featured, setFeatured] = useState<BlogPost | null>(initialFeatured);
  const [hasMore, setHasMore] = useState<boolean>(initialHasMore);
  const [page, setPage] = useState<number>(1);
  const [category, setCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const rootRef = useRef<HTMLDivElement | null>(null);

  async function fetchBlogs(nextCat: string, nextQ: string, nextPage: number, append: boolean): Promise<void> {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams({
        category: nextCat,
        q: nextQ,
        page: String(nextPage),
        limit: '6',
      });
      const res = await fetch(`/api/blogs?${qs.toString()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('API error');
      const data = (await res.json()) as {
        items: BlogPost[];
        featured: BlogPost | null;
        hasMore: boolean;
      };
      setFeatured(data.featured);
      setItems((prev) => (append ? [...prev, ...data.items] : data.items));
      setHasMore(Boolean(data.hasMore));
      setPage(nextPage);
    } catch {
      setError(
        hi
          ? 'लेख लोड करने में समस्या हुई। कृपया कुछ देर बाद पुनः प्रयास करें।'
          : 'Could not load articles right now. Please try again.'
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    if (category === 'all' && !searchQuery.trim()) {
      setItems(initialItems);
      setFeatured(initialFeatured);
      setHasMore(initialHasMore);
      setPage(1);
      setError('');
      return;
    }
    const timer = setTimeout(() => {
      void fetchBlogs(category, searchQuery, 1, false);
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, searchQuery]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('.zen-reveal'));
    if (nodes.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    const rafId = requestAnimationFrame(() => {
      nodes.forEach((n) => io.observe(n));
    });
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [items, featured, loading]);

  const showEmpty = !loading && !error && !featured && items.length === 0;

  return (
    <div ref={rootRef} className="wrap blog-explorer">
      <BlogFilters
        categories={initialCategories}
        activeCategory={category}
        onCategoryChange={setCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        lang={lang}
      />

      {error ? (
        <div className="blog-state-box is-error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void fetchBlogs(category, searchQuery, 1, false)}>
            {hi ? 'पुनः प्रयास करें' : 'Try again'}
          </button>
        </div>
      ) : null}

      {loading ? (
        <div className="blog-grid" aria-busy="true" aria-label={hi ? 'लेख लोड हो रहे हैं' : 'Loading articles'}>
          {[1, 2, 3].map((n) => (
            <div key={n} className="blog-skeleton-card">
              <div className="blog-skeleton-img" />
              <div className="blog-skeleton-line" />
              <div className="blog-skeleton-line short" />
            </div>
          ))}
        </div>
      ) : null}

      {!loading && featured ? (
        <div className="blog-featured-wrap">
          <FeaturedBlog post={featured} lang={lang} />
        </div>
      ) : null}

      {!loading && items.length > 0 ? (
        <section className="blog-latest-sec" aria-labelledby="latest-blogs-heading">
          <div className="blog-latest-head">
            <h2 id="latest-blogs-heading" className="blog-section-heading">
              {hi ? 'नवीनतम लेख' : 'Latest Articles'}
            </h2>
            <p className="blog-section-sub">
              {hi ? 'जनसेवा, विकास और जनहित से जुड़े हालिया लेख' : 'Recent articles on public service, development and public welfare'}
            </p>
          </div>
          <div className="blog-grid">
            {items.map((post, idx) => (
              <BlogCard key={post.id} post={post} lang={lang} index={idx} />
            ))}
          </div>
        </section>
      ) : null}

      {showEmpty ? (
        <div className="blog-state-box">
          <p>
            {searchQuery.trim()
              ? hi
                ? 'आपकी खोज से मेल खाने वाला कोई लेख नहीं मिला।'
                : 'No articles matched your search.'
              : hi
                ? 'अभी कोई ब्लॉग उपलब्ध नहीं है।'
                : 'No blogs are available right now.'}
          </p>
          {(category !== 'all' || searchQuery.trim()) ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
            >
              {hi ? 'सभी लेख देखें' : 'Show all articles'}
            </button>
          ) : null}
        </div>
      ) : null}

      {!loading && hasMore ? (
        <div className="blog-load-more-wrap">
          <button
            type="button"
            className="blog-loadmore-btn"
            disabled={loadingMore}
            onClick={() => void fetchBlogs(category, searchQuery, page + 1, true)}
          >
            {loadingMore ? (hi ? 'लोड हो रहा है...' : 'Loading...') : hi ? 'और लेख देखें' : 'Load More Articles'}
          </button>
        </div>
      ) : null}

    </div>
  );
}
