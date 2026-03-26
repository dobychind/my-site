import type { Metadata } from 'next';
import { Unbounded, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['700', '900'],
  variable: '--font-syne',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dmitry Dobychin — Fullstack Developer',
  description:
    'Fullstack developer building fast, functional, and unconventional web products. Next.js, TypeScript, Node.js, Python.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={`${unbounded.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: 'dark' }}
    >
      <body>{children}</body>
    </html>
  );
}
