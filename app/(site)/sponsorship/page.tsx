import type { Metadata } from 'next';
import SponsorshipPage from '@/components/pages/SponsorshipPage';

export const metadata: Metadata = {
  title: 'Sponsorship | Uphoria 2027',
  description:
    'Make your brand part of Uphoria 2027: title, night, event, campus stall, hospitality and media partners.',
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <SponsorshipPage />
    </main>
  );
}
