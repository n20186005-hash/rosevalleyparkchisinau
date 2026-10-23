import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import {
  ALL_TOPICS,
  getTopicByPath,
  isTopicLocale,
} from '@/lib/topics/topics';
import TopicPage from '@/components/TopicPage';

const TOPIC_LOCALES = ['ro', 'en'] as const;

export function generateStaticParams() {
  const params: Array<{ locale: string; topic: string }> = [];
  for (const locale of TOPIC_LOCALES) {
    for (const topic of ALL_TOPICS) {
      params.push({ locale, topic: topic.path[locale] });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  if (!isTopicLocale(locale)) return {};
  const found = getTopicByPath(locale, topic);
  if (!found) return {};

  const loc = locale as 'ro' | 'en';
  const selfUrl = `${SITE.baseUrl}/${loc}/${found.path[loc]}`;
  const ogLocale = loc === 'ro' ? 'ro_RO' : 'en_US';

  const languages: Record<string, string> = {};
  for (const l of TOPIC_LOCALES) {
    languages[l === 'ro' ? 'ro-RO' : 'en-US'] = `${SITE.baseUrl}/${l}/${found.path[l]}`;
  }
  languages['x-default'] = `${SITE.baseUrl}/ro/${found.path.ro}`;

  return {
    metadataBase: new URL(SITE.baseUrl),
    title: found.metaTitle[loc],
    description: found.metaDescription[loc],
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: found.metaTitle[loc],
      description: found.metaDescription[loc],
      url: selfUrl,
      siteName: SITE.fullName,
      locale: ogLocale,
      type: 'article',
      images: [topicImageUrl(found.image)],
    },
    twitter: {
      card: 'summary_large_image',
      title: found.metaTitle[loc],
      description: found.metaDescription[loc],
      images: [topicImageUrl(found.image)],
    },
    robots: { index: true, follow: true },
  };
}

function topicImageUrl(image: string) {
  return image.startsWith('http') ? image : `${SITE.baseUrl}${image}`;
}

export default async function TopicRoute({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}) {
  const { locale, topic } = await params;
  if (!isTopicLocale(locale)) notFound();
  setRequestLocale(locale);

  const found = getTopicByPath(locale, topic);
  if (!found) notFound();

  return <TopicPage topic={found} locale={locale} />;
}
