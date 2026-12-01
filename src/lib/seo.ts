import type { Metadata } from 'next';
import { CAFE_INFO } from '@/data/cafe';
import type { AppLocale } from '@/i18n/routing';

export function buildLocalizedMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: AppLocale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const normalizedPath = path === '/' ? '' : path;
  const arUrl = `${CAFE_INFO.siteUrl}/ar${normalizedPath}/`;
  const enUrl = `${CAFE_INFO.siteUrl}/en${normalizedPath}/`;
  const canonical = locale === 'ar' ? arUrl : enUrl;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: arUrl,
        en: enUrl,
        'x-default': arUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: locale === 'ar' ? 'ar_JO' : 'en_JO',
      type: 'website',
    },
  };
}
