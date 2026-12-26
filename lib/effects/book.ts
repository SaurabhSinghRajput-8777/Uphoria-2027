import { clamp } from '@/lib/motion';

/** The pages of the loading book, in the order they turn. */
export const PAGES = ['couple', 'girl', 'boy'];

// how far the cover shows around the pages, as for .loader in globals.css
const RIM = { side: 9, top: 7, bottom: 9 };
// colours of single pixels; the bytes are alpha, blue, green, red
const FIBRE = 0xffe4dff5; // the torn edge of the paper
const BOARD = 0xff8a7ad2; // and of the cover

// seconds after the last page has landed
const RIP = 0.14; // the book tears from top to bottom
const SPLIT = 0.5; // both halves tear again
const SHRED = 0.86; // and everything goes to pieces
const GATHER = 1.24; // the pieces set off for the logo
const TRIP = 1.15; // how long each one takes
const WHOLE = 0.68; // of that, how long it stays in one piece
export const CRUMBLE = 0.55; // the time its crumbs take to find their places
export const LANDED = 3.2; // everything is in the logo

/** A part of the book: all of it, a half, a chunk of a half, or one of the small pieces. */
export type Part = {
  /** its middle, measured from the middle of the book */
  x: number;
  y: number;
  from: Part | null;
  parts: Part[];
  /** at this second it comes off: it turns about (px, py) and moves away by (dx, dy) */
  at: number;
  lasts: number;
  px: number;
  py: number;
  dx: number;
  dy: number;
  turn: number;
  /** its picture: where it lies in the painted book, and on the sheet with all the pictures */
  box: [left: number, top: number, right: number, bottom: number];
  front: [x: number, y: number];
  back: [x: number, y: number];
  /** the small pieces fly on: they flutter or tumble about an axis, head for the logo and crumble at `gone` */
  flies: boolean;
  goal: { x: number; y: number };
  gather: number;
  gone: number;
  axis: number;
  tumbles: boolean;
  swing: number;
  pace: number;
  lift: number;
  now: Pose;
};

/** A place on the canvas, the matrix that turns and tilts what is drawn there, and how much of it is in the shade. */
type Pose = { x: number; y: number; a: number; b: number; c: number; d: number; back: boolean; dark: number };

/** One of the small triangles that the book falls into, and the logo is made of. */
export type Crumb = { x: number; y: number; corners: number[] };

const out = (u: number) => 1 - (1 - clamp(u)) ** 3;
const smooth = (u: number) => clamp(u) ** 2 * (3 - 2 * clamp(u));
export const inOut = (u: number) => (clamp(u) < 0.5 ? 4 * clamp(u) ** 3 : 1 - (2 - 2 * clamp(u)) ** 3 / 2);

export function scratch(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c.getContext('2d', { willReadFrequently: true })!;
}

/** Cuts the book into about `count` triangles that leave no gaps. */
export function crumble(w: number, h: number, count: number, random: () => number): Crumb[] {
  const W = w + RIM.side * 2;
  const H = h + RIM.top + RIM.bottom;
  const size = Math.sqrt((W * H) / (count / 2));
  const cols = Math.max(1, Math.round(W / size));
  const rows = Math.max(1, Math.floor(count / 2 / cols));
  const knots = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols + 1 }, (_, c) => [
      ((c + (c % cols ? random() * 0.6 - 0.3 : 0)) / cols) * W - w / 2 - RIM.side,
      ((r + (r % rows ? random() * 0.6 - 0.3 : 0)) / rows) * H - h / 2 - RIM.top,
    ]),
  );
  const crumbs: Crumb[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const [a, b] = [knots[r][c], knots[r][c + 1]];
      const [d, e] = [knots[r + 1][c], knots[r + 1][c + 1]];
      const halves =
        random() < 0.5
          ? [
              [a, b, e],
              [a, e, d],
            ]
          : [
              [a, b, d],
              [b, e, d],
            ];
      for (const k of halves) {
        const x = (k[0][0] + k[1][0] + k[2][0]) / 3;
        const y = (k[0][1] + k[1][1] + k[2][1]) / 3;
        crumbs.push({ x, y, corners: k.flatMap((p) => [p[0] - x, p[1] - y]) });
      }
    }
  return crumbs;
}

