export const SITE = {
  domain: 'www.rosevalleyparkchisinau.com' as const,
  baseUrl: 'https://www.rosevalleyparkchisinau.com' as const,
  fullName: 'Rose Valley Park' as const,
  shortName: 'Rose Valley Park' as const,
  officialRoName: 'Parcul „Valea Trandafirilor"' as const,
  city: 'Chișinău' as const,
  municipality: 'Chișinău Municipality' as const,
  country: 'Republic of Moldova' as const,
  countryCode: 'MD' as const,
  postalCode: 'MD-2000' as const,
  district: 'Botanica District' as const,
  latitude: 47.0026594,
  longitude: 28.8532174,
  plusCode: '2V33+37 Chișinău, Republic of Moldova' as const,
  googleRating: '4.7' as const,
  reviewCount: 19454,
  reviewCountDisplay: '19,454' as const,
  lastUpdated: 'October 2026' as const,
  mapsShareUrl: 'https://maps.app.goo.gl/ESqwpkmxEvqJTDvm7' as const,
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4839.542544880134!2d28.853217400000002!3d47.0026594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97ea77f837753%3A0xebc00490c8a8f83!2z546r55Gw6LC35YWs5Zut!5e1!3m2!1szh-CN!2s!4v1787902109075!5m2!1szh-CN!2s' as const,
  fountainProjectUrl:
    'https://proiecte.chisinau.md/en/pv-1022-havuzul-din-parcul-valea-trandafirilor' as const,
  fountainProjectUrlRo:
    'https://proiecte.chisinau.md/pv-1022-havuzul-din-parcul-valea-trandafirilor' as const,
  visitChisinauUrl:
    'https://visit.chisinau.md/obiective_turistice/valea-trandafirilor/' as const,
  govtTourismUrl: 'https://turism.gov.md/' as const,
  cityHallUrl: 'https://www.chisinau.md/' as const,
  nearbyLandmark1: 'Valea Trandafirilor Lake' as const,
  nearbyLandmark2: 'Great National Assembly Square (Piața Marii Adunări Naționale)' as const,
  heroImage: '/gallery/rose-valley-park-1.jpg' as const,
  ogImage: '/gallery/rose-valley-park-2.jpg' as const,
  areaHectares: 145,
  lakeAreaHectares: 9,
  establishedYear: 1968,
  ferrisWheelHeightMeters: 20,
} as const;

export const PATHNAMES = {
  fountain: '/fountain',
  photos: '/photos',
  amusement: '/amusement',
} as const;

export function withSiteName(suffix?: string) {
  const base = `${SITE.officialRoName} (${SITE.fullName}) — ${SITE.city}`;
  return suffix ? `${base} | ${suffix}` : base;
}

export function formatReviewCount(locale: string, count: number) {
  if (locale === 'ro') {
    return `${count.toLocaleString('ro-RO')} recenzii`;
  }
  if (locale === 'zh') {
    return `${count.toLocaleString('zh-CN')} 条评价`;
  }
  return `${count.toLocaleString('en-US')} reviews`;
}
