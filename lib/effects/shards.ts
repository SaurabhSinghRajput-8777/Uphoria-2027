import { HEART, PETAL } from '@/lib/art/covers';
import { clamp, prefersReducedMotion } from '@/lib/motion';

const WORDS = ['Some stories', 'never end.'];
const READ = 1.6; // extra seconds to read the words before they shake
const LOOP = 24; // seconds: the words stand, break, become the logo, and go back
const REST = 8; // a moment in the loop when the logo is whole
const LOGO_RATIO = 2.795;
const LOGO_SRC = '/assets/logo-white.webp';
const COLOURS = ['#fff', '#fba64c', '#f35824'];
const AWAY = { x: -999, y: -999 };

type Shard = {
  /** place in the words, on the floor, and in the logo */
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  bx: number;
  by: number;
  /** size in the words and in the logo */
  s1: number;
  s2: number;
  rot: number;
  spin: number;
  colour: number;
  corners: number[];
  delay: number;
  /** how far the pointer has pushed it */
  ox: number;
  oy: number;
};

const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);

/**
 * The hero. "Some stories never end." breaks into shards, and the same shards become the Uphoria logo.
 * The pointer scatters them; they find their way back.
 */
export function mountShards(section: HTMLElement, canvas: HTMLCanvasElement, onLand: () => void) {
  const g = canvas.getContext('2d');
  if (!g) return;
  const still = prefersReducedMotion();
  const dpr = Math.min(2, devicePixelRatio || 1);
  const events = new AbortController();
  const { signal } = events;
  const heart = new Path2D(HEART);
  const petal = new Path2D(PETAL);
  const logo = new Image();
  const sharpLogo = document.createElement('canvas');
  const sharpWords = document.createElement('canvas');

  let W = 0;
  let H = 0;
  let place = { x: 0, y: 0, w: 0, h: 0 };
  let shards: Shard[] = [];
  let pointer = AWAY;
  let started = 0;
  let wordsTop = 0;
  let landed = false;

  // seeded, so the break looks the same on every visit
  let seed = 9;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

  /** seconds into the loop; stays at 0 while the words are being read */
  const clock = (now: number) => Math.max(0, (((now - started) / 1000) % (LOOP + READ)) - READ);

  /** Spreads about `want` points over the painted part of a canvas, from left to right. */
  function sample(ctx: CanvasRenderingContext2D, want: number) {
    const { width, height } = ctx.canvas;
    const { data } = ctx.getImageData(0, 0, width, height);
    let area = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 130) area++;
    const step = Math.max(2.4, Math.sqrt(area / want));
    const points: [number, number][] = [];
    for (let y = step / 2; y < height; y += step)
      for (let x = step / 2; x < width; x += step)
        if (data[((y | 0) * width + (x | 0)) * 4 + 3] > 130)
          points.push([x + (random() - 0.5) * step * 0.5, y + (random() - 0.5) * step * 0.5]);
    return { step, points: points.sort((a, b) => a[0] - b[0]) };
  }

  const scratch = (w: number, h: number) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c.getContext('2d', { willReadFrequently: true })!;
  };

  function build() {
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
    if (!logo.naturalWidth) return;

    sharpLogo.width = w * dpr;
    sharpLogo.height = h * dpr;
    const sharp = sharpLogo.getContext('2d')!;
    sharp.imageSmoothingQuality = 'high';
    sharp.drawImage(logo, 0, 0, sharpLogo.width, sharpLogo.height);

    const want = phone ? 1700 : 3200;
    const small = scratch(w, h);
    small.drawImage(logo, 0, 0, w, h);
    const inLogo = sample(small, want);

    const size = Math.min(W * (phone ? 0.2 : 0.165), room * 0.5);
    const words = scratch(W, Math.ceil(size * 2.3));
    const family = getComputedStyle(document.documentElement).getPropertyValue('--font-serif') || 'Georgia';
    words.font = `italic 400 ${size}px ${family}, Georgia, serif`;
    words.textAlign = 'center';
    words.textBaseline = 'middle';
    WORDS.forEach((text, i) => words.fillText(text, W / 2, words.canvas.height / 2 + (i - 0.5) * size * 0.92));
    const inWords = sample(words, want);

    // the same words, whole and sharp, for the moment before they break
    sharpWords.width = W * dpr;
    sharpWords.height = words.canvas.height * dpr;
    const clean = sharpWords.getContext('2d')!;
    clean.scale(dpr, dpr);
    clean.font = words.font;
    clean.textAlign = 'center';
    clean.textBaseline = 'middle';
    clean.fillStyle = '#fff';
    WORDS.forEach((text, i) => clean.fillText(text, W / 2, words.canvas.height / 2 + (i - 0.5) * size * 0.92));

    wordsTop = place.y + h / 2 - words.canvas.height / 2;
    // the pieces land on the line that carries the dates
    const floor = line.bottom - r.top - 8;
    const count = Math.max(inWords.points.length, inLogo.points.length);
    shards = Array.from({ length: count }, (_, i) => {
      const a = inWords.points[Math.floor((i * inWords.points.length) / count)];
      const b = inLogo.points[Math.floor((i * inLogo.points.length) / count)];
      return {
        ax: a[0],
        ay: a[1] + wordsTop,
        bx: b[0] + place.x,
        by: b[1] + place.y,
        s1: inWords.step * (0.62 + random() * 0.55),
        s2: inLogo.step * 0.85,
        fx: a[0] + (random() - 0.5) * W * 0.16,
        fy: floor - random() * random() * 90,
        rot: random() * 6.3,
        spin: (random() - 0.5) * 9,
        colour: random() < 0.3 ? (random() < 0.5 ? 1 : 2) : 0,
        corners: [random() * 2, 2 + random() * 1.6, 4 + random() * 1.6],
        delay: random() * 0.4,
        ox: 0,
        oy: 0,
      };
    });
  }

  function drawHearts(now: number) {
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
      g!.globalAlpha = clamp((H + 40 - y) / 120) * clamp(y / 160) * 0.75;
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

  /** Where a shard is at second t of the loop, before the pointer pushes it. */
  function pose(p: Shard, t: number, now: number) {
    const goBack = LOOP - 1.6;
    if (t < 2.1 + p.delay) {
      const shake = Math.max(0, t - 1.3) * 1.5;
      return {
        x: p.ax + Math.sin(now / 40 + p.rot * 9) * shake,
        y: p.ay + Math.cos(now / 37 + p.rot * 5) * shake,
        rot: p.rot,
        size: p.s1,
        colour: 0,
      };
    }
    if (t < 3.5 + p.delay) {
      const u = clamp((t - 2.1 - p.delay) / 1.05);
      return {
        x: p.ax + (p.fx - p.ax) * u * u,
        y: p.ay + (p.fy - p.ay) * u * u,
        rot: p.rot + p.spin * u,
        size: p.s1,
        colour: u > 0.3 ? p.colour : 0,
      };
    }
    if (t < goBack + p.delay) {
      const u = clamp((t - 3.5 - p.delay) / 1.8);
      const e = ease(u);
      return {
        x: p.fx + (p.bx - p.fx) * e,
        y: p.fy + (p.by - p.fy) * e - Math.sin(Math.PI * u) * 110,
        rot: p.rot + p.spin * (1 - e),
        size: p.s1 + (p.s2 - p.s1) * e,
        colour: u < 0.97 ? p.colour : 0,
      };
    }
    const u = clamp((t - goBack - p.delay) / 1.15);
    const e = ease(u);
    return {
      x: p.bx + (p.ax - p.bx) * e,
      y: p.by + (p.ay - p.by) * e - Math.sin(Math.PI * u) * 60,
      rot: p.rot + Math.sin(Math.PI * u) * 2,
      size: p.s2 + (p.s1 - p.s2) * e,
      colour: 0,
    };
  }

  function frame(now: number) {
    if (!started) started = now;
    const t = still || !shards.length ? REST : clock(now);
    g!.clearRect(0, 0, W, H);
    drawHearts(still ? 9000 : now);
    if (!still && t > 3.1 && t < 4 && !landed) onLand();
    landed = t > 3.1;

    // once the shards have landed, the sharp logo takes over and only disturbed shards are drawn
    const logoAlpha = clamp((t - 5.5) / 0.7) * clamp((LOOP - 1.9 - t) / 0.35);
    if (logoAlpha > 0 && shards.length) {
      g!.globalAlpha = logoAlpha;
      g!.drawImage(sharpLogo, place.x, place.y, place.w, place.h);
      g!.globalAlpha = 1;
      drawPetals(still ? 4000 : now, logoAlpha);
    }

    const wordsAlpha = Math.max(1 - clamp((t - 1.7) / 0.4), clamp((t - LOOP + 0.3) / 0.3));
    if (wordsAlpha > 0 && shards.length) {
      g!.globalAlpha = wordsAlpha;
      g!.drawImage(sharpWords, 0, wordsTop, W, sharpWords.height / dpr);
      g!.globalAlpha = 1;
    }

    // small batches: one huge path is slow on integrated graphics
    const batches: { path: Path2D; size: number }[][] = COLOURS.map(() => []);
    const holes: Shard[] = [];
    const reach = Math.max(54, W * 0.06);
    // while the words are whole, the shards inside them stay hidden
    for (const p of wordsAlpha === 1 ? [] : shards) {
      const at = pose(p, t, now);
      let { x, y, rot, colour } = at;
      const { size } = at;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < reach) {
        const force = (1 - d / reach) * 3.2;
        p.ox += (dx / (d || 1)) * force;
        p.oy += (dy / (d || 1)) * force;
      }
      p.ox *= 0.93;
      p.oy *= 0.93;
      const moved = Math.abs(p.ox) + Math.abs(p.oy);
      if (logoAlpha === 1) {
        if (moved <= 0.9) continue;
        holes.push(p);
        if (moved > 5) colour = p.colour;
        rot += p.ox * 0.06;
      }
      x += p.ox;
      y += p.oy;

      const list = batches[colour];
      let batch = list[list.length - 1];
      if (!batch || batch.size > 40) list.push((batch = { path: new Path2D(), size: 0 }));
      batch.size++;
      p.corners.forEach((c, i) =>
        batch.path[i ? 'lineTo' : 'moveTo'](x + Math.cos(rot + c) * size, y + Math.sin(rot + c) * size),
      );
      batch.path.closePath();
    }

    if (holes.length) {
      g!.globalCompositeOperation = 'destination-out';
      g!.beginPath();
      for (const p of holes) {
        const r = p.s2 * 1.05;
        g!.moveTo(p.bx + r, p.by);
        g!.arc(p.bx, p.by, r, 0, 7);
      }
      g!.fill();
      g!.globalCompositeOperation = 'source-over';
    }
    batches.forEach((list, i) => {
      g!.fillStyle = COLOURS[i];
      list.forEach((b) => g!.fill(b.path));
    });
  }

  section.addEventListener(
    'pointermove',
    (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (e.pointerType !== 'mouse' || !started) return;
      // while someone plays with the logo, keep it from turning back into words
      const now = performance.now();
      const t = clock(now);
      const onLogo = Math.abs(pointer.y - place.y - place.h / 2) < place.h / 2;
      if (onLogo && t > 12 && t < LOOP - 2.2) started = now - (REST + READ) * 1000;
    },
    { signal },
  );
  const leave = () => (pointer = AWAY);
  section.addEventListener('pointerleave', leave, { signal });
  section.addEventListener('pointercancel', leave, { signal });
  section.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && leave(), { signal });

  let raf = 0;
  const loop = (now: number) => {
    frame(now);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((entries) => {
    cancelAnimationFrame(raf);
    if (entries[entries.length - 1].isIntersecting) raf = requestAnimationFrame(loop);
  });

  let timer: ReturnType<typeof setTimeout>;
  const ro = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const r = canvas.getBoundingClientRect();
      if (Math.round(r.width) === W && Math.round(r.height) === H) return;
      build();
      if (still) frame(1);
    }, 120);
  });

  const start = () => {
    if (signal.aborted) return;
    build();
    ro.observe(canvas);
    if (still) frame(1);
    else io.observe(section);
  };
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-serif');
  logo.src = LOGO_SRC;
  Promise.allSettled([logo.decode(), document.fonts?.load(`italic 100px ${family}`, WORDS.join(''))]).then(start);

  return () => {
    events.abort();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
  };
}
