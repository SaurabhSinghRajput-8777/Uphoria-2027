'use client';

import { useEffect, useRef } from 'react';
import { mountSilk } from '@/lib/effects/silk';

/** The folds from the logo artwork, live, behind the whole page. */
export default function Silk() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountSilk(canvas.current!), []);
  return <canvas id="silk" ref={canvas} aria-hidden="true" />;
}
