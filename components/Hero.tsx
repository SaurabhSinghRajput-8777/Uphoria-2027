'use client';

import { useEffect, useRef } from 'react';
import { days } from '@/content/uphoria';
import { HEART } from '@/lib/art/covers';
import { mountShards } from '@/lib/effects/shards';
import { RegisterButton } from './Dialogs';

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

  useEffect(() => mountShards(section.current!, canvas.current!), []);

  return (
    <section className="hero" id="top" ref={section}>
      <h1 className="sr">Uphoria 2027, Bennett University. Some Stories Never End.</h1>
      <canvas id="shards" ref={canvas} aria-hidden="true" />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="nojs" src="/assets/logo-white.webp" alt="Uphoria 2027" />
      </noscript>
      <div className="caption">
        <p className="dates">
          {days.map((d) => (
            <span key={d.date}>
              <b>{d.date}</b>
              {d.day}
            </span>
          ))}
        </p>
        <p className="when">
          <b>February 2027</b>
          Bennett University, Greater Noida
        </p>
        <div className="acts">
          <RegisterButton />
          <a className="link" href="#events">
            See the events
          </a>
        </div>
      </div>
      <Ticker />
    </section>
  );
}
