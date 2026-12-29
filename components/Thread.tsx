'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { mountThread } from '@/lib/effects/thread';

/** One line that runs through every page, drawn as you scroll. */
export default function Thread() {
  const path = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountThread(canvas.current!), [path]);
  return <canvas id="thread" ref={canvas} aria-hidden="true" />;
}
