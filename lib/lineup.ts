import { books, type Book, type FestEvent } from '@/content/uphoria';
import { eventDetails } from '@/content/event-details';
import { dayLabel, timeRange } from './schedule';
import { slugOf } from './slug';

/** What a card in the list of events shows. */
export type Card = {
  slug: string;
  name: string;
  about: string;
  art: number;
  /** which of the logo's colours the card has */
  hue: number;
  id: Book['id'];
  days: number[];
  date: string;
  team: string;
  fee: string;
  /** all the prizes together */
  pool: string;
  register?: string;
};

const cardOf = (e: FestEvent, id: Book['id'], art: number, hue: number): Card => {
  const slug = slugOf(e.name);
  const { fee, team, prizes } = eventDetails[slug];
  return {
    ...{ slug, art, hue, id, fee },
    name: e.name,
    about: e.about,
    days: e.days,
    date: dayLabel(e.days),
    team: team.replace(/ \(.+\)$/, ''),
    pool: `₹${prizes.reduce((sum, p) => sum + Number(p.prize.replace(/\D/g, '')), 0).toLocaleString('en-IN')}`,
    register: e.register,
  };
};

/** Every competition, art by art. Only for the server: it reads all the rules. */
export const lineup: Card[] = books.flatMap((b, art) => b.events.map((e, i) => cardOf(e, b.id, art, art + i * 2)));

/** The same cards with the arts taking turns, so that the list starts with one of each. */
export const mixed: Card[] = [0, 1, 2, 3, 4, 5].flatMap((turn) =>
  books.flatMap((b, art) => lineup.filter((c) => c.art === art).slice(turn, turn + 1)),
);

/** Everything about one competition, or nothing if there is no such address. */
export function eventAt(slug: string) {
  const card = lineup.find((c) => c.slug === slug);
  if (!card) return;
  const book = books[card.art];
  const event = book.events.find((e) => e.name === card.name)!;
  return {
    card,
    book,
    detail: eventDetails[slug],
    time: timeRange(event.from, event.to),
    others: lineup.filter((c) => c.art === card.art && c !== card),
  };
}
