'use client';

import { useEffect, useRef } from 'react';
import { photos } from '@/content/uphoria';
import { mountWall } from '@/lib/effects/wall';
import Chapter from '../Chapter';

export default function PhotoWall() {
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => mountWall(wall.current!), []);
  return (
    <section className="chapters-past">
      <div className="bg redlight" aria-hidden="true" />
      <div className="wrap past-head" id="past">
        <h2 className="rv loud">The story so far.</h2>
        <p className="rv">Drag to look around.</p>
      </div>
      <div className="wall" ref={wall} tabIndex={0} role="region" aria-label="Photos and artists from earlier editions">
        <div className="drum">
          {photos.map((p) => (
            <Chapter
              key={p.file}
              photo={p}
              style={{ aspectRatio: `${p.width} / 700` }}
              sizes="(max-width: 860px) 420px, 720px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
