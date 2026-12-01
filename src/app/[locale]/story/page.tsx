import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { isValidLocale } from '@/i18n/routing';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { ORIGIN_LOTS, STORY_CHAPTERS } from '@/data/story';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = isValidLocale(locale) ? locale : 'ar';
  const t = await getTranslations({ locale: resolved, namespace: 'story' });

  return buildLocalizedMetadata({
    locale: resolved,
    path: '/story',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = isValidLocale(locale) ? locale : 'ar';
  setRequestLocale(resolved);
  const t = await getTranslations('story');

  return (
    <div className="bg-canvas">
      <header className="border-border-stone bg-surface border-b py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-ink text-4xl sm:text-5xl">
              {t('pageTitle')}
            </h1>
            <p className="text-muted text-base sm:text-lg">
              {t('pageSubtitle')}
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 sm:py-20">
        {STORY_CHAPTERS.map((chapter, index) => {
          const reversed = index % 2 === 1;
          return (
            <Reveal key={chapter.id}>
              <article className="border-border-stone grid items-center gap-8 border-b pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12">
                <div
                  className={
                    reversed
                      ? 'space-y-4 lg:order-2 lg:col-span-5'
                      : 'space-y-4 lg:col-span-5'
                  }
                >
                  <p className="text-brass text-xs font-semibold">
                    <bdi dir="ltr">{chapter.marker}</bdi>
                  </p>
                  <h2 className="font-display text-ink text-3xl">
                    {chapter.title[resolved]}
                  </h2>
                  <p className="text-muted max-w-prose text-base leading-relaxed">
                    {chapter.body[resolved]}
                  </p>
                </div>

                <div
                  className={
                    reversed ? 'lg:order-1 lg:col-span-7' : 'lg:col-span-7'
                  }
                >
                  <div className="border-border-stone bg-elevated overflow-hidden rounded-[4px] border p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={chapter.image}
                      alt={chapter.imageAlt[resolved]}
                      width={1200}
                      height={896}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="aspect-[4/3] w-full rounded-[2px] object-cover"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <section className="border-border-stone bg-surface border-t py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl space-y-2 pb-8">
            <h2 className="font-display text-ink text-3xl sm:text-4xl">
              {t('originsTitle')}
            </h2>
            <p className="text-muted text-sm sm:text-base">
              {t('originsSubtitle')}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {ORIGIN_LOTS.map((lot) => (
              <div
                key={lot.id}
                className="border-border-stone bg-elevated flex flex-col justify-between gap-5 rounded-[4px] border p-6"
              >
                <div className="space-y-2">
                  <div className="border-border-stone flex items-baseline justify-between gap-2 border-b pb-3">
                    <h3 className="font-display text-ink text-2xl">
                      {lot.country[resolved]}
                    </h3>
                    <span className="text-olive text-xs font-medium">
                      <bdi dir="ltr">{lot.altitude}</bdi>
                    </span>
                  </div>
                  <dl className="space-y-2 pt-2 text-sm">
                    <div>
                      <dt className="text-muted text-xs">
                        {t('originCols.region')}
                      </dt>
                      <dd className="text-ink font-medium">
                        {lot.region[resolved]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted text-xs">
                        {t('originCols.process')}
                      </dt>
                      <dd className="text-ink">{lot.process[resolved]}</dd>
                    </div>
                    <div>
                      <dt className="text-muted text-xs">
                        {t('originCols.notes')}
                      </dt>
                      <dd className="text-olive">{lot.notes[resolved]}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>

          <div className="border-border-stone bg-elevated mt-12 flex flex-col items-start justify-between gap-4 rounded-[4px] border p-6 sm:flex-row sm:items-center">
            <p className="font-display text-ink text-xl">{t('visitPrompt')}</p>
            <Link
              href="/menu"
              className={buttonVariants({ variant: 'primary' })}
            >
              {t('visitCta')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
