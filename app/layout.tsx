import type { Metadata } from 'next';
import { Nunito, Quicksand } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

const quicksand = Quicksand({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-quicksand',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zıt Anlamlı Kelimeler Dünyası',
  description:
    'Çocuklar için animasyonlu, sesli ve eğlenceli Türkçe zıt anlamlı kelimeler öğrenme ve oyun uygulaması.',
  openGraph: {
    title: 'Zıt Anlamlı Kelimeler Dünyası',
    description:
      'Çocuklar için animasyonlu, sesli ve eğlenceli Türkçe zıt anlamlı kelimeler öğrenme ve oyun uygulaması.',
    type: 'website',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zıt Anlamlı Kelimeler Dünyası',
    description:
      'Çocuklar için animasyonlu, sesli ve eğlenceli Türkçe zıt anlamlı kelimeler öğrenme ve oyun uygulaması.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${nunito.variable} ${quicksand.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F5F8FC] text-slate-800 antialiased selection:bg-sky-200 selection:text-slate-900"
      >
        {children}
      </body>
    </html>
  );
}
