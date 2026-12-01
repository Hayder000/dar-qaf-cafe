import { useTranslations } from 'next-intl';

export function DemoBanner() {
  const t = useTranslations('demo');

  return (
    <div
      role="region"
      aria-label={t('badge')}
      className="border-brass-border bg-brass-tint text-ink border-b px-4 py-2 text-xs"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="border-brass/35 bg-elevated text-brass inline-flex items-center rounded-[2px] border px-2 py-0.5 font-medium">
          {t('badge')}
        </span>
        <span className="text-ink/85">{t('banner')}</span>
      </div>
    </div>
  );
}
