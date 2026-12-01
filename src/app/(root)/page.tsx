'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RootRedirectPage() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace('/ar/');
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <meta httpEquiv="refresh" content="0;url=/ar/" />
      <p className="font-display text-ink text-2xl">دار قاف، جبل عمّان</p>
      <p className="text-muted text-sm">جارٍ التوجيه إلى النسخة العربية...</p>
      <div className="flex gap-3">
        <Link
          href="/ar/"
          className="bg-olive rounded-[4px] px-4 py-2 text-sm font-medium text-white"
        >
          العربية
        </Link>
        <Link
          href="/en/"
          className="border-border-stone bg-elevated text-ink rounded-[4px] border px-4 py-2 text-sm font-medium"
        >
          English
        </Link>
      </div>
    </main>
  );
}
