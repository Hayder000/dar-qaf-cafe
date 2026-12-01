import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ar', 'en'],
  defaultLocale: 'ar',
});

export type AppLocale = (typeof routing.locales)[number];

export function isValidLocale(value: string): value is AppLocale {
  return routing.locales.includes(value as AppLocale);
}
