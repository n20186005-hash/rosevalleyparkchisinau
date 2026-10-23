import { notFound } from 'next/navigation';
import { SITE } from '@/lib/site';
import {
  GROUP_LABELS,
  TOPIC_GROUPS,
  getTopicsByGroup,
  isTopicLocale,
} from '@/lib/topics/topics';
import type { Topic } from '@/lib/topics/types';

export default async function TopicPage({
  topic,
  locale,
}: {
  topic: Topic;
  locale: string;
}) {
  if (!isTopicLocale(locale)) notFound();
  const loc = locale as 'ro' | 'en';

  const t = topic.content[loc];
  const homeLabel = loc === 'ro' ? 'Acasă' : 'Home';

  const selfPath = `/${loc}/${topic.path[loc]}`;
  const selfUrl = `${SITE.baseUrl}${selfPath}`;

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${SITE.baseUrl}/${loc}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.title,
        item: selfUrl,
      },
    ],
  };

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t.title,
    description: t.lead,
    url: selfUrl,
    inLanguage: loc === 'ro' ? 'ro-RO' : 'en-US',
    about: { '@type': 'TouristAttraction', '@id': `${SITE.baseUrl}/#attraction` },
    breadcrumb: breadcrumbLd,
  };

  return (
    <article className="section-padding">
      <div className="max-w-5xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-sm"
          style={{ color: 'var(--text-secondary)' }}
        >
          <a href={`/${loc}`} className="hover:underline">
            {homeLabel}
          </a>
          <span className="mx-2">/</span>
          <span style={{ color: 'var(--text-primary)' }}>{t.title}</span>
        </nav>

        <header className="mb-8">
          <h1
            className="font-display text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.title}
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            {t.subtitle}
          </p>
        </header>

        <div className="rounded-2xl overflow-hidden mb-8">
          <img
            src={topic.image}
            alt={`${t.title} — Rose Valley Park (Parcul Valea Trandafirilor), Chișinău, Republic of Moldova`}
            className="w-full h-[320px] sm:h-[420px] object-cover"
            loading="eager"
            decoding="async"
          />
        </div>

        <p
          className="text-lg leading-relaxed mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.lead}
        </p>

        {t.sections.map((section, i) => (
          <section key={i} className="mb-8">
            <h2
              className="font-display text-xl sm:text-2xl font-semibold mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {section.heading}
            </h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {section.body}
            </p>
          </section>
        ))}

        {t.faq.length > 0 && (
          <section className="mt-12">
            <h2
              className="font-display text-2xl font-semibold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              FAQ
            </h2>
            <div className="space-y-4">
              {t.faq.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5 border"
                  style={{
                    borderColor: 'var(--border-color)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <h3
                    className="font-semibold mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.q}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-14">
          <h2
            className="font-display text-2xl font-semibold mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {loc === 'ro' ? 'Mai multe ghiduri' : 'More guides'}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {TOPIC_GROUPS.map((group) => {
              const topics = getTopicsByGroup(group);
              return (
                <div key={group}>
                  <h3
                    className="text-sm font-semibold uppercase tracking-wide mb-3"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {GROUP_LABELS[loc][group]}
                  </h3>
                  <ul className="space-y-2">
                    {topics.map((item) => {
                      const isCurrent = item.slug === topic.slug;
                      const href = `/${loc}/${item.path[loc]}`;
                      return (
                        <li key={item.slug}>
                          {isCurrent ? (
                            <span
                              style={{ color: 'var(--text-primary)' }}
                              className="font-medium"
                            >
                              {item.content[loc].title}
                            </span>
                          ) : (
                            <a
                              href={href}
                              className="hover:underline"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {item.content[loc].title}
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
        />
      </div>
    </article>
  );
}
