import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CAFE_INFO } from '@/data/cafe';
import { BrandMark } from '@/components/layout/brand-mark';

export function SiteFooter() {
  const tFooter = useTranslations('footer');
  const tBrand = useTranslations('brand');
  const tNav = useTranslations('nav');

  const quickWhatsappHref = `https://wa.me/${CAFE_INFO.whatsappDigits}`;

  return (
    <footer className="border-border-stone bg-ink text-canvas border-t">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="text-brass-border" />
              <div>
                <p className="font-display text-canvas text-2xl font-bold">
                  {tBrand('name')}
                </p>
                <p className="text-canvas/70 text-xs">{tBrand('subtitle')}</p>
              </div>
            </div>
            <p className="text-canvas/80 max-w-md text-sm leading-relaxed">
              {tFooter('blurb')}
            </p>
            <div className="pt-1">
              <a
                href={quickWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border-brass-border/45 bg-olive hover:bg-olive-hover inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-4 py-2 text-sm font-medium text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{tFooter('whatsappCta')}</span>
              </a>
            </div>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-brass-border text-sm font-semibold">
              {tFooter('linksTitle')}
            </h2>
            <ul className="text-canvas/80 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-canvas">
                  {tNav('home')}
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-canvas">
                  {tNav('menu')}
                </Link>
              </li>
              <li>
                <Link href="/story" className="hover:text-canvas">
                  {tNav('story')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-canvas">
                  {tNav('gallery')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-canvas">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-brass-border text-sm font-semibold">
              {tFooter('visitTitle')}
            </h2>
            <ul className="text-canvas/80 space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <MapPin
                  className="text-brass-border mt-1 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{tBrand('address')}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone
                  className="text-brass-border h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <a href={CAFE_INFO.phoneHref} className="hover:text-canvas">
                  <bdi dir="ltr">{CAFE_INFO.phoneDisplay}</bdi>
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-brass-border text-sm font-semibold">
              {tFooter('hoursTitle')}
            </h2>
            <div className="text-canvas/80 space-y-2 text-sm">
              <p>{tBrand('hours')}</p>
              <p>{tBrand('fridayHours')}</p>
            </div>
          </div>
        </div>

        <div className="border-canvas/15 text-canvas/65 mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>{tFooter('copyright')}</p>
            <p className="text-canvas/80">{tFooter('builtBy')}</p>
          </div>
          <p>{tFooter('demoCredit')}</p>
        </div>
      </div>
    </footer>
  );
}
