import { HEART, PETAL } from '@/lib/art/covers';
import { clamp, prefersReducedMotion } from '@/lib/motion';
import { crumble, landBook, PAGES, scratch, type Crumb } from './book';
import { FIGURES, LANDED, openStory, PARTS } from './opening';

const TURNS = 3; // the book turns at least this many pages
const DATES = 2.15; // seconds after the last page has landed when the dates start to drop
const SHARP = LANDED - 0.15; // when the real logo takes over from its parts
const LATE = 50; // milliseconds a frame may take before the opening waits for it
const PATIENCE = 7000; // the longest anyone looks at the turning pages
const REST = 8; // and when everything is at rest
const LOGO_RATIO = 2.795;
const LOGO_SRC = '/assets/logo-white.webp';
let played = false; // the opening plays once; whoever comes back to the home page finds the logo
const AWAY = { x: -999, y: -999 };

const TINTS = ['#ffffff', '#fba64c', '#f35824']; // the shards that the pointer scatters

/** A triangle of the logo. It is only seen while the pointer pushes it out of place. */
type Shard = Crumb & {
  bx: number;
  by: number;
  glow: number;
  /** how far the pointer has pushed it */
  ox: number;
  oy: number;
};

/**
 * The hero. The people in the loading book step into the logo while a line writes it (see opening.ts). After that the
 * pointer scatters the logo, and the shards find their way back.
 * `onAct` says when to change the rest of the hero: 'burst' as this canvas takes over the book, 'land' as the logo is
 * nearly whole.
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
  const parts = new Image();
  const figures = PAGES.map(() => new Image());

  let W = 0;
  let H = 0;
  let place = { x: 0, y: 0, w: 0, h: 0 };
  let shards: Shard[] = [];
  let fit = 1; // size of a shard in the logo, measured by its size in the book
  let gap = 0; // radius of the hole it leaves there
  let story: ReturnType<typeof openStory> | null = null;
  let begin = 0; // when the last page has landed and the people begin to leave it
  let last = 0; // the time of the frame before this one
  let pointer = AWAY;
  let act = '';
  const outlines: number[][] = TINTS.map(() => []); // the triangles to draw, by colour

  // seeded, so the flight looks the same on every visit
  let seed = 9;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

  const enter = (next: 'burst' | 'land') => {
    if (act === next || act === 'land') return;
    if (next === 'land') played = true;
    onAct((act = next));
  };
  if (played) enter('land');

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
    story = null;
    if (!act) begin = 0; // the size changed before the story lifted: start over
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
    shards = inLogo.points.map((p, i) => ({
      ...crumbs[i % crumbs.length],
      ...{ bx: p.x + place.x, by: p.y + place.y, ox: 0, oy: 0 },
      glow: random() < 0.4 ? (random() < 0.5 ? 1 : 2) : 0,
    }));
    if (still || act || !parts.naturalWidth || figures.some((f) => !f.naturalWidth)) return; // the logo just fades in

    const { at, open } = landBook(loader, TURNS);
    story = openStory({
      book: { w: bw, h: bh, x: book.left - r.left + bw / 2, y: book.top - r.top + bh / 2 },
      ...{ place, parts, figures, open, logo: sharpLogo, scale: dpr },
    });
    begin = Math.max(performance.now(), at);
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
    // a frame that comes late, or a tab that was hidden, must not skip the opening
    if (story && begin && now > begin) begin += Math.max(0, now - Math.max(last, begin) - LATE);
    last = now;
    if (!begin && !act && !still && story) return; // the pages are still turning
    if (!begin) begin = now - SHARP * 1000; // there was no story to tell: the logo just fades in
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
    if (logoAlpha === 1) story = null;
    if (story && t >= 0) story(g!, t);
    if (t > DATES || !story) enter('land');
    else if (t >= 0) enter('burst');

    const holes: Shard[] = [];
    const reach = Math.max(54, W * 0.06);
    for (const list of outlines) list.length = 0;
    if (logoAlpha === 1)
      for (const p of shards) {
        let x = p.bx;
        let y = p.by;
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
        if (moved <= 0.9) continue;
        holes.push(p);
        const tint = moved > 5 ? p.glow : 0;
        const rot = p.ox * 0.06;
        x += p.ox;
        y += p.oy;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        for (let i = 0; i < 6; i += 2) {
          const ux = fit * p.corners[i];
          const uy = fit * p.corners[i + 1];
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
      if (story) begin = performance.now() - REST * 1000;
      story = null;
    }
  });

  // never keep anyone waiting longer than this for the dates. A tab in the background is not waiting
  let slow: ReturnType<typeof setTimeout>;
  const patience = () => {
    clearTimeout(slow);
    if (!document.hidden && !story && !act) slow = setTimeout(() => enter('land'), PATIENCE);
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
      if (story && act) return resized(); // let the book finish first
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
  if (!still) figures.forEach((figure, i) => (figure.src = FIGURES[i]));
  if (!still) parts.src = PARTS;
  Promise.allSettled([logo, ...(still ? [] : [parts, ...figures])].map((image) => image.decode())).then(start);

  return () => {
    events.abort();
    clearTimeout(slow);
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
  };
}
