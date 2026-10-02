import { setRequestLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, getPathname } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import Subpage from '@/components/Subpage';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'photos' });
  const selfPath = getPathname({ locale, href: '/photos' });
  const selfUrl = `${SITE.baseUrl}${selfPath}`;

  return {
    metadataBase: new URL(SITE.baseUrl),
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: selfUrl,
      languages: {
        'ro-RO': `${SITE.baseUrl}${getPathname({ locale: 'ro', href: '/photos' })}`,
        'en-US': `${SITE.baseUrl}${getPathname({ locale: 'en', href: '/photos' })}`,
        'zh-CN': `${SITE.baseUrl}${getPathname({ locale: 'zh', href: '/photos' })}`,
        'x-default': `${SITE.baseUrl}${getPathname({ locale: 'ro', href: '/photos' })}`,
      },
    },
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      url: selfUrl,
      siteName: SITE.fullName,
      locale: locale === 'ro' ? 'ro_RO' : locale === 'zh' ? 'zh_CN' : 'en_US',
      type: 'article',
      images: [`${SITE.baseUrl}/gallery/rose-valley-park-2.jpg`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function PhotosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) notFound();
  setRequestLocale(locale);
  return <Subpage kind="photos" />;
}
