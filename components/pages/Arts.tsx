'use client';

import { useEffect, useRef, useState } from 'react';
import { books } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';
import { mountWheel } from '@/lib/effects/wheel';
import { prefersReducedMotion } from '@/lib/motion';
import { dayLabel, timeRange } from '@/lib/schedule';
import { useDialogs } from '../Dialogs';

/** All nine arts on a wheel. Whichever one faces the visitor has its competitions listed beside it. */
export default function Arts() {
  const { openBook } = useDialogs();
  const run = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  useEffect(() => mountWheel(run.current!, setNow), []);

  // keep the name of the current art in sight in the row of names
  useEffect(() => {
    const row = tabs.current!;
    const tab = row.children[now] as HTMLElement;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
  }, [now]);

  const go = (i: number) => {
    const el = run.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (i / (books.length - 1)) * (el.offsetHeight - innerHeight) });
  };

  return (
    <div className="arts" id="arts" ref={run} style={coverStyle(now)}>
      <div className="arts-stage">
        <div className="arts-tone" aria-hidden="true" />
        <div className="tabs" ref={tabs} role="group" aria-label="Choose an art">
          {books.map((b, i) => (
            <button key={b.id} aria-pressed={i === now} onClick={() => go(i)}>
              {b.title}
            </button>
          ))}
        </div>
        <div className="wrap arts-body">
          <div className="wheel" aria-hidden="true">
            {books.map((b, i) => (
              <div className="tome" key={b.id} style={coverStyle(i)} onClick={() => (i === now ? openBook(i) : go(i))}>
                <span className="tome-face" />
                <span className="tome-art" dangerouslySetInnerHTML={{ __html: coverSvg(b.id) }} />
                <strong>{b.title}</strong>
                <span className="tome-dim" />
              </div>
            ))}
          </div>
          <div className="panels">
            {books.map((b, i) => (
              <article key={b.id} className={i === now ? 'panel on' : 'panel'}>
                <h2>{b.title}</h2>
                <p>{b.line}</p>
                <ul>
                  {b.events.map((e) => (
                    <li key={e.name}>
                      <b>{e.name}</b>
                      <span>{e.about}</span>
                      <time>
                        <i>{dayLabel(e.days)}</i> {timeRange(e.from, e.to)}
                      </time>
                    </li>
                  ))}
                </ul>
                <button className="btn" onClick={() => openBook(i)}>
                  Register for {b.title.toLowerCase()}
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
