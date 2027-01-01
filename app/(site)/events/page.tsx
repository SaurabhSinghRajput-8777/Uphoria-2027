import type { Metadata } from 'next';
import EventsPage from '@/components/pages/EventsPage';

export const metadata: Metadata = {
  title: 'Events | Uphoria 2027',
  description: 'Every competition at Uphoria 2027, and the three nights on the main stage.',
  alternates: { canonical: '/events' },
  openGraph: {
    title: 'Events | Uphoria 2027',
    description: 'Every competition at Uphoria 2027, and the three nights on the main stage.',
    url: '/events',
  },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <EventsPage />
    </main>
  );
}
