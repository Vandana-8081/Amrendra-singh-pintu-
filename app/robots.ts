import type { MetadataRoute } from 'next';
import { META_SITE_URL } from '../lib/meta';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${META_SITE_URL}/sitemap.xml`,
    host: META_SITE_URL,
  };
}
