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
    title: 'Parcul Valea Trandafirilor din Chișinău – intrări și lacuri',
    description: 'Cum ajungi la havuzul de pe bd. Decebal sau la intrarea din str. Melestiu, cum alegi stația în Tranzy și unde faci o pauză lângă lacul nr. 1.',
    ogTitle: 'Parcul Valea Trandafirilor din Chișinău – intrări și lacuri',
    ogDescription: 'Cum ajungi la havuzul de pe bd. Decebal sau la intrarea din str. Melestiu, cum alegi stația în Tranzy și unde faci o pauză lângă lacul nr. 1.',
    htmlLang: 'ro',
    ogLocale: 'ro_RO',
    alternateName: 'Parcul „Valea Trandafirilor"',
  },
  en: {
    title: 'Rose Valley Park, Chișinău – Entrances and Lake Walk',
    description: 'Find the Decebal fountain and Melestiu entrance at Parcul Valea Trandafirilor, check transit stops in Tranzy and plan a lakeside walk with a break at Lake 1.',
    ogTitle: 'Rose Valley Park, Chișinău – Entrances and Lake Walk',
    ogDescription: 'Find the Decebal fountain and Melestiu entrance at Parcul Valea Trandafirilor, check transit stops in Tranzy and plan a lakeside walk with a break at Lake 1.',
    htmlLang: 'en',
    ogLocale: 'en_US',
    alternateName: 'Rose Valley Park',
  },
  zh: {
    title: '基希讷乌玫瑰谷公园｜入口、公交与湖边步行路线',
    description: '去玫瑰谷公园（Parcul Valea Trandafirilor）看喷泉，从 Decebal 大道入园。了解 Melestiu 街入口、Tranzy 查站方法和一号湖小桥旁的休息点。',
    ogTitle: '基希讷乌玫瑰谷公园｜入口、公交与湖边步行路线',
    ogDescription: '去玫瑰谷公园（Parcul Valea Trandafirilor）看喷泉，从 Decebal 大道入园。了解 Melestiu 街入口、Tranzy 查站方法和一号湖小桥旁的休息点。',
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
