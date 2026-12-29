'use client';

import { useEffect, useRef } from 'react';
import { mountCampus, PLACES } from '@/lib/effects/campus';

/** The whole Bennett campus in the fest's colours. Loads only when the visitor gets close to it. */
export default function CampusModel() {
  const model = useRef<HTMLDivElement>(null);
  useEffect(() => mountCampus(model.current!).stop, []);
  return (
    <div className="model" ref={model} role="img" aria-label="3D model of the Bennett University campus">
      <canvas />
      {PLACES.map((p) => (
        <span key={p.name} className={p.main ? 'pin' : 'pin extra'}>
          {p.name}
        </span>
      ))}
    </div>
  );
}
