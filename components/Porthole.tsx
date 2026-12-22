'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Round window onto the main stage. The photo and the couple shift against each other with the mouse. */
export default function Porthole() {
  const port = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      port.current?.style.setProperty('--px', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      port.current?.style.setProperty('--py', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => removeEventListener('pointermove', onMove);
  }, []);
  return (
    <figure className="port" ref={port}>
      <div className="disc">
        <Image
          className="ph"
          src="/assets/photos/stage.webp"
          width={900}
          height={900}
          quality={88}
          sizes="(max-width: 860px) 90vw, 50vw"
          alt="The Uphoria 2026 main stage lit red, with the crowd in front"
        />
        <Image className="duo" src="/assets/couple.svg" width={900} height={900} alt="" />
      </div>
    </figure>
  );
}
