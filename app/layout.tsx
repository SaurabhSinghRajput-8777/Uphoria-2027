import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/content/uphoria';
import { TurnProvider } from '@/components/Turn';
import './globals.css';
import './pages.css';

const serif = localFont({
  variable: '--font-serif',
  display: 'swap',
  src: [
    { path: './fonts/instrument-serif.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
});

const sans = localFont({
  variable: '--font-sans',
  display: 'swap',
  src: './fonts/instrument-sans.woff2',
  weight: '400 700',
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title: site.title,
  description:
    'Uphoria 2027, Bennett University’s cultural fest. 14 to 16 February 2027, Greater Noida. Music, dance, theatre, fashion, art, gaming and three nights on the main stage.',
  openGraph: {
    type: 'website',
    title: site.title,
    description: `Bennett University’s cultural fest. ${site.dates}.`,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#40011e' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <TurnProvider>{children}</TurnProvider>
      </body>
    </html>
  );
}
