'use client';

import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useCart } from '@/components/cart/cart-context';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HomeOrderCta() {
  const t = useTranslations('home');
  const { totalCount } = useCart();
  const href = totalCount > 0 ? '/contact' : '/menu';

  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: 'primary', size: 'lg' }),
        'shrink-0'
      )}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>{t('whatsappBandCta')}</span>
    </Link>
  );
}
