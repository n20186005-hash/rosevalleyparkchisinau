import type { Topic, TopicGroup, TopicLocale } from './types';
import { accessTopics } from './access';
import { foodTopics } from './food';
import { playTopics } from './play';
import { aroundTopics } from './around';
import { plansTopics } from './plans';

const RAW_TOPICS: Topic[] = [
  ...accessTopics,
  ...foodTopics,
  ...playTopics,
  ...aroundTopics,
  ...plansTopics,
];

// The topic data referenced /images/* but the assets live under /gallery/*.
// Normalize once here so the rest of the app can trust the resolved path.
// Keep the unpublished guides out of routes, navigation and sitemap.
const publishedSlugs = new Set<string>();
export const ALL_TOPICS: Topic[] = RAW_TOPICS.filter(t => publishedSlugs.has(t.slug)).map((t) => ({
  ...t,
  image: t.image.startsWith('/images/')
    ? t.image.replace('/images/', '/gallery/')
    : t.image,
}));

export const TOPIC_LOCALES: TopicLocale[] = ['ro', 'en'];

export const TOPIC_GROUPS: TopicGroup[] = [
  'access',
  'food',
  'play',
  'around',
  'plans',
];

export const GROUP_LABELS: Record<TopicLocale, Record<TopicGroup, string>> = {
  ro: {
    access: 'Cum ajungi',
    food: 'Mâncare',
    play: 'Ce de făcut',
    around: 'Împrejurimi',
    plans: 'Planificare',
  },
  en: {
    access: 'Getting here',
    food: 'Food & drink',
    play: 'Things to do',
    around: 'Around the park',
    plans: 'Planning',
  },
};

export function isTopicLocale(value: string): value is TopicLocale {
  return value === 'ro' || value === 'en';
}

export function getTopicByPath(
  locale: string,
  path: string
): Topic | undefined {
  if (!isTopicLocale(locale)) return undefined;
  return ALL_TOPICS.find((t) => t.path[locale] === path);
}

export function getTopicsByGroup(group: TopicGroup): Topic[] {
  return ALL_TOPICS.filter((t) => t.group === group);
}

export function getTopicSlugs(): string[] {
  return ALL_TOPICS.map((t) => t.slug);
}
