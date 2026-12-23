'use client';

import { useEffect, useRef } from 'react';
import { days } from '@/content/uphoria';
import { HEART } from '@/lib/art/covers';
import { mountShards } from '@/lib/effects/shards';
import { RegisterButton, useDialogs } from './Dialogs';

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
    // when the broken words land on the line, the line and its pages bounce
    const jolt = () => {
      section.current!.querySelectorAll('.dates button').forEach((page, i) => {
        const r = [7, -5, -8][i];
        page.animate(
          {
            transform: [
              'none',
              `translateY(12px) rotate(${r}deg)`,
              `translateY(-5px) rotate(${-r * 0.7}deg)`,
              `translateY(2px) rotate(${r * 0.3}deg)`,
              'none',
            ],
          },
          { duration: 1500, easing: 'ease-in-out' },
        );
      });
      section
        .current!.querySelector('.line')!
        .animate(
          { transform: ['none', 'scaleY(1.45)', 'scaleY(.85)', 'scaleY(1.08)', 'none'] },
          { duration: 1500, easing: 'ease-in-out' },
        );
    };
    return mountShards(section.current!, canvas.current!, jolt);
  }, []);

  return (
    <section className="hero" id="top" ref={section}>
      <h1 className="sr">Uphoria 2027, Bennett University. Some Stories Never End.</h1>
      <canvas id="shards" ref={canvas} aria-hidden="true" />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="nojs" src="/assets/logo-white.webp" alt="Uphoria 2027" />
      </noscript>
      <div className="caption">
        <svg className="line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 2Q500 74 1000 2" />
        </svg>
        <p className="when">
          <b>February 2027</b>
          Bennett University, Greater Noida
        </p>
        <div className="dates">
          {days.map((d, i) => (
            <button
              key={d.date}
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
