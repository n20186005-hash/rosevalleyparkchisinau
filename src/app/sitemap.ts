import { MetadataRoute } from 'next';
import { getPathname, routing } from '@/i18n/routing';
import { SITE } from '@/lib/site';

const ROUTES = [
  '/',
  '/fountain',
  '/photos',
  '/amusement',
  '/privacy-policy',
  '/terms-of-service',
  '/cookie-settings',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const route of ROUTES) {
      const localized = getPathname({ locale, href: route });
      entries.push({
        url: `${SITE.baseUrl}${localized}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '/' ? 1 : 0.7,
      });
    }
  }

  return entries;
}
