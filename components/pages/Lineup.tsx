'use client';

import { useState } from 'react';
import { books, days } from '@/content/uphoria';
import type { Card } from '@/lib/lineup';
import EventCard from './EventCard';

const FIRST = 12; // cards before "Show all"

/** All competitions as cards, to be narrowed down by art and by day. */
export default function Lineup({ cards }: { cards: Card[] }) {
  const [art, setArt] = useState(-1);
  const [day, setDay] = useState(-1);
  const [all, setAll] = useState(false);
  const fits = (c: Card) => (art < 0 || c.art === art) && (day < 0 || c.days.includes(day));
  const found = cards.filter(fits);
  const shown = new Set(all || art >= 0 || day >= 0 ? found : found.slice(0, FIRST));

  return (
    <div className="lineup" id="lineup">
      <div className="picks">
        <div className="tabs" role="group" aria-label="Choose an art">
          {['All', ...books.map((b) => b.title)].map((title, i) => (
            <button key={title} aria-pressed={art === i - 1} onClick={() => setArt(i - 1)}>
              {title}
            </button>
          ))}
        </div>
        <div className="tabs" role="group" aria-label="Choose a day">
          {['Any day', ...days.map((d) => `${d.date} Feb`)].map((title, i) => (
            <button key={title} aria-pressed={day === i - 1} onClick={() => setDay(i - 1)}>
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="wrap">
        <p className="tally" role="status">
          {found.length === 1 ? '1 competition' : `${found.length} competitions`}
        </p>
        <ul className="acts">
          {cards.map((c) => (
            <EventCard key={c.slug} card={c} hidden={!shown.has(c)} />
          ))}
        </ul>
        {!found.length && (
          <p className="nothing">Nothing in {books[art].title.toLowerCase()} on this day. Try another day.</p>
        )}
        {shown.size < found.length && (
          <div className="acts-more">
            <button className="btn" onClick={() => setAll(true)}>
              Show all {found.length}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
