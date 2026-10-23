export type TopicLocale = 'ro' | 'en';
export type TopicGroup = 'access' | 'food' | 'play' | 'around' | 'plans';

export interface TopicSection {
  heading: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  title: string;
  subtitle: string;
  lead: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  updated: string;
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  path: Record<TopicLocale, string>;
  metaTitle: Record<TopicLocale, string>;
  metaDescription: Record<TopicLocale, string>;
  image: string;
  content: Record<TopicLocale, TopicContent>;
}
