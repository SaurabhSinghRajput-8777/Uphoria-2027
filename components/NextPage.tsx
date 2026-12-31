'use client';

import { usePathname } from 'next/navigation';
import { books } from '@/content/uphoria';
import { pageAfter } from '@/lib/pages';
import { eventPath } from '@/lib/slug';
import { TurnLink } from './Turn';

/** After a competition comes the next one; after the last, all of them. */
function eventAfter(path: string) {
  const events = books.flatMap((b) => b.events);
  const next = events[events.findIndex((e) => eventPath(e.name) === path) + 1];
  return next ? { href: eventPath(next.name), label: next.name } : { href: '/events', label: 'All events' };
}

/** At the end of a full page: the way to the next one. */
export default function NextPage() {
  const path = usePathname();
  if (path === '/') return null;
  const next = path.startsWith('/events/') ? eventAfter(path) : pageAfter(path);
  return (
    <aside className="onward" aria-label="Next page">
      <TurnLink href={next.href} className="wrap">
        <span>
          <small>Next</small>
          <strong>{next.href === '/' ? 'Back to home' : next.label}</strong>
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12h16M13 5l7 7-7 7" />
        </svg>
      </TurnLink>
    </aside>
  );
}