/** Paints the open book as the page shows it, and its back: the cover. The origin is the middle of the fold. */
function paint(w: number, h: number, scale: number, figures: (HTMLImageElement | null)[]) {
  const [front, back] = [0, 1].map(() => {
    const g = scratch((w + RIM.side * 2) * scale, (h + RIM.top + RIM.bottom) * scale);
    g.setTransform(scale, 0, 0, scale, (w / 2 + RIM.side) * scale, (h / 2 + RIM.top) * scale);
    const cover = g.createLinearGradient(-w / 2 - RIM.side, 0, w / 2 + RIM.side, 0);
    ['#c71c2c', '#8f0b21', '#51011f', '#8f0b21', '#c71c2c'].forEach((c, i) =>
      cover.addColorStop([0, 0.47, 0.5, 0.53, 1][i], c),
    );
    g.fillStyle = cover;
    box(g, -w / 2 - RIM.side, -h / 2 - RIM.top, w + RIM.side * 2, h + RIM.top + RIM.bottom, [7]);
    return g;
  });
  front.fillStyle = '#d9b3bb'; // under the fold, or the cover shows between the pages
  front.fillRect(-1, -h / 2, 2, h);
  figures.forEach((figure, i) => {
    const side = i ? 1 : -1;
    const paper = front.createLinearGradient(0, 0, (side * w) / 2, 0);
    paper.addColorStop(0, '#d9b3bb');
    paper.addColorStop(0.24, '#fff');
    front.fillStyle = paper;
    box(front, i ? 0 : -w / 2, -h / 2, w / 2, h, i ? [0, 4, 4, 0] : [4, 0, 0, 4]);
    if (!figure?.naturalWidth) return;
    const fit = Math.min((w * 0.34) / figure.naturalWidth, (h * 0.6) / figure.naturalHeight);
    const print = scratch(figure.naturalWidth * fit * scale, figure.naturalHeight * fit * scale);
    print.drawImage(figure, 0, 0, print.canvas.width, print.canvas.height);
    print.globalCompositeOperation = 'source-in';
    print.fillStyle = '#a40733';
    print.fillRect(0, 0, print.canvas.width, print.canvas.height);
    front.save();
    front.translate((side * w) / 4, 0);
    front.scale(side, 1); // the left page has been turned over, so its print is mirrored
    const [pw, ph] = [figure.naturalWidth * fit, figure.naturalHeight * fit];
    front.drawImage(print.canvas, -pw / 2, -ph / 2, pw, ph);
    front.restore();
  });
  return { front, back };
}

function box(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, corners: number[]) {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, corners);
  else g.rect(x, y, w, h);
  g.fill();
}

/** Lets the browser show a frame before the work goes on. */
const breath = () => new Promise<void>((go) => requestAnimationFrame(() => setTimeout(go)));

/** Works through a picture row by row, with pauses, so the pages keep turning meanwhile. */
async function sweep(rows: number, work: (y: number) => void) {
  let since = performance.now();
  for (let y = 0; y < rows; y++) {
    work(y);
    if (performance.now() - since < 6) continue;
    await breath();
    since = performance.now();
  }
}

/**
 * Lets the turning page land and stops the book there, lying open. Tells when that is, and which of PAGES are then
 * on the left and on the right.
 */
export function landBook(loader: HTMLElement, turns: number) {
  const flips = [...loader.querySelectorAll('.flip')].map((page) => page.getAnimations()[0]);
  // nothing turns, so the book already lies open
  if (!flips.length || flips.some((flip) => !flip?.effect)) return { at: performance.now(), open: [1, 2] };
  const time = Number(flips[0].currentTime);
  const cycle = Number(flips[0].effect!.getTiming().duration);
  const turn = cycle / PAGES.length;
  const n = Math.max(turns, Math.ceil((time + 50) / turn));
  for (const { effect } of flips) {
    const { delay } = effect!.getTiming();
    // a hair past the landing, so that the page below already lies on its side of the book
    effect!.updateTiming({ iterations: (n * turn + 4 - Number(delay)) / cycle, fill: 'forwards' });
  }
  return { at: performance.now() + n * turn - time, open: [(n + 1) % PAGES.length, (n + 2) % PAGES.length] };
}

