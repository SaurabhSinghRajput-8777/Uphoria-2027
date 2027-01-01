import { books, days, site, university } from '@/content/uphoria';
import { eventAt } from './lineup';

const rawHost =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.CF_PAGES_URL;

export const SITE_URL = (
  rawHost ? (rawHost.startsWith('http') ? rawHost : `https://${rawHost}`) : 'https://uphoria.co.in'
).replace(/\/+$/, '');

export const safeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const venueNode = {
  '@type': 'Place',
  '@id': `${SITE_URL}/#venue`,
  name: 'Bennett University',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot Nos 8-11, TechZone II',
    addressLocality: 'Greater Noida',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201310',
    addressCountry: 'IN',
  },
};

const organizerNode = {
  '@type': 'EducationalOrganization',
  '@id': `${SITE_URL}/#organizer`,
  name: 'Bennett University',
  url: university.url,
  email: university.email,
  telephone: university.phones[0],
  sameAs: [site.instagram, site.linkedin],
  address: venueNode.address,
};

export const siteGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    organizerNode,
    venueNode,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Uphoria 2027',
      alternateName: ['Bennett University Uphoria 2027', 'Uphoria 2027: Some Stories Never End'],
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organizer` },
    },
  ],
};

export const festivalJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Festival',
  '@id': `${SITE_URL}/#festival`,
  name: 'Uphoria 2027: Some Stories Never End',
  alternateName: ['Uphoria 2027', 'Bennett University Cultural Fest 2027', 'Uphoria BU 2027'],
  description:
    'Uphoria 2027 is Bennett University’s annual inter-college cultural fest held from 14 to 16 February 2027 in Greater Noida, featuring competitions across music, dance, theatre, fashion, literary arts, fine arts, film & photography, gaming, comedy, and three pro nights on the main stage.',
  url: SITE_URL,
  startDate: site.opens,
  endDate: site.closes,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  isAccessibleForFree: false,
  image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}/assets/logo-white.webp`],
  location: { '@id': `${SITE_URL}/#venue` },
  organizer: { '@id': `${SITE_URL}/#organizer` },
  offers: {
    '@type': 'Offer',
    url: site.registerUrl,
    availability: 'https://schema.org/InStock',
    validFrom: '2026-12-01T00:00:00+05:30',
  },
};

const isoForDay = (dayIndex: number, hhmm: string, fallback: string) => {
  const date = days[dayIndex]?.date ?? '14';
  const time = hhmm || fallback;
  return `2027-02-${date.padStart(2, '0')}T${time}:00+05:30`;
};

export function eventJsonLd(slug: string) {
  const found = eventAt(slug);
  if (!found) return null;
  const { card, book, detail } = found;
  const event = books[card.art].events.find((e) => e.name === card.name)!;
  const firstDay = event.days[0] ?? 0;
  const lastDay = event.days[event.days.length - 1] ?? firstDay;
  const priceNumber = Number(detail.fee.replace(/\D/g, ''));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Events', item: `${SITE_URL}/events` },
          { '@type': 'ListItem', position: 3, name: card.name, item: `${SITE_URL}/events/${slug}` },
        ],
      },
      {
        '@type': 'Event',
        name: `${card.name} — Uphoria 2027`,
        description: detail.about[0] || `${card.name} (${card.about}) in ${book.title} at Uphoria 2027, Bennett University.`,
        url: `${SITE_URL}/events/${slug}`,
        startDate: isoForDay(firstDay, event.from, '09:00'),
        endDate: isoForDay(lastDay, event.to, '18:00'),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        image: `${SITE_URL}/opengraph-image.jpg`,
        location: {
          '@type': 'Place',
          name: `${event.venue}, Bennett University`,
          address: venueNode.address,
        },
        organizer: { '@id': `${SITE_URL}/#organizer` },
        superEvent: { '@id': `${SITE_URL}/#festival` },
        offers: {
          '@type': 'Offer',
          url: card.register || site.registerUrl,
          price: Number.isFinite(priceNumber) ? priceNumber : 0,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
      },
    ],
  };
}
