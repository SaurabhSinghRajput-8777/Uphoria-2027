'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** The two round buttons beside a row that scrolls sideways. `to` says where a press takes the row. */
export default function Arrows({
  row,
  what,
  to,
}: {
  row: React.RefObject<HTMLElement | null>;
  what: string;
  to: (el: HTMLElement, dir: 1 | -1) => number;
}) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current!;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, [row]);

  const slide = (dir: 1 | -1) => {
    const el = row.current!;
    el.dispatchEvent(new Event('hold'));
    el.scrollTo({ left: to(el, dir), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <div className="arrows">
      <button aria-label={`Previous ${what}`} disabled={edge.start} onClick={() => slide(-1)}>
        <svg viewBox="0 0 24 24">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button aria-label={`More ${what}`} disabled={edge.end} onClick={() => slide(1)}>
        <svg viewBox="0 0 24 24">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
