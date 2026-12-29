'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import { mountStory } from '@/lib/effects/story';

const PHOTOS = ['stage', 'crowd-24', 'hands-25', 'hangar-26'].map((f) => `/assets/photos/${f}.webp`);
const LEAD = 'This February, step into a world where'; // stands small above the first line
const LINES = [
  'every corner holds something unexpected.',
  'Every stage has a story.',
  'Every moment is worth being present for.',
  'Some stories never end.',
];

/** What Uphoria is, beside a round window. Scrolling opens the window over the whole screen. */
export default function Story() {
  const run = useRef<HTMLElement>(null);
  useEffect(() => mountStory(run.current!, PHOTOS), []);
  return (
    <section className="story" id="story" ref={run}>
      <div className="stage">
        <canvas aria-hidden="true" />
        <div className="wrap opening">
          <div className="hole">
            <Image
              className="ph"
              src={PHOTOS[0]}
              width={880}
              height={880}
              preload
              alt="The Uphoria main stage at night, with the crowd in front"
            />
            <Image className="duo" src="/assets/couple.svg" width={900} height={900} alt="" />
          </div>
          <div className="copy">
            <h1 className="rv loud">The world can wait. This moment can’t.</h1>
            <p className="lead rv">
              Three days of music that moves you, art that inspires you, talent that takes your breath away and moments
              that make you forget everything else.
            </p>
            <dl className="facts rv">
              <div>
                <dt>Days</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>Competitions</dt>
                <dd>50+</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="lines">
          {LINES.map((line, l) => {
            const words = line.split(' ');
            return (
              <p key={line}>
                {!l && <small>{LEAD}</small>}
                {words.map((word, i) => (
                  <span key={i} style={{ '--w': i / words.length } as CSSProperties}>
                    {word}{' '}
                  </span>
                ))}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
