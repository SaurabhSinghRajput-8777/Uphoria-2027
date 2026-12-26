import { clamp, prefersReducedMotion } from '@/lib/motion';

const SPEED = 0.028; // pixels per millisecond
const BRISK = 0.075; // the books; they slow down to SPEED under the mouse

/**
 * A row that drifts by itself and waits while someone is using it. The photos can also be dragged with a mouse;
 * the books (`buttons`) are clicked instead: they run faster, slow down under the mouse, and stop while a book is open.
 * Send the row a `hold` event before scrolling it from code.
 */
export function mountReel(reel: HTMLElement, { buttons = false } = {}) {
  const events = new AbortController();
  const { signal } = events;
  let drag: { x: number; left: number } | null = null;
  let busyUntil = 0;
  let visible = false;
  let over = false;
  let raf = 0;
  let last = 0;
  let pos = 0;
  let dir = 1;
  let speed = buttons ? BRISK : SPEED;

  const release = () => {
    if (busyUntil === Infinity) busyUntil = performance.now() + 2500;
    drag = null;
    reel.classList.remove('drag');
  };
  reel.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse' && !buttons) {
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
  reel.addEventListener('hold', () => (busyUntil = performance.now() + 4000), { signal });
  if (buttons) {
    reel.addEventListener('pointerenter', (e) => (over = e.pointerType === 'mouse'), { signal });
    reel.addEventListener('pointerleave', () => (over = false), { signal });
  }
  const inUse = () => buttons && (!!reel.querySelector(':focus-visible') || !!document.querySelector('dialog[open]'));
  reel.addEventListener('focus', () => (busyUntil = performance.now() + 8000), { signal });

  const drift = (now: number) => {
    const dt = last ? Math.min(50, now - last) : 0;
    last = now;
    if (now > busyUntil && !inUse()) {
      if (Math.abs(pos - reel.scrollLeft) > 3) pos = reel.scrollLeft;
      const max = reel.scrollWidth - reel.clientWidth;
      speed += ((buttons && !over ? BRISK : SPEED) - speed) * Math.min(1, dt / 220);
      pos += dir * dt * speed;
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