/** Smooth random numbers, one pixel each: long waves with fine roughness on top. */
function grain(w: number, h: number, scale: number, random: () => number) {
  const g = scratch(w, h);
  g.imageSmoothingQuality = 'high';
  for (const [size, alpha] of [
    [30, 1],
    [4, 0.3],
  ]) {
    const dots = scratch(w / size / scale + 1, h / size / scale + 1);
    const image = dots.createImageData(dots.canvas.width, dots.canvas.height);
    for (let i = 0; i < image.data.length; i++) image.data[i] = i % 4 === 3 ? 255 : random() * 256;
    dots.putImageData(image, 0, 0);
    g.globalAlpha = alpha;
    g.drawImage(dots.canvas, 0, 0, w, h);
  }
  return g.getImageData(0, 0, w, h).data;
}

type Options = {
  /** size of the two open pages, and where their middle is on the canvas */
  w: number;
  h: number;
  x: number;
  y: number;
  /** pixels of the pictures for each pixel of the page */
  scale: number;
  /** size of the small pieces, and how far they are thrown */
  bite: number;
  throwX: number;
  throwY: number;
  random: () => number;
  /** asked late, when most of the work is done: what is printed on the left and on the right page */
  figures: () => (HTMLImageElement | null)[];
};

/**
 * Tears the open book: in two, then into chunks, then into small pieces that fly to the logo.
 * Every part is a picture cut out of the painted book, so what flies is what was on the page.
 */
