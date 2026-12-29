import { prefersReducedMotion } from '@/lib/motion';

/**
 * Hangs the photos on the inside of a round wall, with the visitor in the middle. Drag, swipe or use the arrow keys.
 * Many photos go around more than once: the room stays small and round, and only the turn in front of the visitor shows.
 */
export function mountWall(wall: HTMLElement) {
  const drum = wall.firstElementChild as HTMLElement;
  const photos = [...drum.children] as HTMLElement[];
  const still = prefersReducedMotion();
  const events = new AbortController();
  const { signal } = events;
  let places: number[] = [];
  let radius = 1;
  let around = 1; // how many times the photos go around
  let turn = 0;
  let speed = 0;
  let held: { x: number; t: number } | null = null;
  let raf = 0;
  let last = 0;
  let lastY = scrollY;

  const place = () => {
    drum.style.transform = `translateZ(${radius}px) rotateY(${turn}rad)`;
    const all = around * 2 * Math.PI;
    photos.forEach((photo, i) => {
      const at = places[i] + turn;
      const away = Math.abs(at - Math.round(at / all) * all);
      photo.style.visibility = away < 1.45 ? 'visible' : 'hidden';
    });
  };
  const hang = () => {
    const gap = Math.max(18, wall.clientWidth * 0.022);
    const widths = photos.map((p) => p.offsetWidth + gap);
    const round = widths.reduce((a, b) => a + b, 0);
    around = Math.max(1, Math.round(round / (2 * Math.PI) / (wall.clientHeight * 1.3)));
    const all = around * 2 * Math.PI;
    radius = round / all + 30;
    let along = 0;
    places = widths.map((w) => {
      const a = ((along + w / 2) / round) * all;
      along += w;
      return a;
    });
    photos.forEach(
      (p, i) => (p.style.transform = `translateX(-50%) rotateY(${-places[i]}rad) translateZ(${-radius}px)`),
    );
    places = places.map((a) => -a);
    place();
  };

  const loop = (now: number) => {
    const dt = Math.min(50, now - last);
    last = now;
    const moved = scrollY - lastY;
    lastY = scrollY;
    if (!held) {
      speed *= Math.exp(-dt / 500);
      turn += speed * dt + (still ? 0 : dt * 0.00007 + moved * 0.00035);
    }
    place();
    raf = requestAnimationFrame(loop);
  };

  wall.addEventListener(
    'pointerdown',
    (e) => {
      held = { x: e.clientX, t: performance.now() };
      speed = 0;
      wall.classList.add('drag');
    },
    { signal },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (!held) return;
      const now = performance.now();
      const by = -(e.clientX - held.x) / radius / 1.1;
      turn -= by;
      speed = -by / Math.max(8, now - held.t);
      held = { x: e.clientX, t: now };
    },
    { signal },
  );
  const drop = () => {
    held = null;
    wall.classList.remove('drag');
  };
  addEventListener('pointerup', drop, { signal });
  addEventListener('pointercancel', drop, { signal });
  wall.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      speed = e.key === 'ArrowRight' ? -0.0012 : 0.0012;
    },
    { signal },
  );

  const ro = new ResizeObserver(hang);
  ro.observe(wall);
  hang();
  const io = new IntersectionObserver((e) => {
    cancelAnimationFrame(raf);
    lastY = scrollY;
    if (e[e.length - 1].isIntersecting) raf = requestAnimationFrame(loop);
  });
  io.observe(wall);
  return () => {
    events.abort();
    ro.disconnect();
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
