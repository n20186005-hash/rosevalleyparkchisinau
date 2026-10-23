import { MetadataRoute } from 'next';
import { getPathname, routing } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import { ALL_TOPICS, isTopicLocale } from '@/lib/topics/topics';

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

  // Topic pages are published in Romanian and English only.
  for (const topic of ALL_TOPICS) {
    for (const locale of ['ro', 'en'] as const) {
      if (!isTopicLocale(locale)) continue;
      entries.push({
        url: `${SITE.baseUrl}/${locale}/${topic.path[locale]}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
