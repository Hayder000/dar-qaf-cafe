'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { getFeaturedMenuItems } from '@/data/menu';
import { buildCartKey } from '@/lib/cart-storage';
import { formatCount, formatJod } from '@/lib/format';

export function FeaturedMenuStrip() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('home');
  const tCart = useTranslations('cart');
  const { items, addItem, updateQuantity } = useCart();
  const featured = React.useMemo(() => getFeaturedMenuItems(), []);

  return (
    <section className="border-border-stone bg-surface border-b py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-border-stone flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-ink text-3xl sm:text-4xl">
              {t('featuredTitle')}
            </h2>
            <p className="text-muted text-sm sm:text-base">
              {t('featuredSubtitle')}
            </p>
          </div>
          <Link
            href="/menu"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            {t('viewFullMenu')}
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, idx) => {
            const defaultVariant = item.variants?.[0];
            const cartKey = buildCartKey(item.id, defaultVariant?.id);
            const currentQty =
              items.find((line) => line.key === cartKey)?.quantity ?? 0;

            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="border-border-stone bg-elevated flex h-full flex-col rounded-[4px] border">
                  <div className="border-border-stone bg-canvas overflow-hidden border-b">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.imageAlt[locale]}
                      width={1200}
                      height={896}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                    <div className="space-y-1.5">
                      <h3 className="font-display text-ink text-xl">
                        {item.name[locale]}
                      </h3>
                      <p className="text-muted text-xs">
                        {item.tastingNotes[locale]}
                      </p>
                    </div>

                    <div className="border-border-stone/70 flex items-center justify-between gap-2 border-t pt-3">
                      <span className="text-ink text-sm font-semibold tabular-nums">
                        <bdi dir="ltr">{formatJod(item.priceJod, locale)}</bdi>
                      </span>
                      {currentQty > 0 ? (
                        <div className="border-olive bg-olive inline-flex min-h-[40px] items-center rounded-[4px] border text-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(cartKey, currentQty - 1)
                            }
                            aria-label={`${tCart('decreaseQty')}: ${item.name[locale]}`}
                            className="hover:bg-olive-hover inline-flex h-10 w-9 cursor-pointer items-center justify-center transition-colors"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                            {formatCount(currentQty, locale)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(item.id, defaultVariant?.id)}
                            aria-label={`${tCart('increaseQty')}: ${item.name[locale]}`}
                            className="hover:bg-olive-hover inline-flex h-10 w-9 cursor-pointer items-center justify-center transition-colors"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => addItem(item.id, defaultVariant?.id)}
                          className="border-border-stone bg-canvas text-ink hover:border-olive hover:bg-olive-soft inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t('addToOrder')}</span>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
