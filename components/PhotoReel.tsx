'use client';

import { useEffect, useRef } from 'react';
import { photos } from '@/content/uphoria';
import { mountReel } from '@/lib/effects/reel';
import Arrows from './Arrows';
import Chapter from './Chapter';
import { TurnLink } from './Turn';

export default function PhotoReel() {
  const reel = useRef<HTMLDivElement>(null);
  useEffect(() => mountReel(reel.current!), []);
  return (
    <>
      <div className="bg redlight" aria-hidden="true" />
      <div className="reel-head wrap rv">
        <h3 className="loud">The story so far.</h3>
        <div className="reel-go">
          <TurnLink className="link" href="/about#past">
            View all photos
          </TurnLink>
          <Arrows row={reel} what="photos" to={(el, dir) => el.scrollLeft + dir * el.clientWidth * 0.75} />
        </div>
      </div>
      <div
        className="reel"
        id="reel"
        ref={reel}
        tabIndex={0}
        role="region"
        aria-label="Photos and artists from earlier editions"
      >
        {photos.map((p) => (
          <Chapter
            key={p.file}
            photo={p}
            sizes={p.width < 600 ? '(max-width: 860px) 220px, 330px' : '(max-width: 860px) 440px, 660px'}
          />
        ))}
      </div>
    </>
  );
}
