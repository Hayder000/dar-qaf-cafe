'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import { GALLERY_PHOTOS } from '@/data/gallery';
import { formatCount } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { GalleryPhoto } from '@/types/cafe';

type GalleryFilter = 'all' | GalleryPhoto['category'];

const FILTERS: GalleryFilter[] = ['all', 'space', 'craft', 'pours'];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir * 32,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir * -32,
    opacity: 0,
    scale: 0.985,
  }),
};

export function GalleryGrid() {
  const locale = useLocale() as AppLocale;
  const isRtl = locale === 'ar';
  const t = useTranslations('gallery');
  const [filter, setFilter] = React.useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [slideDir, setSlideDir] = React.useState<number>(1);

  const photos = React.useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const activePhoto =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  const goPrev = React.useCallback(() => {
    setSlideDir(isRtl ? 1 : -1);
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [isRtl, photos.length]);

  const goNext = React.useCallback(() => {
    setSlideDir(isRtl ? -1 : 1);
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, [isRtl, photos.length]);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) {
          goNext();
        } else {
          goPrev();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) {
          goPrev();
        } else {
          goNext();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, isRtl, goNext, goPrev]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div
        role="tablist"
        aria-label={t('pageTitle')}
        className="border-border-stone mb-8 flex flex-wrap gap-2 border-b pb-5"
      >
        {FILTERS.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setFilter(category);
                setActiveIndex(null);
              }}
              className={cn(
                'relative min-h-[44px] cursor-pointer rounded-[4px] px-4 py-2 text-sm font-medium transition-colors',
                active
                  ? 'text-white'
                  : 'text-ink/80 hover:bg-surface hover:text-ink'
              )}
            >
              {active ? (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
                  className="bg-olive absolute inset-0 rounded-[4px]"
                />
              ) : null}
              <span className="relative z-10">{t(`filters.${category}`)}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {photos.map((photo, index) => {
            const isLead = index === 0 && photos.length >= 4;
            return (
              <motion.figure
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                className={cn(
                  'group border-border-stone bg-elevated overflow-hidden rounded-[4px] border p-2.5',
                  isLead ? 'md:col-span-2' : ''
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSlideDir(0);
                    setActiveIndex(index);
                  }}
                  aria-label={`${t('openPhoto')}: ${photo.caption[locale]}`}
                  className="bg-surface relative block w-full cursor-pointer overflow-hidden rounded-[2px] text-start"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={1200}
                    height={896}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className={cn(
                      'w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]',
                      isLead ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    )}
                  />
                  <span className="bg-ink/75 absolute end-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/30 text-white opacity-90 transition-all duration-200 group-hover:scale-105 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="text-muted px-1 pt-2.5 text-xs sm:text-sm">
                  {photo.caption[locale]}
                </figcaption>
              </motion.figure>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <DialogPrimitive.Root
        open={activePhoto !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <AnimatePresence>
          {activePhoto ? (
            <DialogPrimitive.Portal forceMount>
              <DialogPrimitive.Overlay forceMount asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.48, ease: [0.25, 0.1, 0.25, 1] }}
                  className="bg-ink/85 fixed inset-0 z-50 backdrop-blur-sm"
                />
              </DialogPrimitive.Overlay>
              <DialogPrimitive.Content forceMount asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 focus:outline-none sm:p-8"
                >
                  <div className="border-canvas/20 bg-ink text-canvas relative flex w-full max-w-4xl flex-col gap-3 rounded-[4px] border p-3 shadow-2xl sm:p-4">
                    <div className="flex items-center justify-between gap-4 px-1">
                      <DialogPrimitive.Title className="font-display text-canvas text-lg sm:text-xl">
                        {activePhoto.caption[locale]}
                      </DialogPrimitive.Title>
                      <DialogPrimitive.Close
                        aria-label={t('closeLightbox')}
                        className="border-canvas/25 text-canvas hover:bg-canvas/10 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border transition-colors"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </DialogPrimitive.Close>
                    </div>

                    <DialogPrimitive.Description className="sr-only">
                      {activePhoto.alt[locale]}
                    </DialogPrimitive.Description>

                    <div className="relative overflow-hidden rounded-[2px] bg-black/30">
                      <AnimatePresence mode="wait" custom={slideDir}>
                        <motion.img
                          key={activePhoto.id}
                          custom={slideDir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: 0.52,
                            ease: [0.25, 0.1, 0.25, 1],
                          }}
                          src={activePhoto.src}
                          alt={activePhoto.alt[locale]}
                          width={1200}
                          height={896}
                          className="max-h-[70vh] w-full object-contain"
                        />
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between gap-4 px-1 pt-1">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={t('previousPhoto')}
                        className="border-canvas/25 text-canvas hover:bg-canvas/10 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors"
                      >
                        <ChevronLeft
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                        <span>{t('previousPhoto')}</span>
                      </button>

                      <span className="text-canvas/75 text-xs tabular-nums">
                        <bdi dir="ltr">
                          {formatCount((activeIndex ?? 0) + 1, locale)} /{' '}
                          {formatCount(photos.length, locale)}
                        </bdi>
                      </span>

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={t('nextPhoto')}
                        className="border-canvas/25 text-canvas hover:bg-canvas/10 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors"
                      >
                        <span>{t('nextPhoto')}</span>
                        <ChevronRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          ) : null}
        </AnimatePresence>
      </DialogPrimitive.Root>
    </div>
  );
}
