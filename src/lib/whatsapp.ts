import type { ResolvedCartLine } from '@/components/cart/cart-context';
import { CAFE_INFO } from '@/data/cafe';
import type { AppLocale } from '@/i18n/routing';
import { formatJod } from '@/lib/format';
import type { OrderCustomerDetails } from '@/types/cafe';

interface BuildMessageParams {
  locale: AppLocale;
  lines: ResolvedCartLine[];
  subtotalJod: number;
  deliveryFeeJod: number;
  details: OrderCustomerDetails;
  neighborhoodLabel: string;
  pickupWindowLabel: string;
}

export function buildWhatsAppOrderMessage({
  locale,
  lines,
  subtotalJod,
  deliveryFeeJod,
  details,
  neighborhoodLabel,
  pickupWindowLabel,
}: BuildMessageParams): string {
  const isAr = locale === 'ar';
  const totalJod = subtotalJod + deliveryFeeJod;

  const header = isAr
    ? 'مرحباً دار قاف، أود إرسال طلب جديد (نسخة عرض تجريبية):'
    : 'Hello Dar Qaf, I would like to place an order (Demo preview):';

  const itemLines =
    lines.length > 0
      ? lines
          .map(({ cartItem, menuItem, variant, lineTotalJod }) => {
            const title = menuItem.name[locale];
            const variantText = variant ? ` (${variant.label[locale]})` : '';
            const noteText = cartItem.note?.trim()
              ? isAr
                ? ` | ملاحظة: ${cartItem.note.trim()}`
                : ` | Note: ${cartItem.note.trim()}`
              : '';
            return `• ${cartItem.quantity}x ${title}${variantText} (${formatJod(lineTotalJod, locale)})${noteText}`;
          })
          .join('\n')
      : isAr
        ? '• (لا توجد أصناف في السلة بعد)'
        : '• (No items in bag yet)';

  const fulfillmentLine =
    details.fulfillment === 'pickup'
      ? isAr
        ? `الاستلام: من المقهى، جبل عمّان (${pickupWindowLabel})`
        : `Fulfillment: Café pickup, Jabal Amman (${pickupWindowLabel})`
      : isAr
        ? `التوصيل: ${neighborhoodLabel} (رسوم تقديرية ${formatJod(deliveryFeeJod, locale)})`
        : `Fulfillment: Amman delivery to ${neighborhoodLabel} (est. ${formatJod(deliveryFeeJod, locale)})`;

  const customerLine = isAr
    ? `الاسم: ${details.name.trim() || '-'}\nالموبايل: ${details.phone.trim() || '-'}`
    : `Name: ${details.name.trim() || '-'}\nMobile: ${details.phone.trim() || '-'}`;

  const notesLine = details.notes.trim()
    ? isAr
      ? `ملاحظات الطلب: ${details.notes.trim()}`
      : `Order notes: ${details.notes.trim()}`
    : '';

  const totalLine = isAr
    ? `الإجمالي التقديري: ${formatJod(totalJod, locale)}`
    : `Estimated total: ${formatJod(totalJod, locale)}`;

  return [
    header,
    '',
    itemLines,
    '',
    fulfillmentLine,
    customerLine,
    notesLine,
    totalLine,
  ]
    .filter((part, idx, arr) => {
      if (part !== '') return true;
      return idx > 0 && arr[idx - 1] !== '';
    })
    .join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}
