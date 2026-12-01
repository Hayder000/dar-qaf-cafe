import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { CAFE_INFO } from '@/data/cafe';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function LocationCard() {
  const t = useTranslations('contact');
  const tBrand = useTranslations('brand');

  return (
    <aside className="border-border-stone bg-surface space-y-6 rounded-[4px] border p-5 sm:p-7">
      <div className="space-y-2">
        <h2 className="font-display text-ink text-2xl">{t('locationTitle')}</h2>
        <p className="text-muted text-sm">{t('landmarkNote')}</p>
      </div>

      {/* Stylized architectural neighborhood schematic (zero external map API) */}
      <div className="border-border-stone bg-elevated overflow-hidden rounded-[4px] border p-3">
        <svg
          viewBox="0 0 360 210"
          className="bg-canvas h-auto w-full rounded-[2px]"
          role="img"
          aria-label={tBrand('address')}
        >
          {/* Subtle limestone street grid */}
          <path
            d="M0 118 Q130 105 220 135 T360 112"
            stroke="#CFD8CC"
            strokeWidth="12"
            fill="none"
          />
          <path
            d="M155 0 L172 210"
            stroke="#CFD8CC"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M50 45 L310 62"
            stroke="#E8ECE4"
            strokeWidth="6"
            fill="none"
          />
          {/* First Circle roundabout */}
          <circle
            cx="166"
            cy="118"
            r="22"
            fill="#E8ECE4"
            stroke="#2F4F39"
            strokeWidth="2"
          />
          <text
            x="166"
            y="122"
            textAnchor="middle"
            fontSize="10"
            fill="#171F1B"
            fontWeight="600"
          >
            1st Circle
          </text>
          {/* Rainbow St label */}
          <text
            x="265"
            y="108"
            textAnchor="middle"
            fontSize="10"
            fill="#4B5850"
          >
            Rainbow St.
          </text>
          {/* Dar Qaf pin */}
          <circle cx="222" cy="72" r="10" fill="#2F4F39" />
          <circle cx="222" cy="72" r="4" fill="#F4F6F2" />
          <rect x="177" y="36" width="90" height="22" rx="3" fill="#171F1B" />
          <text
            x="222"
            y="50"
            textAnchor="middle"
            fontSize="10"
            fill="#F4F6F2"
            fontWeight="600"
          >
            Dar Qaf • 14
          </text>
        </svg>
      </div>

      <dl className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <MapPin
            className="text-olive mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <div>
            <dt className="text-muted text-xs">{tBrand('neighborhood')}</dt>
            <dd className="text-ink font-medium">{tBrand('address')}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock
            className="text-olive mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            <dt className="text-muted text-xs">{t('hoursLabel')}</dt>
            <dd className="text-ink">{tBrand('hours')}</dd>
            <dd className="text-ink">{tBrand('fridayHours')}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone
            className="text-olive mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <div>
            <dt className="text-muted text-xs">{t('callCta')}</dt>
            <dd>
              <a
                href={CAFE_INFO.phoneHref}
                className="text-ink font-medium underline-offset-4 hover:underline"
              >
                <bdi dir="ltr">{CAFE_INFO.phoneDisplay}</bdi>
              </a>
            </dd>
          </div>
        </div>
      </dl>

      <div className="flex flex-col gap-2.5 pt-2">
        <a
          href={CAFE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: 'secondary' }), 'w-full')}
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>{t('directionsCta')}</span>
        </a>
        <a
          href={`https://wa.me/${CAFE_INFO.whatsappDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t('directWhatsapp')}</span>
        </a>
      </div>
    </aside>
  );
}
