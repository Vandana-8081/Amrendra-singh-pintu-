import type { MetadataRoute } from 'next';
import { SITE_URL, PAGES, path, LANGS } from '../lib/site';
import { getAllPublishedSlugs } from '../lib/blog-store';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = LANGS.flatMap((l) =>
    PAGES.map((p) => ({ url: SITE_URL + path(l, p), lastModified: new Date() })),
  );

  const slugs = await getAllPublishedSlugs();
  const blogEntries: MetadataRoute.Sitemap = slugs.flatMap((slug) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}${l === 'en' ? '/en' : ''}/blogs/${slug}`,
      lastModified: new Date(),
    })),
  );

  return [...staticEntries, ...blogEntries];
}
