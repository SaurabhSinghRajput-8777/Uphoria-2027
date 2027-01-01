import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EventPage from '@/components/pages/EventPage';
import { eventAt, lineup } from '@/lib/lineup';
import { eventJsonLd, safeJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => lineup.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = eventAt(slug);
  if (!found) return {};
  const { name, about, date } = found.card;
  const description = `${name}, ${about.toLowerCase()} at Uphoria 2027. ${date}. Rounds, rules, judging and prizes.`;
  return {
    title: `${name} | Uphoria 2027`,
    description,
    alternates: { canonical: `/events/${slug}` },
    openGraph: {
      title: `${name} | Uphoria 2027`,
      description,
      url: `/events/${slug}`,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const found = eventAt(slug);
  if (!found) notFound();
  const schema = eventJsonLd(slug);
  return (
    <main id="main" tabIndex={-1} className="page">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />}
      <EventPage {...found} />
    </main>
  );
}
