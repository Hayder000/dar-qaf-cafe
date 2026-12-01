'use client';

import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations('nav');
  const nextLocale: AppLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      aria-label={t('switchLanguageAria')}
      className={cn(
        'border-border-stone bg-elevated text-ink hover:border-ink/40 hover:bg-surface inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3 py-2 text-xs font-medium transition-colors',
        className
      )}
    >
      <Languages className="text-olive h-3.5 w-3.5" aria-hidden="true" />
      <span>{t('switchLanguage')}</span>
    </Link>
  );
}
