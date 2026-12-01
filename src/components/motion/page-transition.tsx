'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { usePathname } from '@/i18n/navigation';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = React.useRef(true);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const startY = window.scrollY;
    if (startY <= 0) {
      return;
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      window.scrollTo(0, 0);
      return;
    }

    let rafId = 0;
    let cancelled = false;
    const duration = 480;
    const startTime = performance.now();

    const cancelOnUserScroll = () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };

    window.addEventListener('wheel', cancelOnUserScroll, {
      passive: true,
      once: true,
    });
    window.addEventListener('touchstart', cancelOnUserScroll, {
      passive: true,
      once: true,
    });

    const step = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out that lands cleanly at 0
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, Math.round(startY * (1 - eased)));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, 0);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
    };
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
