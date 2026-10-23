'use client';

import { useTranslations, useLocale, useMessages } from 'next-intl';
import { Link } from '@/i18n/routing';
import { GALLERY_PHOTOS } from '@/lib/gallery';

type Kind = 'fountain' | 'photos' | 'amusement';

const HERO_IMAGES: Record<Kind, string> = {
  fountain: '/gallery/rose-valley-park-7.jpg',
  amusement: '/gallery/rose-valley-park-8.jpg',
  photos: '/gallery/rose-valley-park-2.jpg',
};

const HERO_ALTS: Record<string, Record<Kind, string>> = {
  en: {
    fountain: 'Musical fountain at Rose Valley Park in Chișinău, Moldova',
    amusement: 'Ferris wheel at Rose Valley Park amusement area in Chișinău',
    photos: 'Aerial sunset view of Rose Valley Park in Chișinău',
  },
  ro: {
    fountain: 'Havuzul muzical din Parcul Valea Trandafirilor, Chișinău',
    amusement: 'Roata panoramică din parcul de distracții, Chișinău',
    photos: 'Vedere aeriană la apus a Parcului Valea Trandafirilor',
  },
  zh: {
    fountain: '基希讷乌玫瑰谷公园的音乐喷泉，摩尔多瓦',
    amusement: '基希讷乌玫瑰谷公园游乐园的摩天轮',
    photos: '玫瑰谷公园的航拍日落景色',
  },
};

const SECTION_KEYS: Record<Kind, Array<[string, string]>> = {
  fountain: [
    ['locationTitle', 'locationText'],
    ['showTitle', 'showText'],
    ['visitTitle', 'visitText'],
    ['entranceTitle', 'entranceText'],
    ['dinnerTitle', 'dinnerText'],
  ],
  amusement: [
    ['ridesTitle', 'ridesText'],
    ['wheelTitle', 'wheelText'],
    ['tipsTitle', 'tipsText'],
    ['entranceTitle', 'entranceText'],
    ['dinnerTitle', 'dinnerText'],
  ],
  photos: [],
};

export default function Subpage({ kind }: { kind: Kind }) {
  const t = useTranslations(kind);
  const locale = useLocale();
  const messages = useMessages() as any;
  const heroAlt = (HERO_ALTS[locale] || HERO_ALTS.en)[kind];
  const galleryCaptions: string[] = messages?.gallery?.captions || [];
  const faqItems: Array<{ q: string; a: string }> = messages?.[kind]?.faq || [];
  const faqTitle: string = messages?.[kind]?.faqTitle || 'FAQ';

  const otherLinks: Array<{ kind: Kind; label: string }> = (
    (messages?.subpageNav?.[kind] as Array<{ href: string; label: string }>) || []
  ).map((l) => ({ kind: l.href.replace('/', '') as Kind, label: l.label }));

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <article className="section-padding">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Link href="/" className="hover:underline">
            {messages?.breadcrumbs?.home || 'Home'}
          </Link>
          <span className="mx-2">/</span>
          <span style={{ color: 'var(--text-primary)' }}>{t('title')}</span>
        </nav>

        <header className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            {t('title')}
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            {t('subtitle')}
          </p>
        </header>

        <div className="rounded-2xl overflow-hidden mb-8">
          <img
            src={HERO_IMAGES[kind]}
            alt={heroAlt}
            className="w-full h-[320px] sm:h-[420px] object-cover"
            loading="eager"
            decoding="async"
          />
        </div>

        <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t('lead')}
        </p>

        {t.has('verifiedNote') && (
          <p
            className="text-sm mb-10"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('verifiedNote')}
          </p>
        )}

        {kind === 'photos' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {GALLERY_PHOTOS.map((photo, i) => (
              <figure
                key={photo.src}
                className="rounded-xl overflow-hidden border"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <img
                  src={photo.src}
                  alt={`${galleryCaptions[i] || photo.fallbackCaption} — Rose Valley Park (Parcul Valea Trandafirilor), Chișinău, Republic of Moldova`}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="p-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {galleryCaptions[i] || photo.fallbackCaption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          SECTION_KEYS[kind].map(([titleKey, textKey]) => (
            <section key={titleKey} className="mb-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                {t(titleKey)}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t(textKey)}
              </p>
            </section>
          ))
        )}

        {faqItems.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {faqTitle}
            </h2>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5 border"
                  style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
                >
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {item.q}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
            />
          </section>
        )}

        {otherLinks.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-3">
            {otherLinks.map((link) => (
              <Link
                key={link.kind}
                href={`/${link.kind}` as any}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
