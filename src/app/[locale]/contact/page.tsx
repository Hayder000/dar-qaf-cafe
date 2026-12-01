import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LocationCard } from '@/components/contact/location-card';
import { WhatsAppOrderBuilder } from '@/components/contact/whatsapp-order-builder';
import { isValidLocale } from '@/i18n/routing';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = isValidLocale(locale) ? locale : 'ar';
  const t = await getTranslations({ locale: resolved, namespace: 'contact' });

  return buildLocalizedMetadata({
    locale: resolved,
    path: '/contact',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  return (
    <div className="bg-canvas">
      <header className="border-border-stone bg-surface border-b py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-ink text-4xl sm:text-5xl">
              {t('pageTitle')}
            </h1>
            <p className="text-muted text-base sm:text-lg">
              {t('pageSubtitle')}
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <WhatsAppOrderBuilder />
        </div>
        <div className="lg:col-span-5">
          <LocationCard />
        </div>
      </section>
    </div>
  );
}
