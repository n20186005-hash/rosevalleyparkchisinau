import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const SEO_CONFIG = {
  domain: 'rosevalleyparkchisinau.com',
  fullName: 'Rose Valley Park',
  shortName: 'Rose Valley Park',
  officialRoName: 'Parcul „Valea Trandafirilor”',
  city: 'Chișinău',
  stateProvince: 'Chișinău',
  country: 'Moldova',
  countryCode: 'MD',
  postalCode: 'MD-2000',
  latitude: 47.0026594,
  longitude: 28.8532174,
  mapsShareUrl: 'https://maps.app.goo.gl/ESqwpkmxEvqJTDvm7',
  mapsEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4839.542544880134!2d28.853217400000002!3d47.0026594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97ea77f837753%3A0xebc00490c8a8f83!2z546r55Gw6LC35YWs5Zut!5e1!3m2!1szh-CN!2s!4v1787902109075!5m2!1szh-CN!2s',
  nearbyLandmark1: 'Valea Trandafirilor Lake',
  nearbyLandmark2: 'Great National Assembly Square (Piața Marii Adunări Naționale)',
  govtTourismUrl: 'https://turism.gov.md/',
  heroImage: '/gallery/rose-valley-park%20(1).jpg',
};

const LOCALE_STRINGS: Record<string, {
  titleSuffix: string;
  descSuffix: string;
  ogTitleSuffix: string;
  ogDescSuffix: string;
  heroAlt: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  alternateNameZh?: string;
  alternateNameRo?: string;
}> = {
  ro: {
    titleSuffix: 'Parcul „Valea Trandafirilor” (Chișinău) - Ghid de vizitare & Locație',
    descSuffix: 'Descoperiți Parcul „Valea Trandafirilor” (Rose Valley Park), atracția iconică din Chișinău, Republica Moldova. Consultați harta locației, programul de vizitare, atracții din apropiere precum Lacul Valea Trandafirilor și Piața Marii Adunări Naționale, precum și sfaturile de călătorie.',
    ogTitleSuffix: 'Parcul „Valea Trandafirilor” - Ghid turistic Chișinău',
    ogDescSuffix: 'Ghid oficial de vizitare pentru Parcul „Valea Trandafirilor” din Chișinău, Republica Moldova.',
    heroAlt: 'Parcul „Valea Trandafirilor” - Vedere principală din Chișinău, Republica Moldova',
    faq1Q: 'Unde se află Parcul „Valea Trandafirilor” (Rose Valley Park)?',
    faq1A: 'Parcul „Valea Trandafirilor” (Rose Valley Park) se află pe Strada Valea Trandafirilor, în Chișinău, Republica Moldova, în apropierea centrului orașului, pe malul râului Bâc.',
    faq2Q: 'Este gratuită intrarea în Parcul „Valea Trandafirilor”?',
    faq2A: 'Da, Parcul „Valea Trandafirilor” (Rose Valley Park) este un spațiu public și accesul este gratuit pe tot parcursul anului, 24 de ore din 24.',
    faq3Q: 'Care sunt cele mai importante atracții din apropierea Parcului „Valea Trandafirilor”?',
    faq3A: 'În apropierea Parcului „Valea Trandafirilor” (Rose Valley Park) se găsesc Lacul Valea Trandafirilor, Piața Marii Adunări Naționale, Primăria Chișinăului și numeroase alte atracții turistice din centrul capitalei.',
  },
  en: {
    titleSuffix: 'Rose Valley Park (Chișinău) - Visitor Guide & Location',
    descSuffix: 'Discover Rose Valley Park (Parcul „Valea Trandafirilor”), the iconic landmark in Chișinău, Republic of Moldova. View location map, opening details, nearby Valea Trandafirilor Lake and Great National Assembly Square, and travel tips.',
    ogTitleSuffix: 'Rose Valley Park - Chișinău Travel Guide',
    ogDescSuffix: 'Official visitor guide to Rose Valley Park (Parcul „Valea Trandafirilor”) in Chișinău, Republic of Moldova.',
    heroAlt: 'Rose Valley Park (Parcul „Valea Trandafirilor”) - Main view in Chișinău, Moldova',
    faq1Q: 'Where is Rose Valley Park (Parcul „Valea Trandafirilor”) located?',
    faq1A: 'Rose Valley Park (Parcul „Valea Trandafirilor”) is located at Strada Valea Trandafirilor in Chișinău, Republic of Moldova, near the city center along the Bâc River.',
    faq2Q: 'Is Rose Valley Park free to visit?',
    faq2A: 'Yes, Rose Valley Park (Parcul „Valea Trandafirilor”) is a public space and is free to visit year-round, open 24 hours a day.',
    faq3Q: 'What are the main attractions around Rose Valley Park?',
    faq3A: 'When visiting Rose Valley Park, visitors can easily explore surrounding landmarks including Valea Trandafirilor Lake, the Great National Assembly Square (Piața Marii Adunări Naționale), Chișinău City Hall, and numerous other attractions in the capital city center.',
  },
  zh: {
    titleSuffix: '玫瑰谷公园 (基希讷乌) - 旅游指南与位置地图',
    descSuffix: '探索摩尔多瓦共和国基希讷乌的标志性地标——玫瑰谷公园（Parcul „Valea Trandafirilor”）。查看位置地图、开放时间、周边玫瑰谷湖与大国民议会广场等景点，以及旅行贴士。',
    ogTitleSuffix: '玫瑰谷公园 - 基希讷乌旅游指南',
    ogDescSuffix: '摩尔多瓦共和国基希讷乌玫瑰谷公园（Parcul „Valea Trandafirilor”）官方旅游指南。',
    heroAlt: '玫瑰谷公园（Parcul „Valea Trandafirilor”） - 摩尔多瓦基希讷乌主景',
    faq1Q: '玫瑰谷公园（Rose Valley Park）位于哪里？',
    faq1A: '玫瑰谷公园（Parcul „Valea Trandafirilor”，Rose Valley Park）位于摩尔多瓦共和国基希讷乌市的 Strada Valea Trandafirilor，靠近市中心，沿贝克河（Bâc River）延伸。',
    faq2Q: '玫瑰谷公园是否免费开放？',
    faq2A: '是的，玫瑰谷公园（Parcul „Valea Trandafirilor”，Rose Valley Park）属于公共空间，全年免费开放，全天24小时可进入。',
    faq3Q: '玫瑰谷公园周边有哪些主要景点？',
    faq3A: '游览玫瑰谷公园（Rose Valley Park）时，游客可轻松前往周边的玫瑰谷湖（Valea Trandafirilor Lake）、大国民议会广场（Piața Marii Adunări Naționale / Great National Assembly Square）、基希讷乌市政厅以及首都中心区的众多其他景点。',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = `https://${SEO_CONFIG.domain}`;

  const zhUrl = `${baseUrl}/zh`;
  const enUrl = `${baseUrl}/en`;
  const roUrl = `${baseUrl}/ro`;
  const selfUrl = locale === 'zh' ? zhUrl : locale === 'en' ? enUrl : roUrl;

  const str = LOCALE_STRINGS[locale] || LOCALE_STRINGS.en;
  const heroImageFull = `${baseUrl}${SEO_CONFIG.heroImage}`;

  return {
    metadataBase: new URL(baseUrl),
    title: str.titleSuffix,
    description: str.descSuffix,
    alternates: {
      canonical: selfUrl,
      languages: {
        'zh-CN': zhUrl,
        'en-US': enUrl,
        'ro-RO': roUrl,
        'x-default': roUrl,
      },
    },
    openGraph: {
      title: str.ogTitleSuffix,
      description: str.ogDescSuffix,
      url: selfUrl,
      siteName: SEO_CONFIG.fullName,
      locale: locale === 'zh' ? 'zh_CN' : locale === 'en' ? 'en_US' : 'ro_RO',
      type: 'website',
      images: [
        {
          url: heroImageFull,
          width: 1200,
          height: 800,
          alt: str.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: str.ogTitleSuffix,
      description: str.ogDescSuffix,
      images: [heroImageFull],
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
  const str = LOCALE_STRINGS[locale] || LOCALE_STRINGS.en;
  const baseUrl = `https://${SEO_CONFIG.domain}`;
  const heroImageFull = `${baseUrl}${SEO_CONFIG.heroImage}`;

  const alternateNames: string[] = [
    SEO_CONFIG.shortName,
    `${SEO_CONFIG.city} ${SEO_CONFIG.fullName}`,
    SEO_CONFIG.officialRoName,
  ];
  if (locale === 'zh') alternateNames.push('玫瑰谷公园');

  const touristAttractionLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${baseUrl}/#attraction`,
    name: SEO_CONFIG.fullName,
    alternateName: alternateNames,
    description: str.ogDescSuffix,
    url: baseUrl,
    image: [heroImageFull],
    isAccessibleForFree: true,
    publicAccess: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Strada Valea Trandafirilor',
      addressLocality: SEO_CONFIG.city,
      addressRegion: SEO_CONFIG.stateProvince,
      postalCode: SEO_CONFIG.postalCode,
      addressCountry: SEO_CONFIG.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SEO_CONFIG.latitude,
      longitude: SEO_CONFIG.longitude,
    },
    hasMap: SEO_CONFIG.mapsShareUrl,
    containedInPlace: {
      '@type': 'City',
      name: SEO_CONFIG.city,
      address: {
        '@type': 'PostalAddress',
        addressCountry: SEO_CONFIG.countryCode,
      },
    },
    sameAs: [
      SEO_CONFIG.mapsShareUrl,
      SEO_CONFIG.govtTourismUrl,
    ],
  };

  const faqPageLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: str.faq1Q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: str.faq1A,
        },
      },
      {
        '@type': 'Question',
        name: str.faq2Q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: str.faq2A,
        },
      },
      {
        '@type': 'Question',
        name: str.faq3Q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: str.faq3A,
        },
      },
    ],
  };

  const htmlLang = locale === 'zh' ? 'zh-CN' : locale === 'ro' ? 'ro' : 'en';

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd) }}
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
