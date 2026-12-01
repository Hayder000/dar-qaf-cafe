import type { AppLocale } from '@/i18n/routing';

export const CAFE_INFO = {
  whatsappDigits: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '962700000000',
  phoneDisplay: '+962 7 0000 0000',
  phoneHref: 'tel:+962700000000',
  email: 'ahlan@darqaf.example',
  instagramHandle: '@darqaf.amman',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dar-qaf-cafe.pages.dev',
  mapsUrl: 'https://maps.google.com/?q=First+Circle+Jabal+Amman+Jordan',
  deliveryFeeJod: 1.5,
  coordinates: {
    lat: 31.9502,
    lng: 35.9254,
  },
  neighborhoods: [
    { id: 'jabalAmman', labelKey: 'contact.neighborhoods.jabalAmman' },
    { id: 'weibdeh', labelKey: 'contact.neighborhoods.weibdeh' },
    { id: 'abdoun', labelKey: 'contact.neighborhoods.abdoun' },
    { id: 'shmeisani', labelKey: 'contact.neighborhoods.shmeisani' },
    { id: 'sweifieh', labelKey: 'contact.neighborhoods.sweifieh' },
  ] as const,
  name: {
    ar: 'دار قاف',
    en: 'Dar Qaf',
  } satisfies Record<AppLocale, string>,
} as const;
