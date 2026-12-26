'use client';

import { useEffect, useRef, useState } from 'react';
import { days } from '@/content/uphoria';
import { mountSand } from '@/lib/effects/sand';
import { prefersReducedMotion } from '@/lib/motion';
import { startTime } from '@/lib/schedule';
import { DayButton } from './Dialogs';

const STAY = 3000; // milliseconds each act keeps its figure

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

/** On phones the section is taller than its cards, which stay put meanwhile (see .hold in globals.css). */
const locks = (section: HTMLElement) => section.offsetHeight > section.firstElementChild!.clientHeight + 60;

/** One card for each night. Sand spells the date, then every act shakes it into a figure of its own. */
export default function Nights() {
  const section = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLOListElement>(null);
  const plates = useRef<ReturnType<typeof mountSand>[]>([]);
  const [turn, setTurn] = useState({ card: 0, act: -1 }); // act -1: the date
  const [held, setHeld] = useState(false); // someone is on a card, so it keeps the turn
  const [chosen, setChosen] = useState(false); // someone picked an act, so its figure stays
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const all = [...row.current!.querySelectorAll('canvas')].map((c, i) => mountSand(c, i, days[i].date, SAND[i]));
    plates.current = all;
    return () => all.forEach((p) => p.stop());
  }, []);
  useEffect(() => {
    plates.current.forEach((p, i) => p.show(i === turn.card ? turn.act + 1 : 0));
  }, [turn]);

  useEffect(() => {
    const list = row.current!;
    const io = new IntersectionObserver((e) => setSeen(e[e.length - 1].isIntersecting), { threshold: 0.4 });
    io.observe(list);
    // on a phone the cards stay on screen for a while, and scrolling hands the turn from day to day
    const box = section.current!;
    let last = -1;
    const scrolled = () => {
      if (!locks(box)) return;
      const spare = box.offsetHeight - innerHeight;
      const part = -box.getBoundingClientRect().top / spare;
      const card = Math.max(0, Math.min(days.length - 1, Math.floor(part * days.length)));
      if (part < 0 || part > 1 || card === last) return;
      last = card;
      setChosen(false);
      setTurn((t) => (t.card === card ? t : { card, act: 0 }));
    };
    addEventListener('scroll', scrolled, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener('scroll', scrolled);
    };
  }, []);

  useEffect(() => {
    if (!seen || chosen || prefersReducedMotion()) return;
    const id = setTimeout(() => {
      const stays = held || locks(section.current!);
      setTurn(({ card, act }) =>
        act + 1 < days[card].night.length
          ? { card, act: act + 1 }
          : { card: stays ? card : (card + 1) % days.length, act: -1 },
      );
    }, STAY);
    return () => clearTimeout(id);
  }, [seen, held, chosen, turn]);

  const pick = (card: number, act: number) => {
    setTurn({ card, act });
    setChosen(true);
  };

  return (
    <div className="nights" id="nights" ref={section}>
      <div className="hold">
        <div className="wrap nights-head">
          <h2 className="rv">Three nights on the main stage</h2>
          <p className="rv">Every act shakes the sand into a shape of its own.</p>
        </div>
        <ol className="plates" ref={row}>
          {days.map((d, i) => (
            <li
              key={d.day}
              className={turn.card === i ? 'plate on' : 'plate'}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return;
                setHeld(true);
                setTurn((t) => (t.card === i ? t : { card: i, act: 0 }));
              }}
              onPointerLeave={() => {
                setHeld(false);
                setChosen(false);
              }}
            >
              <canvas aria-hidden="true" />
              <b aria-hidden="true">{d.date}</b>
              <h3>
                {d.day} <span>{d.date} February</span>
              </h3>
              <ul>
                {d.night.map((n, k) => (
                  <li key={n.from}>
                    <button
                      aria-pressed={turn.card === i && turn.act === k}
                      onClick={() => pick(i, k)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i, k)}
                      onPointerLeave={(e) => e.pointerType === 'mouse' && setChosen(false)}
                    >
                      <span>{startTime(n.from)}</span>
                      {n.name === 'Artist' ? d.artist || 'Artist, soon to be revealed' : n.name}
                    </button>
                  </li>
                ))}
              </ul>
              <DayButton day={i} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
