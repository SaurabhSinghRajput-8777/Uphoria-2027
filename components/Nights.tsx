'use client';

import { useEffect, useRef } from 'react';
import { days } from '@/content/uphoria';
import { mountSand } from '@/lib/effects/sand';
import { DayButton } from './Dialogs';

// the sand on each card: its colour in the middle and at the rim
const SAND: [number[], number[]][] = [
  [
    [1, 0.95, 0.93],
    [1, 0.62, 0.6],
  ],
  [
    [1, 0.85, 0.6],
    [0.97, 0.47, 0.15],
  ],
  [
    [1, 0.97, 0.9],
    [1, 0.78, 0.42],
  ],
];

/** One card for each night. Sand spells the date and reacts to the pointer. */
export default function Nights() {
  const row = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const all = [...row.current!.querySelectorAll('canvas')].map((c, i) => mountSand(c, i, days[i].date, SAND[i]));
    return () => all.forEach((p) => p.stop());
  }, []);

  return (
    <div className="nights" id="nights">
      <div className="hold">
        <div className="wrap nights-head">
          <h2 className="rv loud">February won’t be the same.</h2>
          <p className="rv">
            Three nights of madness. Three distinct energies. One stage that brings it all together.
            <br />
            Get ready. The lineup is about to change everything.
          </p>
        </div>
        <ol className="plates" ref={row}>
          {days.map((d, i) => (
            <li key={d.day} className="plate">
              <canvas aria-hidden="true" />
              <b aria-hidden="true">{d.date}</b>
              <h3>
                {d.day} <span>{d.date} February</span>
              </h3>
              <DayButton day={i} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
