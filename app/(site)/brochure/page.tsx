import type { Metadata } from 'next';
import BrochurePage from '@/components/pages/BrochurePage';

export const metadata: Metadata = {
  title: 'Campus and brochure | Uphoria 2027',
  description: 'See the campus in 3D, take the tour and read the Uphoria 2027 brochure.',
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <BrochurePage />
    </main>
  );
}
