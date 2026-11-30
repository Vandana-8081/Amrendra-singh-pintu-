import { sanitizeRichHtml } from '../../lib/blog-utils';

export default function BlogContent({ html, quote }: { html: string; quote?: string }) {
  const safeHtml = sanitizeRichHtml(html);
  return (
    <div className="blog-article-content">
      <div className="blog-prose" dangerouslySetInnerHTML={{ __html: safeHtml }} />
      {quote ? (
        <blockquote className="blog-special-quote">
          <p>“{quote}”</p>
        </blockquote>
      ) : null}
    </div>
  );
}
