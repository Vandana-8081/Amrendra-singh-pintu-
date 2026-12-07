import type { MetadataRoute } from 'next';
import { SITE_URL, PAGES, UPDATES, path, LANGS } from '../lib/site';
import { getAllPublishedSlugs } from '../lib/blog-store';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = LANGS.flatMap((l) =>
    PAGES.map((p) => ({
      url: SITE_URL + path(l, p),
      lastModified: now,
      changeFrequency: p === 'index' || p === 'updates' || p === 'blogs' ? 'weekly' : 'monthly',
      priority: p === 'index' ? 1.0 : 0.8,
      alternates: {
        languages: {
          hi: SITE_URL + path('hi', p),
          en: SITE_URL + path('en', p),
        },
      },
    })),
  );

  const extraStaticSlugs = ['meetings', 'videos'];
  const extraEntries: MetadataRoute.Sitemap = extraStaticSlugs.flatMap((slug) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}${l === 'en' ? '/en' : ''}/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      alternates: {
        languages: {
          hi: `${SITE_URL}/${slug}`,
          en: `${SITE_URL}/en/${slug}`,
        },
      },
    })),
  );

  const updateEntries: MetadataRoute.Sitemap = UPDATES.flatMap((u) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}${l === 'en' ? '/en' : ''}/updates/${u.slug}`,
      lastModified: new Date(u.dateISO || now),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          hi: `${SITE_URL}/updates/${u.slug}`,
          en: `${SITE_URL}/en/updates/${u.slug}`,
        },
      },
    })),
  );

  const slugs = await getAllPublishedSlugs();
  const blogEntries: MetadataRoute.Sitemap = slugs.flatMap((slug) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}${l === 'en' ? '/en' : ''}/blogs/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
      alternates: {
        languages: {
          hi: `${SITE_URL}/blogs/${slug}`,
          en: `${SITE_URL}/en/blogs/${slug}`,
        },
      },
    })),
  );

  return [...staticEntries, ...extraEntries, ...updateEntries, ...blogEntries];
}
