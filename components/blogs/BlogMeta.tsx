export function formatBlogDate(iso: string | null | undefined, lang: 'hi' | 'en' = 'hi'): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogMeta({
  date,
  location,
  author,
  lang = 'hi',
  showIcons = true,
}: {
  date: string | null | undefined;
  location?: string;
  author?: string;
  lang?: 'hi' | 'en';
  showIcons?: boolean;
}) {
  const formatted = formatBlogDate(date, lang);
  return (
    <div className="blog-meta-line">
      {location ? (
        <span className="blog-meta-item">
          {showIcons ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          ) : null}
          <span>{location}</span>
        </span>
      ) : null}

      {formatted ? (
        <span className="blog-meta-item">
          <time dateTime={date || undefined}>{formatted}</time>
        </span>
      ) : null}

      {author ? (
        <span className="blog-meta-item blog-meta-author">{author}</span>
      ) : null}
    </div>
  );
}
