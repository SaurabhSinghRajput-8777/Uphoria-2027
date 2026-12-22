import type { Metadata } from 'next';
import Tour from '@/components/Tour';
import { site } from '@/content/uphoria';
import './tour.css';

export const metadata: Metadata = {
  title: 'Campus tour | Uphoria 2027',
  description: `See Bennett University dressed for Uphoria 2027 in 3D: the gate, the stages, food street and the partner lawn. ${site.dates}.`,
};

export default function TourPage() {
  return <Tour />;
}
