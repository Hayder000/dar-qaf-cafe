import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-ink text-4xl">404</h1>
      <p className="text-muted text-base">
        الصفحة المطلوبة غير موجودة | Page not found
      </p>
      <div className="flex gap-3">
        <Link
          href="/ar/"
          className="bg-olive rounded-[4px] px-4 py-2 text-sm font-medium text-white"
        >
          الرئيسية (العربية)
        </Link>
        <Link
          href="/en/"
          className="border-border-stone bg-elevated text-ink rounded-[4px] border px-4 py-2 text-sm font-medium"
        >
          Home (English)
        </Link>
      </div>
    </main>
  );
}
