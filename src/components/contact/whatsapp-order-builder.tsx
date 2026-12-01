'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { buttonVariants } from '@/components/ui/button';
import { CAFE_INFO } from '@/data/cafe';
import {
  getServerDraftSnapshot,
  readOrderDraft,
  subscribeOrderDraft,
  writeOrderDraft,
} from '@/lib/cart-storage';
import { formatCount, formatJod, isValidJordanMobile } from '@/lib/format';
import { cn } from '@/lib/utils';
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { FulfillmentMethod, OrderCustomerDetails } from '@/types/cafe';

const PICKUP_WINDOWS = ['asap', '30m', '1h', 'morning'] as const;

interface FieldErrors {
  cart?: string;
  name?: string;
  phone?: string;
}

export function WhatsAppOrderBuilder() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('contact');
  const tDemo = useTranslations('demo');
  const tCart = useTranslations('cart');
  const { resolvedLines, subtotalJod, updateQuantity, removeItem } = useCart();

  const details = React.useSyncExternalStore(
    subscribeOrderDraft,
    readOrderDraft,
    getServerDraftSnapshot
  );

  const [fieldErrors, setFieldErrors] = React.useState<FieldErrors>({});
  const [copied, setCopied] = React.useState(false);

  const cartSectionRef = React.useRef<HTMLDivElement>(null);
  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const phoneInputRef = React.useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof OrderCustomerDetails>(
    field: K,
    value: OrderCustomerDetails[K]
  ) => {
    setFieldErrors((prev) => {
      if (field === 'name' && prev.name) return { ...prev, name: undefined };
      if (field === 'phone' && prev.phone) return { ...prev, phone: undefined };
      return prev;
    });
    writeOrderDraft({ ...details, [field]: value });
  };

  const activeCartError =
    resolvedLines.length === 0 ? fieldErrors.cart : undefined;

  const deliveryFeeJod =
    details.fulfillment === 'delivery' ? CAFE_INFO.deliveryFeeJod : 0;
  const totalJod = subtotalJod + deliveryFeeJod;

  const neighborhoodLabel = t(`neighborhoods.${details.neighborhood}`);
  const pickupWindowLabel = t(`pickupWindows.${details.pickupWindow}`);

  const messagePreview = React.useMemo(
    () =>
      buildWhatsAppOrderMessage({
        locale,
        lines: resolvedLines,
        subtotalJod,
        deliveryFeeJod,
        details,
        neighborhoodLabel,
        pickupWindowLabel,
      }),
    [
      locale,
      resolvedLines,
      subtotalJod,
      deliveryFeeJod,
      details,
      neighborhoodLabel,
      pickupWindowLabel,
    ]
  );

  const whatsappUrl = React.useMemo(
    () => buildWhatsAppUrl(messagePreview),
    [messagePreview]
  );

  const validateOrder = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (resolvedLines.length === 0) {
      nextErrors.cart = t('validationEmptyCart');
    }
    if (details.name.trim().length < 2) {
      nextErrors.name = t('validationName');
    }
    if (!isValidJordanMobile(details.phone)) {
      nextErrors.phone = t('validationPhone');
    }

    setFieldErrors(nextErrors);

    if (nextErrors.cart) {
      cartSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return false;
    }
    if (nextErrors.name) {
      nameInputRef.current?.focus();
      nameInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return false;
    }
    if (nextErrors.phone) {
      phoneInputRef.current?.focus();
      phoneInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return false;
    }
    return true;
  };

  const handleSendClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateOrder()) {
      e.preventDefault();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts.
    }
  };

  const hasAnyError = Boolean(
    activeCartError || fieldErrors.name || fieldErrors.phone
  );

  return (
    <div className="border-border-stone bg-elevated space-y-6 rounded-[4px] border p-5 sm:p-8">
      <div className="border-border-stone space-y-3 border-b pb-5">
        <h2 className="font-display text-ink text-3xl">
          {t('orderBuilderTitle')}
        </h2>
        <div className="border-brass-border bg-brass-tint text-ink rounded-[4px] border px-3.5 py-2.5 text-xs">
          {tDemo('orderNotice')}
        </div>
      </div>

      {/* Cart items summary */}
      <div ref={cartSectionRef} className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-ink text-sm font-semibold">
            {t('orderItemsTitle')}
          </h3>
          <Link
            href="/menu"
            className="text-olive text-xs font-medium underline-offset-4 hover:underline"
          >
            {t('goToMenu')}
          </Link>
        </div>

        {resolvedLines.length === 0 ? (
          <div
            className={cn(
              'bg-canvas flex flex-col items-start justify-between gap-4 rounded-[4px] border border-dashed p-5 transition-colors sm:flex-row sm:items-center',
              activeCartError
                ? 'border-red-600 bg-red-50/40 ring-2 ring-red-600/20'
                : 'border-border-stone'
            )}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag
                className={cn(
                  'h-5 w-5 shrink-0',
                  activeCartError ? 'text-red-700' : 'text-olive'
                )}
                aria-hidden="true"
              />
              <p className="text-muted text-sm">{t('emptyCartNotice')}</p>
            </div>
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ variant: 'primary', size: 'sm' }),
                'shrink-0'
              )}
            >
              {t('goToMenu')}
            </Link>
          </div>
        ) : (
          <ul className="divide-border-stone border-border-stone bg-canvas divide-y rounded-[4px] border">
            <AnimatePresence initial={false}>
              {resolvedLines.map(
                ({ cartItem, menuItem, variant, lineTotalJod }) => (
                  <motion.li
                    key={cartItem.key}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-ink text-sm font-medium">
                        {menuItem.name[locale]}
                      </p>
                      {variant ? (
                        <p className="text-muted text-xs">
                          {variant.label[locale]}
                        </p>
                      ) : null}
                      {cartItem.note ? (
                        <p className="text-olive text-xs">{cartItem.note}</p>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                      <div className="border-border-stone bg-elevated inline-flex items-center rounded-[4px] border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(cartItem.key, cartItem.quantity - 1)
                          }
                          aria-label={`${tCart('decreaseQty')}: ${menuItem.name[locale]}`}
                          className="text-ink hover:bg-surface inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="text-ink min-w-7 text-center text-xs font-semibold tabular-nums">
                          {formatCount(cartItem.quantity, locale)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(cartItem.key, cartItem.quantity + 1)
                          }
                          aria-label={`${tCart('increaseQty')}: ${menuItem.name[locale]}`}
                          className="text-ink hover:bg-surface inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-ink min-w-20 text-end text-sm font-semibold tabular-nums">
                        <bdi dir="ltr">{formatJod(lineTotalJod, locale)}</bdi>
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(cartItem.key)}
                        aria-label={`${tCart('removeItem')}: ${menuItem.name[locale]}`}
                        className="text-muted hover:bg-surface hover:text-ink inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.li>
                )
              )}
            </AnimatePresence>
          </ul>
        )}

        {activeCartError ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {activeCartError}
          </p>
        ) : null}
      </div>

      {/* Customer & Fulfillment Form */}
      <div className="space-y-4">
        <fieldset className="space-y-2">
          <legend className="text-muted text-xs font-medium">
            {t('fulfillmentLabel')}
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(['pickup', 'delivery'] as FulfillmentMethod[]).map((method) => {
              const active = details.fulfillment === method;
              return (
                <button
                  key={method}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField('fulfillment', method)}
                  className={cn(
                    'flex min-h-[46px] cursor-pointer items-center justify-between rounded-[4px] border px-4 py-2.5 text-start text-sm transition-colors',
                    active
                      ? 'border-olive bg-olive-soft text-olive font-medium'
                      : 'border-border-stone bg-canvas text-ink hover:bg-surface'
                  )}
                >
                  <span>
                    {method === 'pickup'
                      ? t('pickupOption')
                      : t('deliveryOption')}
                  </span>
                  <span className="text-xs tabular-nums">
                    <bdi dir="ltr">
                      {formatJod(
                        method === 'delivery' ? CAFE_INFO.deliveryFeeJod : 0,
                        locale
                      )}
                    </bdi>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="order-name"
              className="text-muted mb-1.5 block text-xs font-medium"
            >
              {t('nameLabel')}{' '}
              <span className="text-red-700" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={nameInputRef}
              id="order-name"
              type="text"
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? 'order-name-error' : undefined
              }
              value={details.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder={t('namePlaceholder')}
              className={cn(
                'bg-canvas text-ink placeholder:text-muted/75 min-h-[44px] w-full rounded-[4px] border px-3 text-sm transition-colors',
                fieldErrors.name
                  ? 'border-red-600 bg-red-50/35 ring-2 ring-red-600/20'
                  : 'border-border-stone'
              )}
            />
            {fieldErrors.name ? (
              <p
                id="order-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="order-phone"
              className="text-muted mb-1.5 block text-xs font-medium"
            >
              {t('phoneLabel')}{' '}
              <span className="text-red-700" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={phoneInputRef}
              id="order-phone"
              type="tel"
              dir="ltr"
              required
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={
                fieldErrors.phone ? 'order-phone-error' : undefined
              }
              value={details.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder={t('phonePlaceholder')}
              className={cn(
                'bg-canvas text-ink placeholder:text-muted/75 min-h-[44px] w-full rounded-[4px] border px-3 text-start text-sm transition-colors',
                fieldErrors.phone
                  ? 'border-red-600 bg-red-50/35 ring-2 ring-red-600/20'
                  : 'border-border-stone'
              )}
            />
            {fieldErrors.phone ? (
              <p
                id="order-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>
        </div>

        {details.fulfillment === 'pickup' ? (
          <div>
            <label
              htmlFor="pickup-window"
              className="text-muted mb-1.5 block text-xs font-medium"
            >
              {t('pickupWindowLabel')}
            </label>
            <select
              id="pickup-window"
              value={details.pickupWindow}
              onChange={(e) => updateField('pickupWindow', e.target.value)}
              className="border-border-stone bg-canvas text-ink min-h-[44px] w-full rounded-[4px] border px-3 text-sm"
            >
              {PICKUP_WINDOWS.map((win) => (
                <option key={win} value={win}>
                  {t(`pickupWindows.${win}`)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label
              htmlFor="delivery-neighborhood"
              className="text-muted mb-1.5 block text-xs font-medium"
            >
              {t('neighborhoodLabel')}
            </label>
            <select
              id="delivery-neighborhood"
              value={details.neighborhood}
              onChange={(e) => updateField('neighborhood', e.target.value)}
              className="border-border-stone bg-canvas text-ink min-h-[44px] w-full rounded-[4px] border px-3 text-sm"
            >
              {CAFE_INFO.neighborhoods.map((area) => (
                <option key={area.id} value={area.id}>
                  {t(`neighborhoods.${area.id}`)}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="order-notes"
            className="text-muted mb-1.5 block text-xs font-medium"
          >
            {t('notesLabel')}
          </label>
          <textarea
            id="order-notes"
            rows={2}
            value={details.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder={t('notesPlaceholder')}
            className="border-border-stone bg-canvas text-ink placeholder:text-muted/75 w-full rounded-[4px] border p-3 text-sm"
          />
        </div>
      </div>

      {/* Totals */}
      <div className="border-border-stone bg-surface space-y-2 rounded-[4px] border p-4 text-sm tabular-nums">
        <div className="text-muted flex items-center justify-between">
          <span>{t('subtotalLabel')}</span>
          <bdi dir="ltr">{formatJod(subtotalJod, locale)}</bdi>
        </div>
        {deliveryFeeJod > 0 ? (
          <div className="text-muted flex items-center justify-between">
            <span>{t('deliveryFeeLabel')}</span>
            <bdi dir="ltr">{formatJod(deliveryFeeJod, locale)}</bdi>
          </div>
        ) : null}
        <div className="border-border-stone text-ink flex items-center justify-between border-t pt-2 text-base font-semibold">
          <span>{t('totalLabel')}</span>
          <bdi dir="ltr">{formatJod(totalJod, locale)}</bdi>
        </div>
      </div>

      {/* Live Preview */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-muted text-xs font-medium">{t('previewTitle')}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="border-border-stone bg-canvas text-ink hover:bg-surface inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors"
          >
            {copied ? (
              <>
                <Check className="text-olive h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('copiedMessage')}</span>
              </>
            ) : (
              <>
                <Copy className="text-muted h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('copyMessage')}</span>
              </>
            )}
          </button>
        </div>
        <pre
          data-testid="whatsapp-preview"
          className="border-border-stone bg-canvas text-ink max-h-56 overflow-y-auto rounded-[4px] border p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap"
        >
          {messagePreview}
        </pre>
      </div>

      {hasAnyError ? (
        <p
          role="alert"
          className="rounded-[4px] border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
        >
          {t('validationSummary')}
        </p>
      ) : null}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleSendClick}
        data-testid="whatsapp-send-link"
        className={cn(
          buttonVariants({ variant: 'primary', size: 'lg' }),
          'w-full'
        )}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{t('sendWhatsapp')}</span>
      </a>
    </div>
  );
}
