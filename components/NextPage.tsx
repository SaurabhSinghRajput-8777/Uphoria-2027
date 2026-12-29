'use client';

import { usePathname } from 'next/navigation';
import { pageAfter } from '@/lib/pages';
import { TurnLink } from './Turn';

/** At the end of a full page: the way to the next one. */
export default function NextPage() {
  const path = usePathname();
  if (path === '/') return null;
  const next = pageAfter(path);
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
