import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['zh', 'en', 'ro'],
  defaultLocale: 'ro',
  localePrefix: {
    mode: 'always',
  },
  pathnames: {
    '/': '/',
    '/privacy-policy': {
      en: '/privacy-policy',
      ro: '/privacy-policy',
      zh: '/privacy-policy',
    },
    '/terms-of-service': {
      en: '/terms-of-service',
      ro: '/terms-of-service',
      zh: '/terms-of-service',
    },
    '/cookie-settings': {
      en: '/cookie-settings',
      ro: '/cookie-settings',
      zh: '/cookie-settings',
    },
    '/fountain': {
      en: '/rose-valley-fountain-chisinau',
      ro: '/havuz-valea-trandafirilor',
      zh: '/rose-valley-fountain-chisinau',
    },
    '/photos': {
      en: '/rose-valley-park-photos',
      ro: '/poze-parcul-valea-trandafirilor',
      zh: '/rose-valley-park-photos',
    },
    '/amusement': {
      en: '/rose-valley-amusement-park',
      ro: '/parcul-de-distractii-valea-trandafirilor',
      zh: '/rose-valley-amusement-park',
    },
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
