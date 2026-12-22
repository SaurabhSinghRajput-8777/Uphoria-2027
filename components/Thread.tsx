'use client';

import { useEffect, useRef } from 'react';
import { mountThread } from '@/lib/effects/thread';

/** One line from the hero to the last word, drawn as you scroll. */
export default function Thread() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountThread(canvas.current!), []);
  return <canvas id="thread" ref={canvas} aria-hidden="true" />;
}
