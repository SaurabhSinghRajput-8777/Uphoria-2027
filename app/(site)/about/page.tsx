import type { Metadata } from 'next';
import AboutPage from '@/components/pages/AboutPage';

export const metadata: Metadata = {
  title: 'About | Uphoria 2027',
  description: 'What Uphoria is, and photos from earlier years.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About | Uphoria 2027',
    description: 'What Uphoria is, and photos from earlier years.',
    url: '/about',
  },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <AboutPage />
    </main>
  );
}
