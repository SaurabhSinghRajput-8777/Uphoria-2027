import { prefersReducedMotion } from '@/lib/motion';

/**
 * Hangs the photos on the inside of a round wall, with the visitor in the middle. Drag, swipe or use the arrow keys.
 * A mouse turns the visitor, so the photos go the other way; under a finger they go with the finger.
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
  let held: { id: number; x: number; t: number } | null = null;
  let way = 1; // where the photos drift by themselves: after a swipe, on in the same direction
  let raf = 0;
  let last = 0;
  let lastY = scrollY;

  /* While a finger turns the wall, the silk behind the page and the satin of the footer wait, so a phone draws only the photos. */
  const page = document.documentElement;
  let calm: ReturnType<typeof setTimeout>;
  const quiet = (on: boolean) => {
    clearTimeout(calm);
    if (on) page.dataset.swipe = '';
    else calm = setTimeout(() => delete page.dataset.swipe, 900);
  };
  /** When it happened. A slow phone hears of a finger late, so there the time of the touch itself counts. */
  const time = (e: PointerEvent) => (e.pointerType === 'mouse' ? performance.now() : e.timeStamp);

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
      turn += speed * dt + (still ? 0 : way * dt * 0.00007 + moved * 0.00035);
    }
    place();
    raf = requestAnimationFrame(loop);
  };

  wall.addEventListener(
    'pointerdown',
    (e) => {
      if (held) return; // a second finger
      held = { id: e.pointerId, x: e.clientX, t: time(e) };
      if (e.pointerType !== 'mouse') quiet(true);
      speed = 0;
      wall.classList.add('drag');
    },
    { signal },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (!held || held.id !== e.pointerId) return;
      const now = time(e);
      const dx = e.clientX - held.x;
      const pace = Math.max(8, now - held.t);
      if (e.pointerType === 'mouse') {
        const by = dx / radius / 1.1;
        turn += by;
        speed = by / pace;
      } else {
        const by = -dx / radius; // the photo in front stays under the finger
        turn += by;
        speed += (by / pace - speed) * 0.4; // one uneven step does not decide how far it runs on
      }
      held = { id: e.pointerId, x: e.clientX, t: now };
    },
    { signal },
  );
  const drop = (e: PointerEvent) => {
    if (!held || held.id !== e.pointerId) return;
    if (e.pointerType !== 'mouse') {
      quiet(false);
      if (time(e) - held.t > 90) speed = 0; // the finger had stopped before it let go
      if (speed) way = Math.sign(speed);
    }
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
    clearTimeout(calm);
    delete page.dataset.swipe;
    ro.disconnect();
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
