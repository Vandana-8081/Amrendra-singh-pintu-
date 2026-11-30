'use client';
import { useState } from 'react';
import { SITE_URL } from '../../lib/site';

export default function BlogSEO({
  title,
  slug,
  excerpt,
  featuredImage,
  seoTitle,
  seoDescription,
  focusKeyword,
  ogImage,
  canonicalUrl,
  onChange,
}: {
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  ogImage: string;
  canonicalUrl: string;
  onChange: (patch: Partial<{
    seoTitle: string;
    seoDescription: string;
    focusKeyword: string;
    ogImage: string;
    canonicalUrl: string;
  }>) => void;
}) {
  const [open, setOpen] = useState(false);

  const previewTitle = seoTitle.trim() || (title ? `${title} | अमरेंद्र सिंह पिंटू जी` : 'लेख शीर्षक | अमरेंद्र सिंह पिंटू जी');
  const previewDesc = seoDescription.trim() || excerpt.trim() || 'यहाँ आपके लेख का विवरण Google खोज परिणाम में दिखाई देगा।';
  const previewUrl = canonicalUrl.trim() || `${SITE_URL}/blogs/${slug || 'your-blog-slug'}`;

  function fillDefaults(): void {
    onChange({
      seoTitle: title ? `${title} | अमरेंद्र सिंह पिंटू जी` : '',
      seoDescription: excerpt.slice(0, 160),
      ogImage: ogImage || featuredImage,
      canonicalUrl: slug ? `${SITE_URL}/blogs/${slug}` : '',
    });
  }

  return (
    <div className="adm-seo-box">
      <button type="button" className="adm-seo-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>SEO एवं Google प्रीव्यू सेटिंग्स</span>
        <span>{open ? '▲ बंद करें' : '▼ खोलें'}</span>
      </button>

      {open ? (
        <div className="adm-seo-body">
          <div className="adm-google-preview">
            <small>{previewUrl}</small>
            <strong>{previewTitle}</strong>
            <p>{previewDesc}</p>
          </div>

          <div className="adm-seo-actions-row">
            <button type="button" className="adm-btn-secondary" onClick={fillDefaults}>
              शीर्षक से ऑटो-फ़िल करें
            </button>
          </div>

          <div className="adm-grid-2">
            <label className="adm-field">
              <span>Meta Title</span>
              <input
                type="text"
                value={seoTitle}
                maxLength={120}
                onChange={(e) => onChange({ seoTitle: e.target.value })}
                placeholder={previewTitle}
              />
            </label>
            <label className="adm-field">
              <span>Focus Keyword</span>
              <input
                type="text"
                value={focusKeyword}
                maxLength={80}
                onChange={(e) => onChange({ focusKeyword: e.target.value })}
                placeholder="जैसे: अमेठी जनसेवा"
              />
            </label>
          </div>

          <label className="adm-field">
            <span>Meta Description</span>
            <textarea
              rows={2}
              value={seoDescription}
              maxLength={220}
              onChange={(e) => onChange({ seoDescription: e.target.value })}
              placeholder={previewDesc}
            />
          </label>

          <div className="adm-grid-2">
            <label className="adm-field">
              <span>OG Image URL</span>
              <input
                type="text"
                value={ogImage}
                onChange={(e) => onChange({ ogImage: e.target.value })}
                placeholder={featuredImage || '/assets/img/g/g01.jpg'}
              />
            </label>
            <label className="adm-field">
              <span>Canonical URL</span>
              <input
                type="text"
                value={canonicalUrl}
                onChange={(e) => onChange({ canonicalUrl: e.target.value })}
                placeholder={`${SITE_URL}/blogs/${slug || 'slug'}`}
              />
            </label>
          </div>
        </div>
      ) : null}
    </div>
  );
}
