'use client';

import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const t = useTranslations('home');

  return (
    <section className="stone-texture border-border-stone bg-canvas border-b">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:gap-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 md:col-span-5"
        >
          <p className="text-olive inline-flex items-center gap-2 text-sm font-medium">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('heroLocationLine')}</span>
          </p>

          <h1 className="font-display text-ink text-4xl font-bold sm:text-5xl lg:text-[3.35rem]">
            {t('heroTitle')}
          </h1>

          <p className="text-muted max-w-lg text-base sm:text-lg">
            {t('heroSubtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/menu"
              className={buttonVariants({ variant: 'primary', size: 'lg' })}
            >
              {t('heroPrimaryCta')}
            </Link>
            <Link
              href="/story"
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              {t('heroSecondaryCta')}
            </Link>
          </div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <div className="border-border-stone bg-elevated rounded-[4px] border p-2.5 shadow-sm">
            <div className="bg-surface overflow-hidden rounded-[2px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-courtyard.jpg"
                alt={t('heroCaption')}
                width={1200}
                height={896}
                fetchPriority="high"
                className={cn(
                  'aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.015]'
                )}
              />
            </div>
            <figcaption className="text-muted flex items-center justify-between gap-4 px-1.5 pt-2.5 text-xs">
              <span>{t('heroCaption')}</span>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
