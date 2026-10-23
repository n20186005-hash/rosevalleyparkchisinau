import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { SITE, formatReviewCount } from '@/lib/site';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const LOCALE_META: Record<
  string,
  {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    htmlLang: string;
    ogLocale: string;
    alternateName: string;
  }
> = {
  ro: {
    title: 'Parcul Valea Trandafirilor, Chișinău: hartă, atracții și restaurante',
    description:
      'Parcul Valea Trandafirilor din Chișinău: hartă și intrări, havuzul muzical, lacul, roata panoramică, program 24h și restaurantele din jur. Ghid practic actualizat octombrie 2026.',
    ogTitle: 'Parcul Valea Trandafirilor Chișinău',
    ogDescription:
      'Ghid complet pentru Parcul „Valea Trandafirilor” din Chișinău: hartă, atracții, ce de făcut și restaurantele din apropiere.',
    htmlLang: 'ro',
    ogLocale: 'ro_RO',
    alternateName: 'Parcul „Valea Trandafirilor"',
  },
  en: {
    title: 'Rose Valley Park, Chișinău: Map, Things to Do & Nearby Food',
    description:
      'Rose Valley Park (Parcul Valea Trandafirilor) in Chișinău: map and entrances, musical fountain, lake, Ferris wheel, 24-hour access and where to eat nearby. Practical visitor guide updated October 2026.',
    ogTitle: 'Rose Valley Park Chișinău',
    ogDescription:
      'Visitor guide to Rose Valley Park in Chișinău: map, things to do, musical fountain, lake and nearby restaurants.',
    htmlLang: 'en',
    ogLocale: 'en_US',
    alternateName: 'Rose Valley Park',
  },
  zh: {
    title: '玫瑰谷公园 基希讷乌 – 照片、音乐喷泉与旅游指南',
    description:
      '探索摩尔多瓦基希讷乌玫瑰谷公园：湖泊、音乐喷泉、游乐园、摩天轮、免费开放、24小时、地图与照片。2026年10月更新。',
    ogTitle: '玫瑰谷公园 基希讷乌',
    ogDescription:
      '基希讷乌玫瑰谷公园（Parcul Valea Trandafirilor）旅游指南：音乐喷泉、湖泊、照片、位置与实用信息。',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    alternateName: '玫瑰谷公园',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = LOCALE_META[locale] || LOCALE_META.en;
  const selfUrl = `${SITE.baseUrl}/${locale}`;

  return {
    metadataBase: new URL(SITE.baseUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: selfUrl,
      languages: {
        'ro-RO': `${SITE.baseUrl}/ro`,
        'en-US': `${SITE.baseUrl}/en`,
        'zh-CN': `${SITE.baseUrl}/zh`,
        'x-default': `${SITE.baseUrl}/ro`,
      },
    },
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      url: selfUrl,
      siteName: SITE.fullName,
      locale: meta.ogLocale,
      type: 'website',
      images: [
        {
          url: `${SITE.baseUrl}${SITE.ogImage}`,
          width: 1200,
          height: 800,
          alt: meta.alternateName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [`${SITE.baseUrl}${SITE.ogImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const meta = LOCALE_META[locale] || LOCALE_META.en;
  const reviewCount = formatReviewCount(locale, SITE.reviewCount);

  const alternateNames = [
    SITE.shortName,
    `${SITE.city} ${SITE.fullName}`,
    SITE.officialRoName,
    meta.alternateName,
  ];

  const touristAttractionLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${SITE.baseUrl}/#attraction`,
    name: SITE.fullName,
    alternateName: alternateNames,
    description: meta.description,
    url: `${SITE.baseUrl}/${locale}`,
    image: [`${SITE.baseUrl}${SITE.heroImage}`],
    isAccessibleForFree: true,
    publicAccess: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Strada Valea Trandafirilor',
      addressLocality: SITE.city,
      addressRegion: SITE.city,
      postalCode: SITE.postalCode,
      addressCountry: SITE.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.latitude,
      longitude: SITE.longitude,
    },
    hasMap: SITE.mapsShareUrl,
    containedInPlace: {
      '@type': 'City',
      name: SITE.city,
      address: {
        '@type': 'PostalAddress',
        addressCountry: SITE.countryCode,
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE.googleRating,
      reviewCount: SITE.reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [
      SITE.mapsShareUrl,
      SITE.govtTourismUrl,
      SITE.visitChisinauUrl,
    ],
  };

  const faqItems = messages?.faq?.items || [];
  const faqPageLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item: { q: string; a: string }) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const webSiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE.baseUrl,
    name: meta.ogTitle,
    inLanguage: meta.htmlLang,
    publisher: {
      '@type': 'Organization',
      name: SITE.fullName,
      url: SITE.baseUrl,
    },
  };

  return (
    <html lang={meta.htmlLang} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteLd) }}
        />

        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" />
        <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
