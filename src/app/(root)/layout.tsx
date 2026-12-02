import type { Metadata } from 'next';
import '@/app/globals.css';
import { fontVariables } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'دار قاف | Dar Qaf, Jabal Amman',
  description:
    'محمصة ومقهى مختص في جبل عمّان | Specialty Café & Micro-Roastery in Jabal Amman',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export default function RootEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body className="bg-canvas text-ink min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
