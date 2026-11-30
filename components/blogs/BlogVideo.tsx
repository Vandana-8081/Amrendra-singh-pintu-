import { extractYouTubeId } from '../../lib/blog-utils';

export default function BlogVideo({ videoUrl, title, lang = 'hi' }: { videoUrl?: string; title: string; lang?: 'hi' | 'en' }) {
  const id = extractYouTubeId(videoUrl || '');
  if (!id) return null;
  const hi = lang === 'hi';

  return (
    <section className="blog-detail-video" aria-label={hi ? 'वीडियो' : 'Video'}>
      <h3>{hi ? 'संबंधित वीडियो' : 'Related Video'}</h3>
      <div className="blog-video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}
