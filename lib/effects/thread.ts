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

  const hero = box('#top');
  const port = box('.disc');
  const count = box('#count');
  const reel = box('#reel');
  const reelHead = box('.reel-head');
  const shelf = box('#shelf');
  const book = box('.vol');
  const nightsHead = box('.nights-head');
  const tickets = box('#tickets');
  const stay = box('#stay');
  const keys = box('#keys');
  const sponsors = box('#sponsors');
  const partners = box('.split2');
  const brochure = box('#brochure');
  const end = box('#end');
  const again = box('.again');
  const logo = box('.biglogo');

  // down from the hero, once and a bit around the porthole, then out along the bottom
  const R = port.w / 2 + (phone ? 16 : 30);
  add(W * 0.5, hero.b + 2, W * 0.52, hero.b + 40, phone ? W * 0.8 : W * 0.49, (hero.b + port.y) / 2 + 10);
  ring(port.cx, port.cy, R, R, -PI * 0.3, -PI * 3.44, 26);

  // around the countdown and off to the right above the photos
  if (phone) {
    add(W + 30, port.b + 40, W + 60, port.b + 160, W + 60, count.y - 120, W * 0.5, count.y - 40);
    add(-30, count.y + 10, -60, count.b, -60, reelHead.y - 60, W * 0.6, reelHead.y - 26, W + 50, reelHead.cy);
  } else {
    add(W * 0.52, port.b + 66, W * 0.68, port.b + 86);
    ring(W * 0.82, port.b + 36, 54, 46, PI / 2, -PI * 1.5, 12, 64);
    add(W * 0.92, port.b + 96, W * 0.965, count.y + 60, W * 0.97, count.cy, W * 0.95, count.b + 10);
    add(W * 0.8, reelHead.y - 30, W * 0.66, reelHead.y + 6, W * 0.8, reelHead.b - 6, W + 50, reelHead.b - 30);
  }
  add(W + 70, reel.y + 100, W + 70, shelf.y - 60);

  // straight through the ribbon printed on every book cover (y = 250 of a 300 wide drawing)
  const sy = book.y + (book.w * 250) / 300;
  add(W + 60, sy - 90, W + 20, sy, W * 0.75, sy, W * 0.5, sy, W * 0.25, sy, -20, sy, -60, sy + 90, -60, shelf.b - 30);

  // over the nights heading, under the tickets
  if (phone) add(W * 0.3, nightsHead.y + 6, W * 0.8, nightsHead.y + 20, W + 40, nightsHead.y + 80);
  else {
    add(W * 0.2, nightsHead.y + 10, W * 0.58, nightsHead.y + 34, W * 0.7, nightsHead.b - 50);
    ring(W * 0.8, nightsHead.b - 82, 60, 50, PI / 2, -PI * 1.5, 12, 70);
    add(W * 0.92, nightsHead.b - 46, W + 50, nightsHead.b - 70);
  }
  add(W + 60, tickets.b - 60, W * 0.84, tickets.b + 44, W * 0.5, tickets.b + 60, W * 0.16, tickets.b + 50);

  // past the hostel, under the keys, down the side of the partners
  add(-60, stay.y + 60, -60, keys.y - 40, -40, keys.b - 70, W * 0.2, keys.b - 34, W * 0.6, sponsors.y - 20);
  add(W + 50, sponsors.y + 60, W + 60, partners.b - 60);

  // keep to the edge beside the campus model, then over the brochure
  add(W + 60, brochure.y - 220);
  if (phone) add(W * 0.7, brochure.y - 60, W * 0.25, brochure.y - 50, -40, brochure.y + 40);
  else {
    add(W * 0.86, brochure.y - 70, W * 0.66, brochure.y - 66);
    ring(W * 0.52, brochure.y - 120, 66, 52, PI / 2, PI * 2.5, 12, -80);
    add(W * 0.3, brochure.y - 84, W * 0.1, brochure.y - 70, -50, brochure.y + 60);
  }

  // around "The end?" and into an infinity sign above the logo
  add(-60, brochure.b - 60, -20, end.y + 20, W * 0.2, end.y + 56, W * 0.5, end.y + 50, W * 0.76, end.y + 84);
  add(W * (phone ? 0.93 : 0.9), (end.y + again.y) / 2 + 40, W * (phone ? 0.95 : 0.87), again.y + 10);
  add(W * (phone ? 0.84 : 0.72), again.b + 34);
  const cy = (again.b + logo.y) / 2 + 2;
  const A = phone ? W * 0.24 : 170;
  const B = A * 0.72;
  add(W / 2 + A * 1.08, cy - B * 0.45); // level out first, so the line joins the sign without a corner
  // two steps past a full turn, so the end lies exactly on top of the start
  for (let i = 0; i <= 26; i++) {
    const a = -PI * 0.2 - (i / 24) * PI * 2;
    const d = 1 + Math.sin(a) ** 2;
    add(W / 2 + (A * Math.cos(a)) / d, cy + (B * Math.sin(a) * Math.cos(a)) / d);
  }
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
  let dirty = true;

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
    // the last bit lies on the start of the sign: narrow it so its end stays hidden
    const total = points[points.length - 1].l;
    for (const p of points) p.w *= clamp((total - p.l) / 40, 0.3, 1);

    const dpr = Math.min(1.5, devicePixelRatio || 1);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${vh * 2}px`;
    canvas.width = W * dpr;
    canvas.height = vh * 2 * dpr;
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
    top = Math.max(0, Math.min(follow, page - vh * 2));
    canvas.style.transform = `translateY(${top}px)`;
    g.clearRect(0, 0, W, vh * 2);
    g.fillStyle = '#fff';
    const from = top - 40;
    const to = top + vh * 2 + 40;
    let run: { p: Point; w: number }[] = [];
    let tip: Point | null = null;
    // the moving end is thin, and fills out once it has arrived
    const taper = 160 * clamp((points[points.length - 1].l - drawn - 2) / 300, 0, 1);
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
    dirty = false;
  };

  let raf = 0;
  let lastHalf = -1;
  const loop = () => {
    aim();
    const d = goal - drawn;
    if (Math.abs(d) > 0.6) {
      drawn += clamp(d * 0.07, -260, 260);
      dirty = true;
    }
    const half = Math.floor(scrollY / (vh / 2));
    if (half !== lastHalf) {
      lastHalf = half;
      dirty = true;
    }
    if (dirty) draw();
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
  addEventListener('resize', again);
  document.fonts?.ready.then(again);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    ro.disconnect();
    removeEventListener('load', again);
    removeEventListener('resize', again);
  };
}
