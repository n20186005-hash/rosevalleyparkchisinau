import {
  GROUP_LABELS,
  TOPIC_GROUPS,
  getTopicsByGroup,
  isTopicLocale,
} from '@/lib/topics/topics';

export default function TopicLinks({ locale }: { locale: string }) {
  const loc = isTopicLocale(locale) ? (locale as 'ro' | 'en') : 'en';

  const heading = loc === 'ro' ? 'Ghiduri utile' : 'Useful guides';
  const subtitle =
    loc === 'ro'
      ? 'Pagini tematice despre cum ajungi, ce de făcut, mâncare și planificare în jurul parcului.'
      : 'Topic pages about getting here, things to do, food and planning around the park.';

  return (
    <section className="section-padding" id="guides">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {heading}
          </h2>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {subtitle}
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TOPIC_GROUPS.map((group) => {
            const topics = getTopicsByGroup(group);
            return (
              <div
                key={group}
                className="rounded-2xl p-5 border"
                style={{
                  borderColor: 'var(--border-color)',
                  background: 'var(--bg-secondary)',
                }}
              >
                <h3
                  className="text-sm font-semibold uppercase tracking-wide mb-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {GROUP_LABELS[loc][group]}
                </h3>
                <ul className="space-y-2">
                  {topics.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={`/${loc}/${item.path[loc]}`}
                        className="hover:underline text-sm"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.content[loc].title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
