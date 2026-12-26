'use client';

import { useEffect, useRef } from 'react';
import { mountFlag } from '@/lib/effects/flag';

/** The moving silk behind the footer. */
export default function Flag() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountFlag(canvas.current!), []);
  return <canvas ref={canvas} aria-hidden="true" />;
}
