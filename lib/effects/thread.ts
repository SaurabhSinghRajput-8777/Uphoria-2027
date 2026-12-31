import { PETAL } from '@/lib/art/covers';
import { clamp, prefersReducedMotion } from '@/lib/motion';

type Point = {
  x: number;
  y: number;
  /** distance along the line */
  l: number;
  /** lowest point the line has reached so far */
  far: number;
  /** unit normal */
  nx: number;
  ny: number;
  /** ribbon width */
  w: number;
};

const { PI } = Math;

const box = (selector: string) => {
  const r = document.querySelector(selector)!.getBoundingClientRect();
  const y = r.top + scrollY;
  return { x: r.left, y, w: r.width, b: r.bottom + scrollY, cx: r.left + r.width / 2, cy: y + r.height / 2 };
};

type Add = (...a: number[]) => void;
type Ring = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, dx?: number) => void;

/** The route on the full pages, which have only some of these places. */
function planPage(W: number, phone: boolean, add: Add, ring: Ring) {
  const has = (selector: string) => !!document.querySelector(selector);
  // about: only above the photos, for the story fills the whole screen before that
  if (has('#past')) {
    const past = box('#past');
    add(W + 60, 0, W + 60, past.y - 170, W * 0.86, past.y - 74);
    if (!phone) ring(W * 0.66, past.y - 100, 58, 46, PI / 2, PI * 2.5, 12, -90);
    add(W * 0.36, past.y - 62, W * 0.1, past.y - 84, -60, past.y - 10);
  }

  // events: under the words, away beside the cards, across above the day cards, and back underneath
  if (has('#lineup')) {
    const arts = box('#lineup');
    const nights = box('#nights');
    const y = arts.y - (phone ? 56 : 74); // between the words and the names of the arts
    add(W + 60, 0, W + 60, y - 4, W * 0.9, y + 8, W * 0.6, y + 26, W * 0.3, y + 8);
    add(-60, y + 44, -60, arts.y + 300, -60, nights.y - 60);
    add(W * 0.2, nights.y + 26, W * 0.62, nights.y + 4, W + 50, nights.y + 30, W + 60, nights.y + 160);
    add(W + 60, nights.b - 60, W * 0.84, nights.b + 44, W * 0.5, nights.b + 60, W * 0.16, nights.b + 50);
    add(-60, nights.b + 30);
  }

  // a competition: across between its rules and the other ones of its art, or below everything
  if (has('#event')) {
    const y = has('#event-more') ? box('#event-more').y - (phone ? 34 : 54) : box('#event').b - 50;
    add(W + 60, 0, W + 60, y - 160, W + 40, y - 20, W * 0.72, y + 8, W * 0.4, y - 8, W * 0.12, y + 10, -60, y - 10);
  }

  // accommodation: under the scene
  if (has('#stay')) {
    const { b } = box('#stay');
    add(-60, 0, -60, b - 80, -40, b + 20, W * 0.2, b + 54, W * 0.6, b + 30, W + 50, b + 50);
  }

  // sponsorship: between the stage and the things that carry a name
  if (has('#our-partners')) {
    const y = box('#our-partners').y - (phone ? 56 : 70);
    add(
      W + 60,
      0,
      W + 60,
      y - 160,
      W + 40,
      y - 30,
      W * 0.8,
      y + 6,
      W * 0.5,
      y + 16,
      W * 0.2,
      y + 6,
      -40,
      y - 30,
      -90,
      y + 60,
    );
  }

  if (has('#brochure')) {
    const brochure = box('#brochure');
    // beside the campus model, then over the brochure
    add(W + 60, 0, W + 60, brochure.y - 220);
    if (phone) add(W * 0.7, brochure.y - 60, W * 0.25, brochure.y - 50, -40, brochure.y + 40);
    else {
      add(W * 0.86, brochure.y - 70, W * 0.66, brochure.y - 66);
      ring(W * 0.52, brochure.y - 120, 66, 52, PI / 2, PI * 2.5, 12, -80);
      add(W * 0.3, brochure.y - 84, W * 0.1, brochure.y - 70, -50, brochure.y + 60);
    }

    // and away behind the left edge
    add(-90, brochure.y + 160);
  }
}

