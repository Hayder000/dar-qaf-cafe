'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { buildCartKey } from '@/lib/cart-storage';
import { formatCount, formatJod } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/types/cafe';

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('menu');
  const tCart = useTranslations('cart');
  const { items, addItem, updateQuantity } = useCart();

  const [selectedVariantId, setSelectedVariantId] = React.useState<
    string | undefined
  >(item.variants?.[0]?.id);

  const selectedVariant = item.variants?.find(
    (v) => v.id === selectedVariantId
  );
  const effectivePrice = item.priceJod + (selectedVariant?.priceDeltaJod ?? 0);

  const activeCartKey = buildCartKey(item.id, selectedVariantId);
  const currentQty =
    items.find((line) => line.key === activeCartKey)?.quantity ?? 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="group border-border-stone bg-elevated hover:border-ink/25 flex flex-col gap-4 rounded-[4px] border p-4 transition-colors sm:flex-row sm:items-stretch sm:gap-6 sm:p-5"
    >
      <div className="border-border-stone bg-surface w-full shrink-0 overflow-hidden rounded-[2px] border sm:w-44 md:w-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.imageAlt[locale]}
          width={1200}
          height={896}
          loading="lazy"
          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="font-display text-ink text-2xl">
              {item.name[locale]}
            </h2>
            <span className="text-ink text-base font-semibold tabular-nums">
              <bdi dir="ltr">{formatJod(effectivePrice, locale)}</bdi>
            </span>
          </div>

          <p className="text-muted max-w-2xl text-sm">
            {item.description[locale]}
          </p>

          <p className="text-olive text-xs font-medium">
            {item.tastingNotes[locale]}
          </p>

          {item.dietary.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {item.dietary.map((tag) => (
                <li
                  key={tag}
                  className="border-brass-border bg-brass-tint text-brass rounded-[2px] border px-2 py-0.5 text-[11px] font-medium"
                >
                  {t(`dietary.${tag}`)}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="border-border-stone/70 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
          {item.variants && item.variants.length > 0 ? (
            <div
              role="group"
              aria-label={`${t('variantLabel')} - ${item.name[locale]}`}
              className="flex flex-wrap items-center gap-1.5"
            >
              {item.variants.map((variant) => {
                const active = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={cn(
                      'min-h-[36px] cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs transition-colors',
                      active
                        ? 'border-olive bg-olive-soft text-olive font-medium'
                        : 'border-border-stone bg-canvas text-muted hover:border-ink/30 hover:text-ink'
                    )}
                  >
                    <span>{variant.label[locale]}</span>
                    {variant.priceDeltaJod > 0 ? (
                      <span className="ms-1 text-[11px]">
                        {'('}
                        <bdi dir="ltr">
                          {formatJod(variant.priceDeltaJod, locale, true)}
                        </bdi>
                        {')'}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <span />
          )}

          {currentQty > 0 ? (
            <div className="border-olive bg-olive inline-flex min-h-[44px] items-center rounded-[4px] border text-white">
              <button
                type="button"
                onClick={() => updateQuantity(activeCartKey, currentQty - 1)}
                aria-label={`${tCart('decreaseQty')}: ${item.name[locale]}`}
                className="hover:bg-olive-hover inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="min-w-9 text-center text-sm font-semibold tabular-nums"
              >
                {formatCount(currentQty, locale)}
              </span>
              <button
                type="button"
                onClick={() => addItem(item.id, selectedVariantId)}
                aria-label={`${tCart('increaseQty')}: ${item.name[locale]}`}
                className="hover:bg-olive-hover inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => addItem(item.id, selectedVariantId)}
              className="border-olive bg-olive hover:bg-olive-hover inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[4px] border px-4 py-2 text-xs font-medium text-white transition-colors"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t('addToOrder')}</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
