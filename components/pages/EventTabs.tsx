'use client';

import { useRef, useState } from 'react';

/** The parts of an event's page, one at a time. The arrow keys move between their names. */
export default function EventTabs({ parts }: { parts: { title: string; body: React.ReactNode }[] }) {
  const [now, setNow] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setNow(i);
    const tab = row.current!.children[i] as HTMLElement;
    tab.focus({ preventScroll: true });
    row.current!.scrollTo({ left: tab.offsetLeft - (row.current!.clientWidth - tab.offsetWidth) / 2 });
  };
  const onKey = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: parts.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go((to + parts.length) % parts.length);
  };
  return (
    <div className="folio">
      <div className="tabs" role="tablist" aria-label="About this competition" ref={row} onKeyDown={onKey}>
        {parts.map(({ title }, i) => (
          <button
            key={title}
            role="tab"
            id={`tab-${i}`}
            aria-controls={`part-${i}`}
            aria-selected={i === now}
            tabIndex={i === now ? 0 : -1}
            onClick={() => go(i)}
          >
            {title}
          </button>
        ))}
      </div>
      {parts.map(({ title, body }, i) => (
        <div
          key={title}
          className="part"
          role="tabpanel"
          id={`part-${i}`}
          aria-labelledby={`tab-${i}`}
          hidden={i !== now}
          tabIndex={0}
        >
          {body}
        </div>
      ))}
    </div>
  );
}
