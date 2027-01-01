import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/content/uphoria';
import { TurnProvider } from '@/components/Turn';
import { safeJsonLd, siteGraphJsonLd, SITE_URL } from '@/lib/seo';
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: site.title,
  description:
    'Uphoria 2027, Bennett University’s cultural fest. 14 to 16 February 2027, Greater Noida. Music, dance, theatre, fashion, art, gaming and three nights on the main stage.',
  keywords: [
    'Uphoria 2027',
    'Uphoria Bennett University',
    'Bennett University cultural fest',
    'Bennett University fest 2027',
    'Uphoria Greater Noida',
    'Some Stories Never End',
    'Delhi NCR college fest 2027',
    'Uphoria competitions registration',
  ],
  authors: [{ name: 'Bennett University' }],
  creator: 'Bennett University',
  publisher: 'Bennett University',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Uphoria 2027',
    url: '/',
    title: site.title,
    description: `Bennett University’s cultural fest. ${site.dates}.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: `Bennett University’s cultural fest. ${site.dates}.`,
  },
};

export const viewport: Viewport = { themeColor: '#40011e' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(siteGraphJsonLd) }} />
        <TurnProvider>{children}</TurnProvider>
      </body>
    </html>
  );
}
