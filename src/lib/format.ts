import type { AppLocale } from '@/i18n/routing';

export function formatJod(
  amount: number,
  locale: AppLocale,
  showSign = false
): string {
  const intlLocale = locale === 'ar' ? 'ar-JO' : 'en-JO';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'JOD',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
    numberingSystem: 'latn',
    signDisplay: showSign ? 'exceptZero' : 'auto',
  }).format(amount);
}

export function formatCount(value: number, locale: AppLocale): string {
  const intlLocale = locale === 'ar' ? 'ar-JO' : 'en-JO';
  return new Intl.NumberFormat(intlLocale, {
    numberingSystem: 'latn',
  }).format(value);
}

export function normalizeJordanPhone(input: string): string {
  return input.replace(/[^\d+]/g, '');
}

export function isValidJordanMobile(input: string): boolean {
  const digits = input.replace(/\D/g, '');
  // Accepts 07XXXXXXXX (10 digits), 9627XXXXXXXX (12 digits), or 7XXXXXXXX (9 digits)
  return (
    /^07[789]\d{7}$/.test(digits) ||
    /^9627[789]\d{7}$/.test(digits) ||
    /^7[789]\d{7}$/.test(digits)
  );
}
