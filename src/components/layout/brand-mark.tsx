import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 40"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-8 shrink-0', className)}
    >
      {/* Amman limestone arch silhouette */}
      <path
        d="M4 37V17C4 9.268 10.268 3 18 3C25.732 3 32 9.268 32 17V37"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M2 37H34" stroke="currentColor" strokeWidth="1.75" />
      {/* Inner Qaf bowl & two diacritic points */}
      <circle cx="15" cy="14" r="1.6" fill="currentColor" />
      <circle cx="21" cy="14" r="1.6" fill="currentColor" />
      <path
        d="M12.5 22.5C12.5 19.462 14.962 17 18 17C21.038 17 23.5 19.462 23.5 22.5C23.5 26.5 20.5 30 16.5 30C14 30 12.2 28.4 11.5 26.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
