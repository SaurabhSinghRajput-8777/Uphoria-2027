import { clamp, prefersReducedMotion } from '@/lib/motion';
import { ease, mountPin } from './pin';

/** Turns the wheel of covers with the scroll. It always answers the scroll, and leans back to the nearest cover at rest. */
export function mountWheel(run: HTMLElement, onTurn: (i: number) => void) {
  const zone = run.querySelector<HTMLElement>('.wheel')!;
  const cards = [...zone.children] as HTMLElement[];
  const shades = cards.map((card) => card.querySelector<HTMLElement>('.tome-dim')!);
  let was = -1;
  let movedAt = 0;
  let last = 0;
  let rest = 1; // 0 while scrolling, 1 once it has settled
  let posed = '';
  const still = prefersReducedMotion();
  const end = cards.length - 1;
  let shown = -1;
  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  const point = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener('pointermove', point, { passive: true });

  const stop = mountPin(
    run,
    (p, now) => {
      const f = p * end;
      const i = Math.floor(f);
      if (Math.abs(p - was) > 0.0004) movedAt = now;
      was = p;
      const dt = Math.min(60, now - last);
      last = now;
      const resting = now - movedAt > 110;
      rest += ((resting ? 1 : 0) - rest) * (1 - Math.exp(-dt / (resting ? 170 : 80)));
      // a little slower near each cover, but never standing still
      const t = f - i;
      const free = i + t + (ease(t, 0, 1) - t) * 0.5;
      const at = still ? Math.round(f) : free + (Math.round(f) - free) * 0.8 * rest;
      const front = clamp(Math.round(f), 0, end);
      if (front !== shown) onTurn((shown = front));
      sx += (mx - sx) * 0.07;
      sy += (my - sy) * 0.07;
      const flat = innerWidth < 861; // phones: the wheel lies on its side
      const h = cards[0].offsetHeight;
      const w = cards[0].offsetWidth;
      const pose = [at.toFixed(4), sx.toFixed(3), sy.toFixed(3), w, h].join();
      if (pose === posed) return; // nothing has moved
      posed = pose;
      cards.forEach((card, n) => {
        const d = n - at;
        const away = Math.abs(d);
        card.style.visibility = away < 2.4 ? 'visible' : 'hidden';
        if (away >= 2.4) return;
        const a = d * (flat ? 0.62 : 0.66);
        const R = flat ? w * 1.85 : h * 1.62;
        const side = Math.sin(a) * R;
        const back = (Math.cos(a) - 1) * R;
        const lean = 1 - Math.min(1, away);
        card.style.transform = flat
          ? `translate3d(${side}px,0,${back}px) rotateY(${a}rad)`
          : `translate3d(0,${side}px,${back}px) rotateX(${-a}rad) rotateY(${(-0.2 + sx * 0.22) * lean}rad) rotateX(${-sy * 0.13 * lean}rad)`;
        card.style.zIndex = String(10 - Math.round(away * 2));
        shades[n].style.opacity = Math.min(0.72, away * 0.6).toFixed(3);
      });
    },
    true,
  );
  return () => {
    stop();
    removeEventListener('pointermove', point);
  };
}
