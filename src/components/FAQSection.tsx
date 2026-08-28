'use client';

import { useTranslations, useMessages } from 'next-intl';
import { useState } from 'react';

type FaqItem = { q: string; a: string };

export default function FAQSection() {
  const t = useTranslations('faq');
  const messages = useMessages() as any;
  const items: FaqItem[] = messages?.faq?.items || [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section id="faq" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl overflow-hidden transition-shadow hover:shadow-sm"
                style={{
                  background: 'var(--bg-tertiary)',
                  border: `1px ${isOpen ? 'solid' : 'dashed'} var(--border-color)`,
                  borderLeft: `4px solid ${isOpen ? 'var(--accent)' : 'transparent'}`,
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-start gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span
                    className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors"
                    style={{
                      background: isOpen ? 'var(--accent)' : 'transparent',
                      color: isOpen ? 'white' : 'var(--text-muted)',
                      border: `1px solid ${isOpen ? 'var(--accent)' : 'var(--border-color)'}`,
                    }}
                  >
                    Q
                  </span>
                  <span
                    className="flex-1 font-semibold text-base sm:text-lg leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="flex-shrink-0 mt-1.5 transition-transform duration-300"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      color: 'var(--text-muted)',
                    }}
                    aria-hidden="true"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <div className="flex items-start gap-4 ml-0">
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: 'transparent',
                          color: 'var(--accent)',
                          border: '1px solid var(--accent)',
                        }}
                      >
                        A
                      </span>
                      <p
                        className="flex-1 text-base leading-relaxed whitespace-pre-wrap"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
