import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import '@/app/globals.css';
import { CartProvider } from '@/components/cart/cart-context';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { DemoBanner } from '@/components/layout/demo-banner';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { MotionProvider } from '@/components/motion/motion-provider';
import { PageTransition } from '@/components/motion/page-transition';
import { CAFE_INFO } from '@/data/cafe';
import { isValidLocale, routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isValidLocale(locale) ? locale : 'ar';

  return {
    metadataBase: new URL(CAFE_INFO.siteUrl),
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    title:
      resolvedLocale === 'ar'
        ? 'دار قاف | مقهى ومحمصة قهوة مختصة في جبل عمّان'
        : 'Dar Qaf | Specialty Café & Micro-Roastery in Jabal Amman',
    description:
      resolvedLocale === 'ar'
        ? 'محمصة ومقهى مختص في بيت حجري تاريخي في جبل عمّان. تصفح القائمة الموسمية واطلب للاستلام عبر واتساب.'
        : 'A restored limestone house café and micro-roastery in Jabal Amman. Explore our seasonal menu and order via WhatsApp.',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: CAFE_INFO.name[locale],
    url: `${CAFE_INFO.siteUrl}/${locale}/`,
    telephone: CAFE_INFO.phoneDisplay,
    servesCuisine: ['Specialty Coffee', 'Pastries'],
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14 Al-Baouniyah St., First Circle',
      addressLocality: 'Jabal Amman',
      addressRegion: 'Amman',
      addressCountry: 'JO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CAFE_INFO.coordinates.lat,
      longitude: CAFE_INFO.coordinates.lng,
    },
  };

  return (
    <html lang={locale} dir={dir} className={fontVariables}>
      <body className="bg-canvas text-ink flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <CartProvider>
              <DemoBanner />
              <SiteHeader />
              <main id="main-content" className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <SiteFooter />
              <CartDrawer />
            </CartProvider>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
