'use client';

import { days, site } from '@/content/uphoria';
import { useDialogs } from './Dialogs';

/** The three fest days. Each opens its schedule. */
export function FestDays() {
  const { openDay } = useDialogs();
  return (
    <p className="enddates">
      {days.map((d, i) => (
        <button
          key={d.date}
          onClick={() => openDay(i)}
          aria-label={`${d.day} ${d.date} February 2027. See the schedule`}
        >
          {d.date}
        </button>
      ))}
      <span>February 2027</span>
    </p>
  );
}

export function FooterLinks() {
  const { openNote } = useDialogs();
  const links = [
    ['Directions', site.maps],
    ['Instagram', site.instagram],
    ['LinkedIn', site.linkedin],
  ];
  return (
    <nav className="endlinks" aria-label="Footer">
      {links.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ))}
      {site.registerUrl ? (
        <a href={site.registerUrl} target="_blank" rel="noopener">
          Your story
        </a>
      ) : (
        <button
          onClick={() => openNote('Your story starts soon', 'Registrations open soon. Follow Uphoria to hear first.')}
        >
          Your story
        </button>
      )}
    </nav>
  );
}
