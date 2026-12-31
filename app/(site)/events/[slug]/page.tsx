import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EventPage from '@/components/pages/EventPage';
import { eventAt, lineup } from '@/lib/lineup';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => lineup.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = eventAt((await params).slug);
  if (!found) return {};
  const { name, about, date } = found.card;
  return {
    title: `${name} | Uphoria 2027`,
    description: `${name}, ${about.toLowerCase()} at Uphoria 2027. ${date}. Rounds, rules, judging and prizes.`,
  };
}

export default async function Page({ params }: Props) {
  const found = eventAt((await params).slug);
  if (!found) notFound();
  return (
    <main id="main" tabIndex={-1} className="page">
      <EventPage {...found} />
    </main>
  );
}
