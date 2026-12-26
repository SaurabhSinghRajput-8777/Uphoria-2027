'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { days } from '@/content/uphoria';
import { HEART } from '@/lib/art/covers';
import { PAGES } from '@/lib/effects/book';
import { mountShards } from '@/lib/effects/shards';
import { useDialogs } from './Dialogs';

const TICKER = [
  'Music',
  'Dance',
  'Theatre',
  'Poetry',
  'Fashion',
  'Fine arts',
  'Film',
  'Gaming',
  'Comedy',
  'Star nights',
  'Nukkad natak',
  'Mehfil',
];

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      {[0, 1, 2].map((copy) => (
        <div key={copy}>
          {TICKER.flatMap((name) => [
            <span key={name}>{name}</span>,
            <svg key={`${name}-heart`} viewBox="-7 -7 14 11">
              <path d={HEART} />
            </svg>,
          ])}
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const { openDay } = useDialogs();

  useEffect(() => {
    return mountShards(section.current!, canvas.current!, (act) => (section.current!.dataset.act = act));
  }, []);

  return (
    <section className="hero" id="top" ref={section}>
      <h1 className="sr">Uphoria 2027, Bennett University. Some Stories Never End.</h1>
      <canvas id="shards" ref={canvas} aria-hidden="true" />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="nojs" src="/assets/logo-white.webp" alt="Uphoria 2027" />
      </noscript>
      <div className="loader" aria-hidden="true">
        <span className="leaf left" />
        <span className="leaf of-girl" />
        {PAGES.map((who, i) => (
          <span key={who} className={`leaf flip of-${who}`} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>
      <div className="caption">
        <svg className="line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 2Q500 74 1000 2" />
        </svg>
        <div className="dates">
          {days.map((d, i) => (
            <button
              key={d.date}
              style={{ '--i': i } as CSSProperties}
              onClick={() => openDay(i)}
              aria-label={`${d.day} ${d.date} February 2027. See the schedule`}
            >
              <span>
                <svg viewBox="-7 -7.5 14 11.5" aria-hidden="true">
                  <path d={HEART} />
                </svg>
                <span className="sheet">
                  {d.day}
                  <b>{d.date}</b>
                </span>
              </span>
            </button>
          ))}
        </div>
        <p className="when">February 2027</p>
      </div>
      <Ticker />
    </section>
  );
}