/** Lays the route around the page's own elements. Returns the corner points of the line. */
function plan(W: number, phone: boolean) {
  const k: [number, number][] = [];
  const add = (...a: number[]) => {
    for (let i = 0; i < a.length; i += 2) k.push([a[i], a[i + 1]]);
  };
  /** n steps around an ellipse, from angle a0 to a1, sliding sideways by dx on the way */
  const ring = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, dx = 0) => {
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      add(cx + Math.cos(a) * rx + (i / n - 0.5) * dx, cy + Math.sin(a) * ry);
    }
  };

  if (!document.querySelector('#top')) {
    planPage(W, phone, add, ring);
    if (!k.length) add(W + 60, 0, W + 60, 200, W + 60, 400); // a page without any of these places: out of sight
    return { corners: k, bookWidth: 300 };
  }
  const hero = box('#top');
  const port = box('.disc');
  const count = box('#count');
  const reel = box('#reel');
  const reelHead = box('.reel-head');
  const shelf = box('#shelf');
  const book = box('.vol');
  const nights = box('#nights');
  const stay = box('#stay');
  const campus = box('#campus');
  const brochure = box('#brochure');

  // down from the hero, once and a bit around the porthole, then out along the bottom
  const R = port.w / 2 + (phone ? 16 : 30);
  add(W * 0.5, hero.b + 2, W * 0.52, hero.b + 40, phone ? W * 0.8 : W * 0.49, (hero.b + port.y) / 2 + 10);
  ring(port.cx, port.cy, R, R, -PI * 0.3, -PI * 3.44, 26);

  // around the countdown, out of sight beside the artists, and off to the right above the photos
  if (phone) {
    add(W + 30, port.b + 40, W + 60, port.b + 160, W + 60, count.y - 120, W * 0.5, count.y - 40);
    add(-30, count.y + 10, -60, count.b, -60, reelHead.y - 170);
    add(-20, reelHead.y - 84, W * 0.5, reelHead.y - 62, W + 50, reelHead.y - 24);
  } else {
    add(W * 0.52, port.b + 66, W * 0.68, port.b + 86);
    ring(W * 0.82, port.b + 36, 54, 46, PI / 2, -PI * 1.5, 12, 64);
    add(W * 0.92, port.b + 96, W * 0.965, count.y + 60, W * 0.97, count.cy, W * 0.95, count.b + 10);
    add(W + 60, count.b + 90, W + 60, reelHead.y - 120);
    // the turn stays above the heading and its link
    add(W * 0.8, reelHead.y - 72, W * 0.66, reelHead.y - 54, W * 0.8, reelHead.y - 26, W + 50, reelHead.y - 44);
  }
  add(W + 70, reel.y + 100, W + 70, shelf.y - 60);

  // straight through the ribbon printed on every book cover (y = 250 of a 300 wide drawing)
  const sy = book.y + (book.w * 250) / 300;
  add(W + 60, sy - 90, W + 20, sy, W * 0.75, sy, W * 0.5, sy, W * 0.25, sy, -20, sy, -60, sy + 90, -60, shelf.b - 30);

  // across the gap above the day cards, out of sight beside it, and back underneath
  add(W * 0.2, nights.y + 26, W * 0.62, nights.y + 4, W + 50, nights.y + 30, W + 60, nights.y + 160);
  add(W + 60, nights.b - 60, W * 0.84, nights.b + 44, W * 0.5, nights.b + 60, W * 0.16, nights.b + 50);

  // past the hostel, across its lawn, down the side of the campus model
  add(-60, stay.y + 60, -60, stay.b - 90, -40, stay.b - 40, W * 0.2, stay.b + 14, W * 0.6, stay.b - 6);
  add(W + 50, campus.y + 60);

  // then over the brochure
  add(W + 60, brochure.y - 220);
  if (phone) add(W * 0.7, brochure.y - 60, W * 0.25, brochure.y - 50, -40, brochure.y + 40);
  else {
    add(W * 0.86, brochure.y - 70, W * 0.66, brochure.y - 66);
    ring(W * 0.52, brochure.y - 120, 66, 52, PI / 2, PI * 2.5, 12, -80);
    add(W * 0.3, brochure.y - 84, W * 0.1, brochure.y - 70, -50, brochure.y + 60);
  }

  // and away behind the left edge
  add(-90, brochure.y + 160);
  return { corners: k, bookWidth: book.w };
}

