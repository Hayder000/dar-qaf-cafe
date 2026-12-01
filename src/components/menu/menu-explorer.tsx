'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, Search, ShoppingBag, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { MenuCard } from '@/components/menu/menu-card';
import { Button } from '@/components/ui/button';
import { MENU_ITEMS } from '@/data/menu';
import { formatCount, formatJod } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { DietaryTag, MenuCategory } from '@/types/cafe';

type CategoryFilter = 'all' | MenuCategory;

const CATEGORIES: CategoryFilter[] = [
  'all',
  'espresso',
  'manual-brew',
  'cold-signature',
  'pastries',
  'beans',
];

const DIETARY_TAGS: DietaryTag[] = [
  'vegan',
  'dairy-free',
  'gluten-free',
  'decaf',
  'caffeine-free',
];

export function MenuExplorer() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('menu');
  const tCart = useTranslations('cart');
  const { totalCount, subtotalJod, setDrawerOpen } = useCart();

  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedDietary, setSelectedDietary] = React.useState<DietaryTag[]>(
    []
  );

  const toggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedDietary([]);
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    selectedDietary.length > 0;

  const filteredItems = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      if (
        selectedDietary.length > 0 &&
        !selectedDietary.every((tag) => item.dietary.includes(tag))
      ) {
        return false;
      }

      if (query.length > 0) {
        const searchable = [
          item.name.ar,
          item.name.en,
          item.description.ar,
          item.description.en,
          item.tastingNotes.ar,
          item.tastingNotes.en,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery, selectedDietary]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-border-stone bg-surface space-y-6 rounded-[4px] border p-4 sm:p-6">
        {/* Category tabs */}
        <div
          role="tablist"
          aria-label={t('pageTitle')}
          className="border-border-stone flex flex-wrap gap-1.5 border-b pb-4"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'relative min-h-[44px] cursor-pointer rounded-[4px] px-4 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'text-white'
                    : 'text-ink/80 hover:bg-elevated hover:text-ink'
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
                    className="bg-olive absolute inset-0 rounded-[4px]"
                  />
                ) : null}
                <span className="relative z-10">
                  {t(`categories.${category}`)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Dietary filters */}
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label
              htmlFor="menu-search"
              className="text-muted mb-1.5 block text-xs font-medium"
            >
              {t('searchLabel')}
            </label>
            <div className="relative">
              <Search
                className="text-muted pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="border-border-stone bg-elevated text-ink placeholder:text-muted/75 min-h-[44px] w-full rounded-[4px] border ps-9 pe-10 text-sm transition-colors"
              />
              {searchQuery.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('clearSearch')}
                  className="text-muted hover:bg-surface hover:text-ink absolute end-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-muted mb-1.5 text-xs font-medium">
              {t('dietaryLabel')}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {DIETARY_TAGS.map((tag) => {
                const active = selectedDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDietary(tag)}
                    className={cn(
                      'min-h-[40px] cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors',
                      active
                        ? 'border-brass bg-brass-tint text-brass'
                        : 'border-border-stone bg-elevated text-ink/85 hover:border-ink/30'
                    )}
                  >
                    {t(`dietary.${tag}`)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-border-stone/70 text-muted flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs">
          <p aria-live="polite">
            {t('resultsCount', { count: filteredItems.length })}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-olive hover:bg-elevated inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('clearFilters')}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Results list */}
      {filteredItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border-border-stone bg-elevated mt-10 flex flex-col items-center justify-center gap-4 rounded-[4px] border px-6 py-16 text-center"
        >
          <p className="font-display text-ink text-2xl">{t('emptyTitle')}</p>
          <p className="text-muted max-w-md text-sm">{t('emptyDescription')}</p>
          <Button type="button" variant="outline" onClick={resetFilters}>
            {t('clearFilters')}
          </Button>
        </motion.div>
      ) : (
        <div className="mt-8 grid gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Sticky order summary bar when cart has items */}
      <AnimatePresence>
        {totalCount > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.52, ease: [0.32, 0.72, 0, 1] }}
            className="pointer-events-none sticky bottom-4 z-30 mt-10 flex justify-center"
          >
            <div className="border-olive/30 bg-ink text-canvas pointer-events-auto flex w-full max-w-md items-center justify-between gap-4 rounded-[4px] border px-4 py-3 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="bg-olive inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-white">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-canvas/75 text-xs">
                    {tCart('itemCount', { count: totalCount })}
                  </p>
                  <p className="text-canvas text-sm font-semibold tabular-nums">
                    <bdi dir="ltr">{formatJod(subtotalJod, locale)}</bdi>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="bg-olive hover:bg-olive-hover inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-medium text-white transition-colors"
              >
                <span>{t('viewBag')}</span>
                <span className="inline-flex w-6 justify-center rounded-[2px] bg-white/20 px-1 py-0.5 text-[11px] tabular-nums">
                  {formatCount(totalCount, locale)}
                </span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
