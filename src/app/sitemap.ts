import type { MetadataRoute } from 'next';
import { CAFE_INFO } from '@/data/cafe';
import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';

const PATHS = ['', '/menu', '/story', '/gallery', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date('2026-12-01T00:00:00.000Z');

  for (const locale of routing.locales) {
    for (const path of PATHS) {
      entries.push({
        url: `${CAFE_INFO.siteUrl}/${locale}${path}/`,
        lastModified,
        changeFrequency: path === '/menu' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}
