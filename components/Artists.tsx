'use client';

import { useEffect, useRef } from 'react';
import { artists, site } from '@/content/uphoria';
import { mountCurtain } from '@/lib/effects/curtain';

/** The artist reveal: a curtain that opens on one artist after another. */
export default function Artists() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountCurtain(canvas.current!), []);
  return (
    <section className="artists" id="artists">
      <div className="theatre">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="wrap artists-head">
          <h2 className="rv">Six artists, one main stage</h2>
          <p className="rv">
            They’re already standing behind the curtain. Names coming soon.{' '}
            <a href={site.instagram} target="_blank" rel="noopener">
              Follow the reveal
            </a>
          </p>
        </div>
        <ol>
          {artists.map((artist, i) => (
            <li key={i}>
              <b>{i + 1}</b>
              <span className={artist.name ? undefined : 'sr'}>{artist.name || 'Artist to be announced'}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
