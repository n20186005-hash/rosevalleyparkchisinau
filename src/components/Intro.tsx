'use client';

import { useTranslations, useMessages } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function Intro() {
  const t = useTranslations('intro');
  const tBread = useTranslations('breadcrumbs');
  const tOff = useTranslations('officialManagement');
  const messages = useMessages() as any;
  const items: string[] = messages?.intro?.visitGuide?.items || [];
  const alsoKnownAsItems: string[] = messages?.intro?.alsoKnownAs?.items || [];
  const breadcrumbItems: string[] = messages?.breadcrumbs?.items || [];
  const landmarks: Array<{ name: string; desc: string }> = messages?.intro?.nearbyCluster?.landmarks || [];
  const quickLinks: Array<{ label: string; href: string }> = messages?.intro?.quickLinks || [];

  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <nav
          aria-label={tBread('label')}
          className="mb-8 rounded-xl px-5 py-3 border border-dashed"
          style={{ borderColor: 'var(--border-color)', background: 'var(--bg-tertiary)' }}
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
            <span className="font-medium mr-1" style={{ color: 'var(--text-secondary)' }}>{tBread('label')}:</span>
            {breadcrumbItems.map((item, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                {idx < breadcrumbItems.length - 1 && (
                  <span aria-hidden="true" style={{ color: 'var(--accent)' }}>→</span>
                )}
              </span>
            ))}
          </div>
        </nav>

        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <div
          className="rounded-xl p-6 sm:p-8 mb-10 border-l-4"
          style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
        >
          <p
            className="text-lg leading-relaxed whitespace-pre-wrap"
            style={{ color: 'var(--text-secondary)' }}
            dangerouslySetInnerHTML={{ __html: t('equivalenceStatement') }}
          />
        </div>

        <p
          className="text-lg leading-relaxed mb-12"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('description')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)', border: '1px dashed var(--border-color)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('visitGuide.title')}
            </h3>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)', border: '1px dashed var(--border-color)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('alsoKnownAs.title')}
            </h3>
            <ul className="space-y-3">
              {alsoKnownAsItems.map((keyword, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{keyword}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-12">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('nearbyCluster.title')}
          </h2>
          <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

          <div
            className="rounded-xl p-6 sm:p-8 mb-8"
            style={{ background: 'var(--bg-tertiary)', borderLeft: '4px solid var(--accent)' }}
          >
            <p
              className="text-lg leading-relaxed whitespace-pre-wrap"
              style={{ color: 'var(--text-secondary)' }}
              dangerouslySetInnerHTML={{ __html: t('nearbyCluster.leadIn') }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {landmarks.map((lm, idx) => (
              <div
                key={idx}
                className="rounded-xl p-5 transition-shadow hover:shadow-md"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: 'var(--accent)', color: 'white' }}>
                    {idx + 1}
                  </div>
                  <h4 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {lm.name}
                  </h4>
                </div>
                <p className="ml-11 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {lm.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl border" style={{ borderColor: 'var(--accent)', background: 'var(--bg-tertiary)' }}>
          <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {tOff('title')}
          </h2>
          <div className="text-base leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
            {tOff('text')}
          </div>
        </div>

        {quickLinks.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href as any}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
