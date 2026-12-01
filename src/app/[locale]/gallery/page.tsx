import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { GalleryGrid } from '@/components/gallery/gallery-grid';
import { isValidLocale } from '@/i18n/routing';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = isValidLocale(locale) ? locale : 'ar';
  const t = await getTranslations({ locale: resolved, namespace: 'gallery' });

  return buildLocalizedMetadata({
    locale: resolved,
    path: '/gallery',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('gallery');

  return (
    <div className="bg-canvas">
      <header className="border-border-stone bg-surface border-b py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-ink text-4xl sm:text-5xl">
              {t('pageTitle')}
            </h1>
            <p className="text-muted text-base sm:text-lg">
              {t('pageSubtitle')}
            </p>
          </div>
        </div>
      </header>
      <GalleryGrid />
    </div>
  );
}