/** Runs a smooth curve through the corners, with a point about every 4 pixels. */
function smooth(k: [number, number][]) {
  const points: Point[] = [];
  let far = 0;
  let length = 0;
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i - 1] ?? k[i];
    const b = k[i];
    const c = k[i + 1];
    const d = k[i + 2] ?? c;
    const L = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const before = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const after = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1;
    const steps = Math.max(2, Math.ceil(L / 4));
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const at = (q: 0 | 1) =>
        (2 * t3 - 3 * t2 + 1) * b[q] +
        ((t3 - 2 * t2 + t) * ((c[q] - a[q]) * L)) / (before + L) +
        (3 * t2 - 2 * t3) * c[q] +
        ((t3 - t2) * ((d[q] - b[q]) * L)) / (L + after);
      const x = at(0);
      const y = at(1);
      const prev = points[points.length - 1];
      if (prev) length += Math.hypot(x - prev.x, y - prev.y);
      far = Math.max(far, y);
      points.push({ x, y, l: length, far, nx: 0, ny: 0, w: 0 });
    }
  }
  return points;
}

/** Gives the line the logo ribbon's changing width: thin when it runs flat, thick when it falls. */
function shape(points: Point[], base: number, swell: number) {
  points.forEach((p, i) => {
    const next = points[Math.min(points.length - 1, i + 1)];
    const prev = points[Math.max(0, i - 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const L = Math.hypot(dx, dy) || 1;
    p.nx = -dy / L;
    p.ny = dx / L;
    p.w = base + swell * Math.abs(dy / L) ** 1.6;
  });
  const soften = (list: Point[]) => {
    let run = list[0].w;
    for (const p of list) p.w = run += (p.w - run) * 0.055;
  };
  const reversed = [...points].reverse();
  for (let n = 0; n < 3; n++) {
    soften(points);
    soften(reversed);
  }
}

/** Draws one line down the whole page as the visitor scrolls. The canvas is two screens tall and follows along. */
export function mountThread(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d');
  if (!g) return;
  const still = prefersReducedMotion();
  const root = document.documentElement;
  const petal = new Path2D(PETAL);
  let points: Point[] = [];
  let drawn = 0; // length already on screen
  let goal = 0; // length the scroll position asks for
  let top = 0;
  let W = 0;
  let vh = 0;
  let page = 0; // height of the page without this canvas
  let tall = 0; // height of the canvas: two screens, or a short page as a whole
  let dirty = true; // everything has to be drawn again
  let shown = 0; // what the canvas shows now
  let shownTop = -1;

  const aim = () => {
    if (!points.length) return;
    const atEnd = scrollY + innerHeight > root.scrollHeight - 200;
    if (still || atEnd) {
      goal = points[points.length - 1].l;
      return;
    }
    const reach = scrollY + innerHeight * 0.74;
    goal = 0;
    for (const p of points) {
      if (p.far > reach) break;
      goal = p.l;
    }
  };

  const route = () => {
    W = root.clientWidth;
    vh = innerHeight;
    page = Math.floor(box('#end').b);
    const phone = W < 861;
    const { corners, bookWidth } = plan(W, phone);
    points = smooth(corners);
    shape(points, phone ? 4 : (bookWidth / 300) * 6, phone ? 3.5 : 7);

    const dpr = Math.min(1.5, devicePixelRatio || 1);
    canvas.style.width = `${W}px`;
    tall = Math.min(vh * 2, page);
    canvas.style.height = `${tall}px`;
    canvas.width = W * dpr;
    canvas.height = tall * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
    drawn = Math.min(drawn, points[points.length - 1].l);
    aim();
    if (still) drawn = goal;
  };

  const fillRibbon = (run: { p: Point; w: number }[]) => {
    if (run.length < 2) return;
    g.beginPath();
    run.forEach(({ p, w }, i) => g[i ? 'lineTo' : 'moveTo'](p.x + p.nx * w, p.y - top + p.ny * w));
    for (let i = run.length - 1; i >= 0; i--) {
      const { p, w } = run[i];
      g.lineTo(p.x - p.nx * w, p.y - top - p.ny * w);
    }
    g.closePath();
    g.fill();
  };

  const draw = () => {
    // never past the footer, or the canvas itself would make the page longer
    const follow = (Math.floor(scrollY / (vh / 2)) * vh) / 2 - vh / 2;
    top = Math.max(0, Math.min(follow, page - tall));
    // only the moving end changes, unless the canvas itself has moved on
    let low = 0;
    let high = tall;
    if (!dirty && top === shownTop) {
      const since = Math.min(shown, drawn) - 175;
      const until = Math.max(shown, drawn) + 5;
      let lo = points.length - 1;
      for (let a = 0, b = lo; a <= b;) {
        const m = (a + b) >> 1;
        if (points[m].l >= since) b = (lo = m) - 1;
        else a = m + 1;
      }
      low = Infinity;
      high = -Infinity;
      for (let i = lo; i < points.length && points[i].l <= until; i++) {
        low = Math.min(low, points[i].y);
        high = Math.max(high, points[i].y);
      }
      low = Math.max(0, Math.floor(low - top - 50));
      high = Math.min(tall, Math.ceil(high - top + 50));
    } else canvas.style.transform = `translateY(${top}px)`;
    shown = drawn;
    shownTop = top;
    dirty = false;
    if (high <= low) return;
    g.save();
    g.beginPath();
    g.rect(0, low, W, high - low);
    g.clip();
    g.clearRect(0, low, W, high - low);
    g.fillStyle = '#fff';
    const from = top + low - 40;
    const to = top + high + 40;
    let run: { p: Point; w: number }[] = [];
    let tip: Point | null = null;
    // the moving end is thin, and fills out once it has arrived
    const taper = 160 * clamp((points[points.length - 1].l - drawn - 2) / 300, 0, 1);
    // other stretches of the line can cross the same band, so all of it is looked at, but only the band is filled
    for (const p of points) {
      if (p.l > drawn) break;
      tip = p;
      if (p.y < from || p.y > to) {
        fillRibbon(run);
        run = [];
        continue;
      }
      run.push({ p, w: (p.w / 2) * (taper ? clamp((drawn - p.l) / taper, 0.12, 1) : 1) * clamp(p.l / 200, 0.1, 1) });
      if (run.length > 130) {
        fillRibbon(run); // short pieces: one long path is slow on integrated graphics
        run = run.slice(-4); // overlap the pieces, or a hairline shows between them
      }
    }
    fillRibbon(run);

    // a petal leads the way until the line is finished
    if (tip && drawn > 10 && drawn < points[points.length - 1].l - 4) {
      g.save();
      g.translate(tip.x, tip.y - top);
      g.rotate(Math.atan2(-tip.nx, tip.ny) + PI / 2);
      g.scale(1.3, 1.3);
      g.fill(petal);
      g.restore();
    }
    g.restore();
  };

  let raf = 0;
  let lastHalf = -1;
  const loop = () => {
    aim();
    const d = goal - drawn;
    const moved = Math.abs(d) > 0.6;
    if (moved) drawn += clamp(d * 0.07, -260, 260);
    const half = Math.floor(scrollY / (vh / 2));
    if (dirty || moved || half !== lastHalf) draw();
    lastHalf = half;
    raf = requestAnimationFrame(loop);
  };

  route();
  raf = requestAnimationFrame(loop);

  // the route depends on the layout, so plan it again whenever that moves
  let timer: ReturnType<typeof setTimeout>;
  const again = () => {
    clearTimeout(timer);
    timer = setTimeout(route, 120);
  };
  const ro = new ResizeObserver(again);
  ro.observe(document.querySelector('main')!);
  ro.observe(document.querySelector('#end')!);
  addEventListener('load', again);
  canvas.addEventListener('contextrestored', again); // a canvas is empty after the graphics have started over
  addEventListener('resize', again);
  document.fonts?.ready.then(again);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    ro.disconnect();
    removeEventListener('load', again);
    canvas.removeEventListener('contextrestored', again);
    removeEventListener('resize', again);
  };
}
