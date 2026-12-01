'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatCount, formatJod } from '@/lib/format';
import { cn } from '@/lib/utils';

export function CartDrawer() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('cart');
  const tNav = useTranslations('nav');
  const {
    resolvedLines,
    totalCount,
    subtotalJod,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    updateNote,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent closeLabel={tNav('closeMenu')}>
        <SheetHeader>
          <SheetTitle>{t('title')}</SheetTitle>
          <SheetDescription>
            {t('itemCount', { count: totalCount })}
          </SheetDescription>
        </SheetHeader>

        {resolvedLines.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center"
          >
            <div className="border-border-stone bg-surface text-olive flex h-14 w-14 items-center justify-center rounded-full border">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-ink text-xl">{t('emptyTitle')}</p>
              <p className="text-muted max-w-xs text-sm">
                {t('emptyDescription')}
              </p>
            </div>
            <Link
              href="/menu"
              onClick={() => setDrawerOpen(false)}
              className={buttonVariants({ variant: 'primary' })}
            >
              {t('browseMenu')}
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto py-5 pe-1">
              <AnimatePresence initial={false}>
                {resolvedLines.map(
                  ({ cartItem, menuItem, variant, lineTotalJod }) => (
                    <motion.div
                      key={cartItem.key}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="border-border-stone bg-elevated overflow-hidden rounded-[4px] border p-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <h3 className="text-ink text-sm font-semibold">
                            {menuItem.name[locale]}
                          </h3>
                          {variant ? (
                            <p className="text-muted text-xs">
                              {variant.label[locale]}
                            </p>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(cartItem.key)}
                          aria-label={`${t('removeItem')}: ${menuItem.name[locale]}`}
                          className="text-muted hover:bg-surface hover:text-ink inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[4px] transition-colors"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="border-border-stone bg-canvas inline-flex items-center rounded-[4px] border">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                cartItem.key,
                                cartItem.quantity - 1
                              )
                            }
                            aria-label={`${t('decreaseQty')}: ${menuItem.name[locale]}`}
                            className="text-ink hover:bg-surface inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="text-ink min-w-8 text-center text-sm font-medium tabular-nums">
                            {formatCount(cartItem.quantity, locale)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                cartItem.key,
                                cartItem.quantity + 1
                              )
                            }
                            aria-label={`${t('increaseQty')}: ${menuItem.name[locale]}`}
                            className="text-ink hover:bg-surface inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-ink text-sm font-semibold tabular-nums">
                          <bdi dir="ltr">{formatJod(lineTotalJod, locale)}</bdi>
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <input
                          type="text"
                          value={cartItem.note ?? ''}
                          onChange={(e) =>
                            updateNote(cartItem.key, e.target.value)
                          }
                          placeholder={t('notePlaceholder')}
                          aria-label={`${t('notePlaceholder')} - ${menuItem.name[locale]}`}
                          className="border-border-stone bg-canvas text-ink placeholder:text-muted/80 w-full rounded-[4px] border px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </motion.div>
                  )
                )}
              </AnimatePresence>
            </div>

            <div className="border-border-stone space-y-3 border-t pt-4">
              <div className="text-ink flex items-center justify-between text-base font-semibold tabular-nums">
                <span>{t('subtotal')}</span>
                <bdi dir="ltr">{formatJod(subtotalJod, locale)}</bdi>
              </div>
              <div className="flex flex-col gap-2">
                <Link
                  href="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    buttonVariants({ variant: 'primary', size: 'lg' }),
                    'w-full'
                  )}
                >
                  {t('proceedToWhatsapp')}
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    'text-muted w-full'
                  )}
                >
                  {t('clearCart')}
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
