import type { Metadata } from 'next';
import StayPage from '@/components/pages/StayPage';

export const metadata: Metadata = {
  title: 'Accommodation | Uphoria 2027',
  description: 'Off-campus accommodation for Uphoria 2027: ₹1,200 per day, with a shuttle to campus.',
  alternates: { canonical: '/stay' },
  openGraph: {
    title: 'Accommodation | Uphoria 2027',
    description: 'Off-campus accommodation for Uphoria 2027: ₹1,200 per day, with a shuttle to campus.',
    url: '/stay',
  },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <StayPage />
    </main>
  );
}
