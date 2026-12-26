import { HEART, PETAL } from '@/lib/art/covers';
import { clamp, prefersReducedMotion } from '@/lib/motion';
import { crumble, CRUMBLE, inOut, landBook, LANDED, PAGES, scratch, tearBook, type Crumb, type Part } from './book';
import { triangles, type Triangles } from './triangles';

const TURNS = 3; // the book turns at least this many pages
const DATES = 2.2; // seconds after the last page has landed when the dates start to drop
const SHARP = LANDED - 0.2; // when the real logo fades in over the shards
const LATE = 50; // milliseconds a frame may take before the opening waits for it
const PATIENCE = 7000; // the longest anyone looks at the turning pages
const REST = 8; // and when everything is at rest
const LOGO_RATIO = 2.795;
const LOGO_SRC = '/assets/logo-white.webp';
const AWAY = { x: -999, y: -999 };

// what the book is made of: paper, paper in the fold, print, cover. In the logo all of it turns white
const INKS = [0xffffff, 0xecd6db, 0xa40733, 0xab1427];
const STEPS = 4;
const TINTS = INKS.flatMap((ink) =>
  Array.from({ length: STEPS + 1 }, (_, s) => {
    const part = (shift: number) => Math.round(((ink >> shift) & 255) + (255 - ((ink >> shift) & 255)) * (s / STEPS));
    return `rgb(${part(16)} ${part(8)} ${part(0)})`;
  }),
);
const GLOW = [0, TINTS.push('#fba64c') - 1, TINTS.push('#f35824') - 1]; // colours of the shards that the pointer scatters

/** A crumb of the book, and its place in the logo. */
type Shard = Crumb & {
  bx: number;
  by: number;
  /** the piece of the book it is part of, the second it comes off, and how long it then flies */
  part: Part | null;
  off: number;
  lasts: number;
  ink: number;
  /** a detour on the way */
  hopX: number;
  hopY: number;
  spin: number;
  glow: number;
  /** how far the pointer has pushed it */
  ox: number;
  oy: number;
};

/** Orders points in columns, each from top to bottom. Two clouds in this order pair up place by place. */
function comb<T extends { x: number; y: number }>(points: T[], columns: number) {
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const size = Math.ceil(sorted.length / columns);
  return Array.from({ length: columns }, (_, i) =>
    sorted.slice(i * size, (i + 1) * size).sort((a, b) => a.y - b.y),
  ).flat();
}

/**
 * The hero. The loading book tears up, and its pieces build the Uphoria logo, once. After that the pointer
 * scatters the logo, and the shards find their way back.
 * `onAct` says when to change the rest of the hero: 'burst' as this canvas takes over the book, 'land' as the
 * pieces arrive.
 */
