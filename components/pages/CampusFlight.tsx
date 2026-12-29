'use client';

import { useEffect, useRef, useState } from 'react';
import { mountCampus, PLACES } from '@/lib/effects/campus';
import { ease, mountPin } from '@/lib/effects/pin';
import { prefersReducedMotion } from '@/lib/motion';
import { TurnLink } from '../Turn';

/** The whole Bennett campus in the fest's colours. Scrolling flies from place to place; dragging turns it. */
export default function CampusFlight({ children }: { children: React.ReactNode }) {
  const run = useRef<HTMLDivElement>(null);
  const model = useRef<HTMLDivElement>(null);
  const flight = useRef<ReturnType<typeof mountCampus>>(null);
  const stops = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState(0); // 0: the whole campus
  useEffect(() => {
    const campus = (flight.current = mountCampus(model.current!));
    let shown = 0;
    const stop = mountPin(run.current!, (p) => {
      const f = p * (PLACES.length + 0.35);
      const i = Math.floor(f);
      campus.fly(Math.min(PLACES.length, i + ease(f - i, 0.25, 0.85)));
      const now = Math.min(PLACES.length, Math.floor(f + 0.4));
      if (now !== shown) setPlace((shown = now));
    });
    return () => {
      stop();
      campus.stop();
    };
  }, []);
  // keep the name of the place in sight in the row of names
  useEffect(() => {
    if (!place) return;
    const row = stops.current!;
    const name = row.children[place - 1] as HTMLElement;
    const left = name.offsetLeft - (row.clientWidth - name.offsetWidth) / 2;
    row.scrollTo({ left, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  }, [place]);

  const go = (i: number) => {
    // without motion the section is only as tall as the screen, so there is nothing to scroll through
    if (prefersReducedMotion()) {
      flight.current?.fly(i);
      return setPlace(i);
    }
    const el = run.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i ? i + 0.05 : 0) / (PLACES.length + 0.35)) * (el.offsetHeight - innerHeight) });
  };
  return (
    <div className="campus" ref={run}>
      <div className={place ? 'campus-stage flying' : 'campus-stage'}>
        <div className="model" ref={model} role="img" aria-label="3D model of the Bennett University campus">
          <canvas />
          {PLACES.map((p, i) => (
            <span key={p.name} className={`pin${p.main ? '' : ' extra'}${i + 1 === place ? ' on' : ''}`}>
              {p.name}
            </span>
          ))}
        </div>
        <div className="wrap">{children}</div>
        <div className="wrap stops" ref={stops} role="group" aria-label="Fly to a place">
          {PLACES.map((p, i) => (
            <button key={p.name} aria-pressed={i + 1 === place} onClick={() => go(i + 1)}>
              {p.name}
            </button>
          ))}
          <TurnLink className="btn dark" href="/tour">
            Start the tour
          </TurnLink>
        </div>
      </div>
    </div>
  );
}
