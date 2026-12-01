'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';

const SheetOpenContext = React.createContext(false);

export function Sheet({
  open = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>) {
  return (
    <SheetOpenContext.Provider value={open}>
      <DialogPrimitive.Root open={open} {...props} />
    </SheetOpenContext.Provider>
  );
}

export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetPortal = DialogPrimitive.Portal;

interface SheetContentProps extends React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> {
  closeLabel: string;
}

export const SheetContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(({ className, children, closeLabel, onCloseAutoFocus, ...props }, ref) => {
  const open = React.useContext(SheetOpenContext);
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {open ? (
        <SheetPortal forceMount>
          <DialogPrimitive.Overlay forceMount asChild>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-ink/45 fixed inset-0 z-50 backdrop-blur-[2px]"
            />
          </DialogPrimitive.Overlay>

          <DialogPrimitive.Content
            ref={ref}
            forceMount
            asChild
            onCloseAutoFocus={(event) => {
              onCloseAutoFocus?.(event);
              if (!event.defaultPrevented) {
                event.preventDefault();
              }
            }}
            {...props}
          >
            <motion.div
              initial={{ x: hiddenX }}
              animate={{ x: 0 }}
              exit={{ x: hiddenX }}
              transition={{
                duration: 0.72,
                ease: [0.32, 0.72, 0, 1],
              }}
              className={cn(
                'border-border-stone bg-canvas fixed inset-y-0 end-0 z-50 flex h-full w-full max-w-md flex-col border-s p-6 shadow-xl focus:outline-none',
                className
              )}
            >
              {children}
              <DialogPrimitive.Close
                aria-label={closeLabel}
                className="border-border-stone bg-elevated text-ink hover:bg-surface absolute end-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </DialogPrimitive.Close>
            </motion.div>
          </DialogPrimitive.Content>
        </SheetPortal>
      ) : null}
    </AnimatePresence>
  );
});
SheetContent.displayName = DialogPrimitive.Content.displayName;

export function SheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'border-border-stone flex flex-col gap-1 border-b pe-10 pb-4 text-start',
        className
      )}
      {...props}
    />
  );
}

export const SheetTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-display text-ink text-2xl', className)}
    {...props}
  />
));
SheetTitle.displayName = DialogPrimitive.Title.displayName;

export const SheetDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-muted text-sm', className)}
    {...props}
  />
));
SheetDescription.displayName = DialogPrimitive.Description.displayName;