export async function tearBook({ w, h, x: bookX, y: bookY, scale, bite, throwX, throwY, figures, random }: Options) {
  const either = (v: number) => (random() * 2 - 1) * v;
  const tw = Math.round((w + RIM.side * 2) * scale);
  const th = Math.round((h + RIM.top + RIM.bottom) * scale);
  const left = w / 2 + RIM.side;
  const top = h / 2 + RIM.top;

  const part = (x: number, y: number, from: Part | null, more: Partial<Part>) => {
    const p: Part = {
      ...{ x, y, from, parts: [], at: 0, lasts: 0.6, px: x, py: y, dx: 0, dy: 0, turn: 0 },
      ...{ box: [tw, th, 0, 0], front: [0, 0], back: [0, 0] },
      ...{ flies: false, goal: { x: 0, y: 0 }, gather: 0, gone: Infinity },
      ...{ axis: 0, tumbles: false, swing: 0, pace: 1, lift: 0 },
      ...{ now: { x: 0, y: 0, a: 1, b: 0, c: 0, d: 1, back: false, dark: 0 } },
      ...more,
    };
    from?.parts.push(p);
    return p;
  };
  const nearest = (list: Part[], x: number, y: number) =>
    list.reduce((a, b) => (Math.hypot(a.x - x, a.y - y) < Math.hypot(b.x - x, b.y - y) ? a : b));
  const scatter = (cols: number, rows: number, jitter: number) =>
    Array.from({ length: cols * rows }, (_, i) => [
      (((i % cols) + 0.5 + either(jitter)) / cols - 0.5) * w,
      ((Math.floor(i / cols) + 0.5 + either(jitter)) / rows - 0.5) * h,
    ]);

  // the first tear runs from the top right to the bottom left, and the halves swing open about its lower end
  const tear = (y: number) => w * (0.02 - 0.56 * (y / h));
  const book = part(0, 0, null, {});
  const halves = [-1, 1].map((side) =>
    part(side * w * 0.25, 0, book, {
      ...{ at: RIP, px: tear(h / 2), py: h / 2, dx: side * w * 0.05, turn: side * 0.15 },
    }),
  );
  const halfAt = (x: number, y: number) => halves[x < tear(y) ? 0 : 1];
  for (const [x, y] of scatter(4, 2, 0.26)) {
    const half = halfAt(x, y);
    const angle = Math.atan2(y - half.y, x - half.x);
    part(x, y, half, {
      at: SPLIT + (half === halves[0] ? 0.07 : 0),
      dx: Math.cos(angle) * w * 0.13,
      dy: Math.sin(angle) * w * 0.11,
      turn: either(0.32),
    });
  }
  const chunks = halves.flatMap((half) => half.parts);
  const shred = new Map(chunks.map((chunk) => [chunk, SHRED + random() * 0.16]));
  const bits = scatter(Math.round(w / bite), Math.round(h / bite), 0.42).map(([x, y]) => ({
    ...{ x, y, chunk: nearest(halfAt(x, y).parts, x, y) },
  }));
  // no chunk may stay empty
  for (const chunk of chunks)
    if (!bits.some((bit) => bit.chunk === chunk)) bits.push({ x: chunk.x, y: chunk.y, chunk });
  for (const { x, y, chunk } of bits) {
    const angle = Math.atan2((y - chunk.y) / h + (y / h) * 0.8, (x - chunk.x) / w + (x / w) * 0.8) + either(0.5);
    const force = 0.3 + random() * 0.7;
    const gather = GATHER + random() * 0.42;
    part(x, y, chunk, {
      ...{ at: shred.get(chunk)!, lasts: 1.1, flies: true, gather, gone: gather + TRIP * WHOLE },
      dx: Math.cos(angle) * force * throwX,
      dy: Math.sin(angle) * force * throwY - throwY * 0.18,
      turn: either(1.3),
      axis: random() * Math.PI,
      tumbles: random() < 0.42,
      swing: 0.5 + random() * 0.75,
      pace: 0.6 + random() * 1.1,
      lift: random() * 0.45,
    });
  }
  const pieces = chunks.flatMap((chunk) => chunk.parts);

  /* Which piece does a spot belong to? The one with the nearest middle, first among the chunks of its half and then
     among the pieces of that chunk. Plain arrays, because this runs for every pixel. */
  const middles = (list: Part[]) => ({
    xs: Float64Array.from(list, (p) => p.x),
    ys: Float64Array.from(list, (p) => p.y),
  });
  const chunkAt = middles(chunks);
  const pieceAt = middles(pieces);
  const chunksOf = [0, halves[0].parts.length, chunks.length];
  const piecesOf = [0];
  for (const chunk of chunks) piecesOf.push(piecesOf[piecesOf.length - 1] + chunk.parts.length);
  let found = 0;
  let margin = 0; // distance to the border with the next one
  const closest = ({ xs, ys }: typeof chunkAt, from: number, to: number, x: number, y: number) => {
    let first = Infinity;
    let second = Infinity;
    for (let i = from; i < to; i++) {
      const d = (xs[i] - x) * (xs[i] - x) + (ys[i] - y) * (ys[i] - y);
      if (d < first) {
        second = first;
        first = d;
        found = i;
      } else if (d < second) second = d;
    }
    margin = (Math.sqrt(second) - Math.sqrt(first)) / 2;
  };
  let toHalf = 0; // distances from the three kinds of tears
  let toChunk = 0;
  const locate = (x: number, y: number) => {
    const line = tear(y);
    const side = x < line ? 0 : 1;
    toHalf = Math.abs(x - line) * 0.8;
    closest(chunkAt, chunksOf[side], chunksOf[side + 1], x, y);
    toChunk = margin;
    closest(pieceAt, piecesOf[found], piecesOf[found + 1], x, y);
  };

  // every pixel, with some grain that bends the borders, so they look torn and not cut
  const owner = new Uint8Array(tw * th);
  const edge = new Uint8Array(tw * th); // 1, 2 or 3: on the first tear, on the next ones, or on the last
  const rough = grain(tw, th, scale, random);
  await breath();
  const boxes = new Int32Array(pieces.length * 4).map((_, i) => (i % 4 < 2 ? 1e6 : 0));
  await sweep(th, (py) => {
    for (let px = 0, i = py * tw; px < tw; px++, i++) {
      const wave = i * 4;
      locate(
        (px + 0.5) / scale - left + (rough[wave] - 128) / 14,
        (py + 0.5) / scale - top + (rough[wave + 1] - 128) / 14,
      );
      const fibre = 0.5 + rough[wave + 2] / 170;
      owner[i] = found;
      edge[i] = toHalf < fibre ? 1 : toChunk < fibre ? 2 : margin < fibre ? 3 : 0;
      const b = found * 4;
      if (px < boxes[b]) boxes[b] = px;
      if (py < boxes[b + 1]) boxes[b + 1] = py;
      if (px >= boxes[b + 2]) boxes[b + 2] = px + 1;
      if (py >= boxes[b + 3]) boxes[b + 3] = py + 1;
    }
  });
  pieces.forEach((piece, i) => {
    const [x0, y0, x1, y1] = boxes.subarray(i * 4, i * 4 + 4);
    for (let p: Part | null = piece; p; p = p.from)
      p.box = [Math.min(p.box[0], x0), Math.min(p.box[1], y0), Math.max(p.box[2], x1), Math.max(p.box[3], y1)];
  });

  /* One sheet with the pictures of all parts. */
  const { front, back } = paint(w, h, scale, figures());
  const face = new Uint32Array(front.getImageData(0, 0, tw, th).data.buffer);
  const cover = new Uint32Array(back.getImageData(0, 0, tw, th).data.buffer);
  const wide = 2048;
  const pen = { x: 0, y: 0, row: 0 };
  const reserve = (p: Part): [number, number] => {
    const [pw, ph] = [Math.max(0, p.box[2] - p.box[0]), Math.max(0, p.box[3] - p.box[1])];
    if (pen.x + pw > wide) Object.assign(pen, { x: 0, y: pen.y + pen.row + 2, row: 0 });
    const spot: [number, number] = [pen.x, pen.y];
    pen.x += pw + 2;
    pen.row = Math.max(pen.row, ph);
    return spot;
  };
  for (const p of [book, ...halves, ...chunks, ...pieces]) p.front = reserve(p);
  for (const p of pieces) p.back = reserve(p);
  const canvas = document.createElement('canvas');
  canvas.width = wide;
  canvas.height = pen.y + pen.row;
  const sheet = canvas.getContext('2d')!;
  const pictures = sheet.createImageData(wide, canvas.height);
  const dots = new Uint32Array(pictures.data.buffer);
  // how far a pixel of the painted book has to move to get into the picture of its half, chunk and piece
  const shift = (p: Part, [x, y]: [number, number]) => (y - p.box[1]) * wide + x - p.box[0];
  const moves = pieces.map((p) => [p.from!.from!, p.from!, p].map((q) => shift(q, q.front)));
  const [toHalfs, toChunks, toPieces] = [0, 1, 2].map((level) => Int32Array.from(moves, (m) => m[level]));
  const toBacks = Int32Array.from(pieces, (p) => shift(p, p.back));
  await breath();
  await sweep(th, (py) => {
    for (let px = 0, i = py * tw, at = py * wide; px < tw; px++, i++, at++) {
      const colour = face[i];
      if (!(colour >>> 24)) continue;
      const own = owner[i];
      const e = edge[i];
      dots[at + toHalfs[own]] = e === 1 ? FIBRE : colour;
      dots[at + toChunks[own]] = e === 1 || e === 2 ? FIBRE : colour;
      dots[at + toPieces[own]] = e ? FIBRE : colour;
      dots[at + toBacks[own]] = e ? BOARD : cover[i];
    }
  });
  sheet.putImageData(pictures, 0, 0);
  sheet.drawImage(front.canvas, book.front[0], book.front[1]);

  // the soft shadow under the book, small because it is only a blur
  const shade = scratch((w + 260) / 4, (h + 260) / 4);
  shade.shadowColor = '#25000fb0';
  shade.shadowBlur = 15;
  shade.shadowOffsetX = 2000;
  shade.shadowOffsetY = 7.5;
  shade.fillRect(130 / 4 - 2000, 130 / 4, w / 4, h / 4);

  /** Where a part is at second t: its own movement, carried along by the parts it was torn from. */
  function place(part: Part, t: number, fit: number): Pose {
    let { x, y } = part;
    let turn = 0;
    for (let p: Part | null = part; p; p = p.from) {
      const u = out((t - p.at) / p.lasts);
      const [cos, sin] = [Math.cos(p.turn * u), Math.sin(p.turn * u)];
      const [rx, ry] = [x - p.px, y - p.py];
      x = p.px + rx * cos - ry * sin + p.dx * u;
      y = p.py + rx * sin + ry * cos + p.dy * u;
      turn += p.turn * u;
    }
    // it is gripped and pulled just before it gives way
    const pull = smooth(t / RIP);
    let size = 1 + 0.05 * pull;
    x = bookX + x * size + (t < RIP ? Math.sin(t * 90) * 1.5 * pull : 0);
    y = bookY + y * size;
    let tilt = 0;
    if (part.flies) {
      const e = inOut((t - part.gather) / TRIP);
      const life = clamp((t - part.at) / (part.gone - part.at));
      x += (part.goal.x - x) * e;
      y += (part.goal.y - y) * e;
      turn *= 1 - e;
      size = (size + (fit - size) * e) * (1 + part.lift * Math.sin(Math.PI * life));
      const swing = smooth(life ** part.pace);
      tilt = part.tumbles ? swing * 2 * Math.PI : Math.sin(swing * 3 * Math.PI) * part.swing;
    }
    // the tilt squeezes it across its axis, and shows the back after a quarter turn
    const flat = Math.cos(tilt);
    const [ax, ay] = [Math.cos(part.axis), Math.sin(part.axis)];
    const [xx, xy, yy] = [flat + ax * ax * (1 - flat), ax * ay * (1 - flat), flat + ay * ay * (1 - flat)];
    const [cos, sin] = [Math.cos(turn) * size, Math.sin(turn) * size];
    return {
      ...{ x, y, back: flat < 0, dark: flat < 0 ? 0 : Math.sqrt(1 - flat * flat) * 0.3 },
      ...{ a: cos * xx - sin * xy, b: sin * xx + cos * xy, c: cos * xy - sin * yy, d: sin * xy + cos * yy },
    };
  }

  return {
    pieces,
    /** The piece a crumb belongs to, its colour (0 paper, 1 paper in the fold, 2 print, 3 cover) and when it flakes off. */
    find(x: number, y: number) {
      locate(x, y);
      const part = pieces[found];
      const green = (face[Math.floor((y + top) * scale) * tw + Math.floor((x + left) * scale)] >>> 8) & 255;
      const onPage = Math.abs(x) < w / 2 && Math.abs(y) < h / 2;
      const flakes = toHalf < 6 ? RIP : toChunk < 5 ? part.from!.at : 0;
      return { part, ink: green > 235 ? 0 : green > 120 ? 1 : onPage ? 2 : 3, flakes };
    },
    /** Draws the parts that are still whole at second t, and notes where every piece is. */
    draw(g: CanvasRenderingContext2D, t: number, dpr: number, fit: number) {
      const fade = 1 - t / 0.6;
      if (fade > 0) {
        g.globalAlpha = fade;
        g.drawImage(shade.canvas, bookX - w / 2 - 130, bookY - h / 2 - 130, w + 260, h + 260);
        g.globalAlpha = 1;
      }
      for (const p of pieces) p.now = place(p, t, fit);
      const stamp = (p: Part) => {
        if (p.parts.length && t >= p.parts[0].at) return p.parts.forEach(stamp);
        const [sw, sh] = [p.box[2] - p.box[0], p.box[3] - p.box[1]];
        if (t >= p.gone || sw <= 0) return;
        const m = p.flies ? p.now : place(p, t, fit);
        if (Math.abs(m.a * m.d - m.b * m.c) < 0.04) return; // seen from its edge
        const picture = ([sx, sy]: [number, number]) =>
          g.drawImage(
            ...([canvas, sx, sy, sw, sh] as const),
            ...([p.box[0] / scale - left - p.x, p.box[1] / scale - top - p.y, sw / scale, sh / scale] as const),
          );
        g.setTransform(m.a * dpr, m.b * dpr, m.c * dpr, m.d * dpr, m.x * dpr, m.y * dpr);
        picture(m.back ? p.back : p.front);
        if (m.dark < 0.02) return;
        // the red of the cover, laid over thinly, shades a page that turns away from the light
        g.globalAlpha = m.dark;
        picture(p.back);
        g.globalAlpha = 1;
      };
      stamp(book);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
  };
}
