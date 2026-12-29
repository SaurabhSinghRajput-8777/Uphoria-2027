import { clamp, prefersReducedMotion } from '@/lib/motion';

/**
 * Follows a tall section whose stage stays on screen. Calls `paint` with how far the visitor is through it, from 0 to 1,
 * eased a little so a mouse wheel does not make it jump. With `live` it paints every frame while in view.
 */
export function mountPin(run: HTMLElement, paint: (p: number, now: number) => void, live = false) {
  const still = prefersReducedMotion();
  let raf = 0;
  let last = 0;
  let at = -1;
  const loop = (now: number) => {
    const spare = run.offsetHeight - innerHeight;
    const goal = spare > 40 ? clamp(-run.getBoundingClientRect().top / spare) : 0;
    const before = at;
    if (at < 0 || still) at = goal;
    else at += (goal - at) * (1 - Math.exp(-Math.min(60, now - last) / 85));
    if (Math.abs(goal - at) < 0.0002) at = goal;
    last = now;
    if (at !== before || (live && !still)) paint(at, now);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((e) => {
    cancelAnimationFrame(raf);
    if (e[e.length - 1].isIntersecting) raf = requestAnimationFrame(loop);
  });
  io.observe(run);
  const redo = () => (at = -1);
  addEventListener('resize', redo);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
    removeEventListener('resize', redo);
  };
}

/** How far v is between a and b, with a soft start and end. */
export const ease = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