export function mountShards(section: HTMLElement, canvas: HTMLCanvasElement, onAct: (act: 'burst' | 'land') => void) {
  const g = canvas.getContext('2d');
  if (!g) return onAct('land');
  const still = prefersReducedMotion();
  const dpr = Math.min(2, devicePixelRatio || 1);
  const events = new AbortController();
  const { signal } = events;
  const heart = new Path2D(HEART);
  const petal = new Path2D(PETAL);
  const loader = section.querySelector<HTMLElement>('.loader')!;
  const logo = new Image();
  let sharpLogo = document.createElement('canvas');
  const figures = PAGES.map(() => new Image());

  let W = 0;
  let H = 0;
  let place = { x: 0, y: 0, w: 0, h: 0 };
  let shards: Shard[] = [];
  let fit = 1; // size of a shard in the logo, measured by its size in the book
  let gap = 0; // radius of the hole it leaves there
  let torn: Awaited<ReturnType<typeof tearBook>> | null = null;
  let begin = 0; // when the last page has landed and the book starts to tear
  let builds = 0;
  let last = 0; // the time of the frame before this one
  let pointer = AWAY;
  let act = '';
  let crowd: Triangles = null; // draws the shards while there are thousands of them
  const outlines: number[][] = TINTS.map(() => []); // the triangles to draw, by colour

  // seeded, so the flight looks the same on every visit
  let seed = 9;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

  const enter = (next: 'burst' | 'land') => {
    if (act === next || act === 'land') return;
    onAct((act = next));
  };

  /** Spreads about `want` points over the painted part of a canvas. */
  function sample(ctx: CanvasRenderingContext2D, want: number) {
    const { width, height } = ctx.canvas;
    const { data } = ctx.getImageData(0, 0, width, height);
    let area = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 130) area++;
    const step = Math.max(2.4, Math.sqrt(area / want));
    const points: { x: number; y: number }[] = [];
    for (let y = step / 2; y < height; y += step)
      for (let x = step / 2; x < width; x += step)
        if (data[((y | 0) * width + (x | 0)) * 4 + 3] > 130)
          points.push({ x: x + (random() - 0.5) * step * 0.5, y: y + (random() - 0.5) * step * 0.5 });
    return { step, points };
  }

  /** Measures the page and finds a place in the logo for every shard. */
  async function build() {
    const mine = ++builds;
    const r = canvas.getBoundingClientRect();
    W = Math.round(r.width);
    H = Math.round(r.height);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    g!.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed = 9;

    const phone = W < 700;
    // everything happens between the menu and the line that carries the dates
    const line = section.querySelector('.line')!.getBoundingClientRect();
    const sky = 78;
    const room = line.top - r.top - sky - 22;
    const w = Math.round(Math.min(W * (phone ? 0.94 : 0.8), room * LOGO_RATIO, 1320));
    const h = Math.round(w / LOGO_RATIO);
    place = { x: (W - w) / 2, y: Math.round(sky + (room - h) / 2), w, h };
    shards = [];
    torn = null;
    if (!act) begin = 0; // the size changed before the book was torn: start over
    if (!logo.naturalWidth) return enter('land');

    sharpLogo = document.createElement('canvas');
    sharpLogo.width = w * dpr;
    sharpLogo.height = h * dpr;
    const sharp = sharpLogo.getContext('2d')!;
    sharp.imageSmoothingQuality = 'high';
    sharp.drawImage(logo, 0, 0, sharpLogo.width, sharpLogo.height);

    const want = phone ? 1700 : 3200;
    const small = scratch(w, h);
    small.drawImage(logo, 0, 0, w, h);
    const inLogo = sample(small, want);

    const book = loader.getBoundingClientRect();
    const [bw, bh] = book.width ? [book.width, book.height] : [374, 254];
    const crumbs = crumble(bw, bh, inLogo.points.length, random);
    const size = Math.sqrt((bw * bh * 2) / crumbs.length); // the short sides of a triangle
    fit = (inLogo.step * 1.37) / size;
    gap = inLogo.step * 0.89;

    const columns = phone ? 22 : 32;
    const to = comb(inLogo.points, columns);
    const from = comb(
      to.map((_, i) => crumbs[i % crumbs.length]),
      columns,
    );
    shards = from.map((crumb, i) => ({
      ...crumb,
      ...{ bx: to[i].x + place.x, by: to[i].y + place.y },
      ...{ part: null, off: 0, lasts: CRUMBLE, ink: 0, hopX: 0, hopY: 0, spin: 0, ox: 0, oy: 0 },
      glow: random() < 0.4 ? GLOW[random() < 0.5 ? 1 : 2] : 0,
    }));
    if (still || act) return; // no book on show, so nothing to tear
    try {
      crowd ??= triangles(TINTS);
    } catch {
      crowd = null; // the shards are then drawn as paths
    }

    let landsAt = 0;
    const pieces = await tearBook({
      ...{ w: bw, h: bh, x: book.left - r.left + bw / 2, y: book.top - r.top + bh / 2, scale: Math.max(1.5, dpr) },
      ...{ bite: phone ? 25 : 34, throwX: W * (phone ? 0.2 : 0.24), throwY: H * 0.24, random },
      figures: () => {
        const { at, open } = landBook(loader, TURNS);
        landsAt = at;
        return open.map((i) => figures[i]);
      },
    });
    if (mine !== builds || act) return;
    const heading = new Map<Part, { x: number; y: number; n: number }>();
    for (const p of shards) {
      const { part, ink, flakes } = pieces.find(p.x, p.y);
      const early = flakes > 0 && random() < 0.6; // paper dust from the first tears
      const angle = random() * 6.3;
      const far = early ? (0.04 + random() * 0.12) * W : random() * 26;
      p.part = part;
      p.ink = ink;
      p.off = early ? flakes : part.gone + random() * 0.16;
      p.lasts = early ? LANDED - flakes - random() * 0.7 : CRUMBLE;
      p.hopX = Math.cos(angle) * far;
      p.hopY = Math.sin(angle) * far;
      p.spin = (random() - 0.5) * (early ? 14 : 3);
      if (early) continue;
      const h = heading.get(part) ?? { x: 0, y: 0, n: 0 };
      heading.set(part, { x: h.x + p.bx, y: h.y + p.by, n: h.n + 1 });
    }
    heading.forEach((h, part) => (part.goal = { x: h.x / h.n, y: h.y / h.n }));
    torn = pieces;
    begin = Math.max(performance.now(), landsAt);
    clearTimeout(slow);
  }

  function drawHearts(now: number, alpha: number) {
    const n = W < 700 ? 7 : 13;
    const span = H + 80;
    for (let i = 0; i < n; i++) {
      const r1 = Math.abs((Math.sin(i * 91.7 + 6) * 43758.5) % 1);
      const r2 = Math.abs((Math.sin(i * 12.9 + 18) * 24634.6) % 1);
      const y = H + 40 - (((now * (10 + r2 * 14)) / 1000 + r1 * span) % span);
      const x = ((i + 0.5) / n) * W + r1 * 60 + Math.sin(now / 1500 + i) * 14;
      const size = 9 + r2 * 13;
      g!.save();
      g!.translate(x, y);
      g!.rotate(Math.sin(now / 1800 + i * 2) * 0.35);
      g!.scale(size / 12, size / 12);
      g!.globalAlpha = clamp((H + 40 - y) / 120) * clamp(y / 160) * 0.75 * alpha;
      g!.lineWidth = 14 / size;
      g!.strokeStyle = g!.fillStyle = i % 2 ? '#f87826' : '#c71c2c';
      if (i % 3) g!.stroke(heart);
      else g!.fill(heart);
      g!.restore();
    }
  }

  /** Petals fall from the flower the boy in the logo is holding. */
  function drawPetals(now: number, alpha: number) {
    const x0 = place.x + place.w * 0.092;
    const y0 = place.y + place.h * 0.27;
    for (let i = 0; i < 5; i++) {
      const u = (now / 9000 + i / 5) % 1;
      g!.save();
      g!.globalAlpha = alpha * Math.min(1, u * 8) * (1 - u);
      g!.translate(x0 + u * W * 0.16 + Math.sin(u * 9 + i) * 22, y0 + u * u * (H - y0) * 0.9 + u * 30);
      g!.rotate(u * 7 + i);
      g!.scale(place.w / 1500, place.w / 1500);
      g!.fillStyle = '#fff';
      g!.fill(petal);
      g!.restore();
    }
  }

  function frame(now: number) {
    g!.clearRect(0, 0, W, H);
    // a frame that comes late, or a tab that was hidden, must not make the book skip a part of its end
    if (torn && begin && now > begin) begin += Math.max(0, now - Math.max(last, begin) - LATE);
    last = now;
    if (!begin && !act && !still) return; // the pages are still turning
    if (!begin) begin = now - SHARP * 1000; // there was no book to tear: the logo just fades in
    const t = still ? REST : (now - begin) / 1000;
    drawHearts(still ? 9000 : now, clamp((t - LANDED) / 1.5));

    // once the shards are in place, the sharp logo takes over and only disturbed shards are drawn
    const logoAlpha = clamp((t - SHARP) / 0.5);
    if (logoAlpha > 0 && logo.naturalWidth) {
      g!.globalAlpha = logoAlpha;
      g!.drawImage(sharpLogo, place.x, place.y, place.w, place.h);
      g!.globalAlpha = 1;
      drawPetals(still ? 4000 : now, logoAlpha);
    }
    if (logoAlpha === 1) {
      torn = null;
      crowd?.free();
      crowd = null;
    }
    if (torn && t >= 0) torn.draw(g!, t, dpr, fit);
    if (t > DATES || !torn) enter('land');
    else if (t >= 0) enter('burst');

    const holes: Shard[] = [];
    const reach = Math.max(54, W * 0.06);
    for (const list of outlines) list.length = 0;
    for (const p of shards) {
      let x = p.bx;
      let y = p.by;
      let a = fit;
      let b = 0;
      let c = 0;
      let d = fit;
      let rot = 0;
      let tint = 0;
      if (logoAlpha < 1) {
        // on its way: first it moves as a part of its piece, then it turns away to its own place
        if (!torn || !p.part || t < Math.min(p.off, p.part.gone)) continue;
        const m = p.part.now;
        const u = clamp((t - p.off) / p.lasts);
        const k = inOut(u);
        const hop = Math.sin(Math.PI * u);
        const rx = p.x - p.part.x;
        const ry = p.y - p.part.y;
        x = (m.x + m.a * rx + m.c * ry) * (1 - k) + p.bx * k + p.hopX * hop;
        y = (m.y + m.b * rx + m.d * ry) * (1 - k) + p.by * k + p.hopY * hop;
        const whole = 1.1 * (1 - k); // a touch larger than it was cut, or hairlines show between neighbours
        a = m.a * whole + fit * k;
        b = m.b * whole;
        c = m.c * whole;
        d = m.d * whole + fit * k;
        rot = p.spin * hop;
        tint = p.ink * (STEPS + 1) + Math.ceil(clamp((k - 0.3) / 0.7) * STEPS);
      }
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const far = Math.hypot(dx, dy);
      if (far < reach) {
        const force = (1 - far / reach) * 3.2;
        p.ox += (dx / (far || 1)) * force;
        p.oy += (dy / (far || 1)) * force;
      }
      p.ox *= 0.93;
      p.oy *= 0.93;
      const moved = Math.abs(p.ox) + Math.abs(p.oy);
      if (logoAlpha === 1) {
        if (moved <= 0.9) continue;
        holes.push(p);
        if (moved > 5) tint = p.glow;
        rot = p.ox * 0.06;
      }
      x += p.ox;
      y += p.oy;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      for (let i = 0; i < 6; i += 2) {
        const ux = a * p.corners[i] + c * p.corners[i + 1];
        const uy = b * p.corners[i] + d * p.corners[i + 1];
        outlines[tint].push(x + ux * cos - uy * sin, y + ux * sin + uy * cos);
      }
    }

    if (holes.length) {
      g!.globalCompositeOperation = 'destination-out';
      g!.beginPath();
      for (const p of holes) {
        g!.moveTo(p.bx + gap, p.by);
        g!.arc(p.bx, p.by, gap, 0, 7);
      }
      g!.fill();
      g!.globalCompositeOperation = 'source-over';
    }
    if (crowd?.draw(g!, outlines, W, H)) return;
    // eight neighbours to a path: integrated graphics are three times slower with forty, or with one
    outlines.forEach((list, tint) => {
      g!.fillStyle = TINTS[tint];
      for (let i = 0; i < list.length;) {
        g!.beginPath();
        for (const end = Math.min(list.length, i + 48); i < end; i += 6) {
          g!.moveTo(list[i], list[i + 1]);
          g!.lineTo(list[i + 2], list[i + 3]);
          g!.lineTo(list[i + 4], list[i + 5]);
        }
        g!.fill();
      }
    });
  }

  section.addEventListener(
    'pointermove',
    (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    },
    { signal },
  );
  const leave = () => (pointer = AWAY);
  section.addEventListener('pointerleave', leave, { signal });
  section.addEventListener('pointercancel', leave, { signal });
  section.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && leave(), { signal });

  // the graphics of a browser can start over at any time, and every canvas is empty then
  canvas.addEventListener('contextrestored', () => measure().then(() => still && frame(1)), { signal });

  let raf = 0;
  const loop = (now: number) => {
    frame(now);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((entries) => {
    cancelAnimationFrame(raf);
    // the first report after a reload can be out of date, so look where the hero really is
    const { top, bottom } = section.getBoundingClientRect();
    if (entries[entries.length - 1].isIntersecting || (bottom > 0 && top < innerHeight))
      raf = requestAnimationFrame(loop);
    else {
      enter('land'); // opened further down the page, or scrolled on: nobody is watching the book
      if (torn) begin = performance.now() - REST * 1000;
      torn = null;
    }
  });

  // never keep anyone waiting longer than this for the dates. A tab in the background is not waiting
  let slow: ReturnType<typeof setTimeout>;
  const patience = () => {
    clearTimeout(slow);
    if (!document.hidden && !torn && !act) slow = setTimeout(() => enter('land'), PATIENCE);
  };
  patience();
  document.addEventListener('visibilitychange', patience, { signal });

  // whatever goes wrong, the page goes on: a second try, and then without the book
  const measure = () =>
    build()
      .catch(() => build())
      .catch((error) => {
        console.warn('The opening was skipped:', error);
        enter('land');
      });

  let timer: ReturnType<typeof setTimeout>;
  const resized = () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      if (torn && act) return resized(); // let the book finish first
      const r = canvas.getBoundingClientRect();
      if (Math.round(r.width) === W && Math.round(r.height) === H) return;
      await measure();
      if (still) frame(1);
    }, 120);
  };
  const ro = new ResizeObserver(resized);

  const start = async () => {
    if (signal.aborted) return;
    if (!still) io.observe(section);
    await measure();
    if (signal.aborted) return;
    ro.observe(canvas);
    if (still) frame(1);
  };
  logo.src = LOGO_SRC;
  if (!still) figures.forEach((figure, i) => (figure.src = `/assets/${PAGES[i]}.svg`));
  Promise.allSettled([logo, ...(still ? [] : figures)].map((image) => image.decode())).then(start);

  return () => {
    events.abort();
    crowd?.free();
    clearTimeout(slow);
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
  };
}
