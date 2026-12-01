'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Menu, ShoppingBag } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { useCart } from '@/components/cart/cart-context';
import { BrandMark } from '@/components/layout/brand-mark';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { formatCount } from '@/lib/format';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/menu', key: 'menu' },
  { href: '/story', key: 'story' },
  { href: '/gallery', key: 'gallery' },
  { href: '/contact', key: 'contact' },
] as const;

export function SiteHeader() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const tNav = useTranslations('nav');
  const tBrand = useTranslations('brand');
  const { totalCount, setDrawerOpen } = useCart();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-border-stone bg-canvas/95 sticky top-0 z-40 border-b backdrop-blur-md">
      <a
        href="#main-content"
        className="focus:bg-olive sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-50 focus:rounded-[4px] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {tNav('skipToContent')}
      </a>

      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="group text-ink flex items-center gap-3 justify-self-start transition-opacity hover:opacity-85"
        >
          <BrandMark className="text-olive transition-transform duration-300 group-hover:scale-[1.03]" />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-ink text-xl font-bold">
              {tBrand('name')}
            </span>
            <span className="text-muted text-[11px]">{tBrand('subtitle')}</span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative inline-flex min-h-[44px] items-center px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                  active ? 'text-olive' : 'text-ink/80 hover:text-ink'
                )}
              >
                <span>{tNav(item.key)}</span>
                {active ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
                    aria-hidden="true"
                    className="bg-olive absolute inset-x-3.5 bottom-1.5 h-[2px]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-2 justify-self-end">
          <LanguageSwitcher className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`${tNav('cart')} (${formatCount(totalCount, locale)})`}
            className="border-olive/25 bg-olive hover:bg-olive-hover relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[4px] border px-3.5 py-2 text-xs font-medium text-white transition-colors"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{tNav('cart')}</span>
            <span className="inline-flex w-7 shrink-0 items-center justify-center rounded-[2px] bg-white/20 px-1 py-0.5 text-[11px] font-semibold tabular-nums">
              {formatCount(totalCount, locale)}
            </span>
          </button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={tNav('openMenu')}
                className="border-border-stone bg-elevated text-ink hover:bg-surface inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border transition-colors md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent closeLabel={tNav('closeMenu')}>
              <SheetHeader>
                <SheetTitle>{tBrand('name')}</SheetTitle>
                <SheetDescription>{tBrand('neighborhood')}</SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: 0.14 + idx * 0.055,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[48px] items-center justify-between rounded-[4px] px-3.5 text-base font-medium transition-colors',
                          active
                            ? 'bg-olive-soft text-olive'
                            : 'text-ink hover:bg-surface'
                        )}
                      >
                        <span>{tNav(item.key)}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="border-border-stone mt-auto border-t pt-5">
                <LanguageSwitcher className="w-full justify-center" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
