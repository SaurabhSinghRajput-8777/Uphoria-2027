import { clamp, prefersReducedMotion } from '@/lib/motion';

const SPEED = 0.028; // pixels per millisecond

/** The photo reel drifts by itself, waits while someone is using it, and can be dragged with a mouse. */
export function mountReel(reel: HTMLElement) {
  const events = new AbortController();
  const { signal } = events;
  let drag: { x: number; left: number } | null = null;
  let busyUntil = 0;
  let visible = false;
  let raf = 0;
  let last = 0;
  let pos = 0;
  let dir = 1;

  const release = () => {
    if (busyUntil === Infinity) busyUntil = performance.now() + 2500;
    drag = null;
    reel.classList.remove('drag');
  };
  reel.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse') {
        drag = { x: e.clientX, left: reel.scrollLeft };
        reel.classList.add('drag');
      }
      busyUntil = Infinity;
    },
    { signal },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (drag) reel.scrollLeft = drag.left - (e.clientX - drag.x);
    },
    { signal },
  );
  addEventListener('pointerup', release, { signal });
  addEventListener('pointercancel', release, { signal });
  reel.addEventListener('wheel', () => (busyUntil = performance.now() + 2500), { passive: true, signal });
  reel.addEventListener('focus', () => (busyUntil = performance.now() + 8000), { signal });

  const drift = (now: number) => {
    const dt = last ? Math.min(50, now - last) : 0;
    last = now;
    if (now > busyUntil) {
      if (Math.abs(pos - reel.scrollLeft) > 3) pos = reel.scrollLeft;
      const max = reel.scrollWidth - reel.clientWidth;
      pos += dir * dt * SPEED;
      if (pos >= max) dir = -1;
      if (pos <= 0) dir = 1;
      pos = clamp(pos, 0, max);
      reel.scrollLeft = pos;
    }
    raf = requestAnimationFrame(drift);
  };

  const io = new IntersectionObserver((entries) => {
    const now = entries[entries.length - 1].isIntersecting;
    if (now === visible) return;
    visible = now;
    cancelAnimationFrame(raf);
    last = 0;
    if (visible && !prefersReducedMotion()) raf = requestAnimationFrame(drift);
  });
  io.observe(reel);

  return () => {
    events.abort();
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
