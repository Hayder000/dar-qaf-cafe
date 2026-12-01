import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FeaturedMenuStrip } from '@/components/home/featured-menu-strip';
import { HeroSection } from '@/components/home/hero-section';
import { StoryVignette } from '@/components/home/story-vignette';
import { isValidLocale } from '@/i18n/routing';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = isValidLocale(locale) ? locale : 'ar';
  const t = await getTranslations({ locale: resolved, namespace: 'home' });

  return buildLocalizedMetadata({
    locale: resolved,
    path: '/',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <FeaturedMenuStrip />
      <StoryVignette />
    </>
  );
}
