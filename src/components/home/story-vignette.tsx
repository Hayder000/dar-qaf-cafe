import { MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { GALLERY_PHOTOS } from '@/data/gallery';
import { cn } from '@/lib/utils';

export function StoryVignette() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('home');
  const previewPhotos = GALLERY_PHOTOS.slice(1, 4);

  return (
    <>
      <section className="border-border-stone bg-canvas border-b py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="border-border-stone bg-elevated h-full overflow-hidden rounded-[4px] border p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/espresso-bar.jpg"
                alt={GALLERY_PHOTOS[1].alt[locale]}
                width={1200}
                height={896}
                loading="lazy"
                className="aspect-[4/3] h-full w-full rounded-[2px] object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="bg-ink text-canvas flex h-full flex-col justify-between rounded-[4px] p-8 sm:p-10">
              <div className="space-y-4">
                <h2 className="font-display text-canvas text-3xl sm:text-4xl">
                  {t('storyBandTitle')}
                </h2>
                <p className="text-canvas/80 text-base leading-relaxed">
                  {t('storyBandBody')}
                </p>
              </div>
              <div className="pt-8">
                <Link
                  href="/story"
                  className={cn(
                    buttonVariants({ variant: 'secondary', size: 'lg' }),
                    'border-canvas/25 bg-canvas text-ink hover:bg-surface'
                  )}
                >
                  {t('storyBandLink')}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-border-stone bg-surface border-b py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-ink text-3xl sm:text-4xl">
                {t('galleryBandTitle')}
              </h2>
              <p className="text-muted text-sm sm:text-base">
                {t('galleryBandSubtitle')}
              </p>
            </div>
            <Link
              href="/gallery"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              {t('galleryBandLink')}
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {previewPhotos.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.05}>
                <figure className="border-border-stone bg-elevated overflow-hidden rounded-[4px] border p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={1200}
                    height={896}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-[2px] object-cover"
                  />
                  <figcaption className="text-muted px-1 pt-2.5 text-xs">
                    {photo.caption[locale]}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="border-border-stone bg-elevated flex flex-col items-start justify-between gap-6 rounded-[4px] border p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-lg space-y-2">
              <h2 className="font-display text-ink text-2xl sm:text-3xl">
                {t('whatsappBandTitle')}
              </h2>
              <p className="text-muted text-sm sm:text-base">
                {t('whatsappBandBody')}
              </p>
            </div>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: 'primary', size: 'lg' }),
                'shrink-0'
              )}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t('whatsappBandCta')}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
