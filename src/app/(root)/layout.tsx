import type { Metadata } from 'next';
import '@/app/globals.css';
import { fontVariables } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'دار قاف | Dar Qaf, Jabal Amman',
  description:
    'محمصة ومقهى مختص في جبل عمّان | Specialty Café & Micro-Roastery in Jabal Amman',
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
