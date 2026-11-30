'use client';
import { useState } from 'react';

export default function ShareButtons({ url, title, lang = 'hi' }: { url: string; title: string; lang?: 'hi' | 'en' }) {
  const [copied, setCopied] = useState(false);
  const hi = lang === 'hi';
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="blog-share-bar">
      <span className="blog-share-label">{hi ? 'साझा करें:' : 'Share:'}</span>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="blog-share-btn"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="blog-share-btn"
      >
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="blog-share-btn"
      >
        X
      </a>
      <button type="button" className="blog-share-btn" onClick={() => void copyLink()}>
        {copied ? (hi ? 'लिंक कॉपी हुआ ✓' : 'Copied ✓') : hi ? 'लिंक कॉपी करें' : 'Copy Link'}
      </button>
    </div>
  );
}
