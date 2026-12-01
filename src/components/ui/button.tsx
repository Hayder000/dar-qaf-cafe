import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:pointer-events-none disabled:opacity-45 cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-olive text-white hover:bg-olive-hover',
        secondary:
          'border border-border-stone bg-elevated text-ink hover:bg-surface',
        outline:
          'border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-surface/60',
        ghost: 'bg-transparent text-ink hover:bg-surface',
        ink: 'bg-ink text-canvas hover:bg-ink/90',
      },
      size: {
        default: 'min-h-[44px] px-5 py-2.5 text-sm',
        sm: 'min-h-[40px] px-3.5 py-2 text-xs',
        lg: 'min-h-[48px] px-6 py-3 text-base',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
