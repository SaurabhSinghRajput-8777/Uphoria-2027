import { clamp } from '@/lib/motion';
import { inOut, out, PAGES, paint, scratch } from './book';

/* The opening: the people printed in the loading book step out of it into the logo, while one line runs out of the
   fold and writes the letters around them. The book stays whole and sinks away. Times are in seconds, places are in
   pixels of the logo picture, which is 1800 wide. */

const WIDE = 1800;
export const LANDED = 3.05; // everything is in the logo

/** Where each part of the logo is, in the order of its shade in logo-parts.png. */
const BOXES = {
  line: [6, 6, 917, 519], // the U with the long arch
  circle: [744, 130, 1066, 453],
  P: [291, 193, 532, 511],
  H: [528, 104, 787, 480],
  R: [1057, 140, 1283, 396],
  I: [1317, 91, 1439, 552],
  A: [1426, 177, 1702, 433],
  swash: [924, 212, 1796, 612],
  girl: [1144, 350, 1344, 550],
  boy: [22, 127, 193, 359],
  flower: [99, 137, 224, 387],
  petals: [1042, 499, 1168, 547],
  motto: [8, 576, 704, 630],
  bennett: [1205, 6, 1680, 64],
  year: [1504, 559, 1670, 641],
} as const;
type Name = keyof typeof BOXES;

/** The way of the pen: x, y and how wide it has to be to cover the stroke there. */
type Stroke = [number, number, number][];
const ARCH: Stroke = [
  ...([
    [70, 256, 150],
    [66, 330, 100],
    [62, 400, 100],
    [78, 460, 100],
    [112, 497, 92],
    [155, 508, 84],
  ] as Stroke),
  ...([
    [200, 490, 84],
    [232, 450, 80],
    [244, 390, 64],
    [243, 320, 56],
    [240, 250, 56],
    [254, 190, 60],
  ] as Stroke),
  ...([
    [284, 130, 60],
    [334, 75, 60],
    [402, 34, 60],
    [490, 18, 60],
    [590, 28, 60],
    [690, 62, 60],
  ] as Stroke),
  ...([
    [780, 110, 62],
    [850, 162, 60],
    [893, 212, 50],
    [908, 246, 42],
    [896, 250, 34],
    [888, 238, 30],
  ] as Stroke),
];
const SWASH: Stroke = [
  ...([
    [930, 606, 34],
    [985, 582, 40],
    [1060, 562, 44],
    [1160, 556, 48],
    [1290, 562, 48],
    [1430, 568, 48],
  ] as Stroke),
  ...([
    [1540, 562, 50],
    [1640, 530, 56],
    [1715, 472, 62],
    [1765, 390, 60],
    [1783, 310, 58],
    [1766, 248, 54],
  ] as Stroke),
  ...([
    [1728, 218, 50],
    [1690, 220, 48],
    [1668, 246, 44],
    [1674, 276, 42],
    [1700, 286, 42],
    [1722, 268, 36],
  ] as Stroke),
  ...([
    [1718, 248, 32],
    [1700, 244, 30],
    [1692, 258, 30],
    [1702, 268, 26],
  ] as Stroke),
];

/** When each letter starts to rise: as the line passes over or under it. */
const LETTERS: [Name, number][] = [
  ['P', 1.02],
  ['H', 1.16],
  ['R', 1.66],
  ['I', 1.82],
  ['A', 1.98],
];
/** The small words are written from left to right: when, and how long it takes. */
const WORDS: [Name, number, number][] = [
  ['motto', 2.05, 0.7],
  ['bennett', 2.2, 0.5],
  ['year', 2.45, 0.4],
];
/** For each of PAGES: its picture in the logo (left, top, width, height), when it leaves the book, how long it takes. */
const CAST = [
  { to: [742.8, 128.4, 325.8, 325.8], leaves: 0.62, lasts: 1.02 },
  { to: [1042.3, 349.2, 301.9, 200.8], leaves: 0.34, lasts: 1.2 },
  { to: [20.3, 125.9, 205.6, 263.5], leaves: 0.12, lasts: 1.12 },
];
const LIGHT = { at: 1.6, lasts: 0.6 }; // the circle lights up behind the couple
const SHADES = ['#a40733', '#f35824', '#ffffff']; // a figure in print, in the air, in the logo

/** A smooth line through the points, as [x, y, width]. */
function smooth(points: Stroke, steps = 7) {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  const line: Stroke = [];
  for (let i = 0; i < points.length - 1; i++)
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      line.push(
        [0, 1, 2].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (c[k] - a[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
              (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3),
        ) as Stroke[number],
      );
    }
  line.push(points[points.length - 1]);
  const far = [0]; // how far along the line each point is, from 0 to 1
  for (let i = 1; i < line.length; i++)
    far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  return { line, far: far.map((f) => f / far[far.length - 1]) };
}
type Route = ReturnType<typeof smooth>;

type Options = {
  /** the open book: size, and the middle of its fold */
  book: { w: number; h: number; x: number; y: number };
  /** the logo on the page, and its picture at that size */
  place: { x: number; y: number; w: number; h: number };
  logo: HTMLCanvasElement;
  /** logo-parts.png, which tells the parts apart by their shade */
  parts: HTMLImageElement;
  figures: HTMLImageElement[];
  /** which of PAGES lie on the left and on the right */
  open: number[];
  scale: number;
};

export function openStory({ book, place, logo, parts, figures, open, scale }: Options) {
  const s = place.w / WIDE; // from the logo picture to the page
  const px = logo.width / WIDE; // and to the pixels of `logo`
  const X = (x: number) => place.x + x * s;
  const Y = (y: number) => place.y + y * s;

  // cut the logo into its parts
  const key = scratch(parts.naturalWidth, parts.naturalHeight);
  key.drawImage(parts, 0, 0);
  const shades = key.getImageData(0, 0, parts.naturalWidth, parts.naturalHeight).data;
  // read once: every reading of a canvas makes the graphics wait
  const ink = logo.getContext('2d')!.getImageData(0, 0, logo.width, logo.height).data;
  const pieces = {} as Record<Name, { c: HTMLCanvasElement; x: number; y: number; w: number; h: number }>;
  (Object.keys(BOXES) as Name[]).forEach((name, i) => {
    const [l, t, r, b] = BOXES[name].map((v) => Math.round(v * px));
    const c = scratch(r - l, b - t);
    const data = c.createImageData(r - l, b - t);
    for (let y = 0; y < data.height; y++) {
      const row =
        Math.min(parts.naturalHeight - 1, (((y + t) / px / WIDE) * parts.naturalWidth) | 0) * parts.naturalWidth;
      for (let x = 0; x < data.width; x++) {
        const shade =
          shades[(row + Math.min(parts.naturalWidth - 1, (((x + l) / px / WIDE) * parts.naturalWidth) | 0)) * 4];
        if (Math.round(shade / 16) !== i + 1 || x + l >= logo.width || y + t >= logo.height) continue;
        const to = (y * data.width + x) * 4;
        data.data.fill(255, to, to + 3); // the logo is plain white
        data.data[to + 3] = ink[((y + t) * logo.width + x + l) * 4 + 3];
      }
    }
    c.putImageData(data, 0, 0);
    pieces[name] = { c: c.canvas, x: X(l / px), y: Y(t / px), w: ((r - l) / px) * s, h: ((b - t) / px) * s };
  });

  // the figures in their three colours, as large as they ever get
  const cast = CAST.map(({ to, leaves, lasts }, i) => {
    const figure = figures[i];
    const size = Math.max(to[2] * s, book.w * 0.34) * scale;
    const looks = SHADES.map((shade) => {
      const c = scratch(size, (size * figure.naturalHeight) / figure.naturalWidth);
      c.drawImage(figure, 0, 0, c.canvas.width, c.canvas.height);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = shade;
      c.fillRect(0, 0, c.canvas.width, c.canvas.height);
      return c.canvas;
    });
    // on its page as printed there, or still deep in the fold
    const side = [-1, 1][open.indexOf(i)] ?? 0;
    const fit = Math.min((book.w * 0.34) / figure.naturalWidth, (book.h * 0.6) / figure.naturalHeight);
    return {
      ...{ looks, leaves, lasts, side },
      from: { x: book.x + (side * book.w) / 4, y: book.y, w: figure.naturalWidth * fit * (side ? 1 : 0.1) },
      to: { x: X(to[0] + to[2] / 2), y: Y(to[1] + to[3] / 2), w: to[2] * s },
      tall: figure.naturalHeight / figure.naturalWidth,
    };
  });

  const blank = paint(book.w, book.h, scale, [null, null]);
  const shade = scratch((book.w + 260) / 4, (book.h + 260) / 4);
  shade.shadowColor = '#25000fb0';
  shade.shadowBlur = 15;
  shade.shadowOffsetX = 2000;
  shade.shadowOffsetY = 7.5;
  shade.fillRect(130 / 4 - 2000, 130 / 4, book.w / 4, book.h / 4);

  const arch = smooth(ARCH);
  const swash = smooth(SWASH);
  // out of the fold and around to the U; later from the end of the arch down to the last stroke
  const fold = [(book.x - place.x) / s, (book.y - place.y) / s];
  const lead = smooth([
    [fold[0], fold[1] + (book.h * 0.3) / s, 0],
    [fold[0] - (book.w * 0.2) / s, fold[1] + (book.h * 0.72) / s, 0],
    [(fold[0] - book.w / 2 / s) * 0.62, 560, 0],
    [-40, 420, 0],
    [-46, 282, 0],
    [30, 248, 0],
  ]);
  const leap = smooth([
    [888, 238, 0],
    [872, 330, 0],
    [884, 500, 0],
    [930, 606, 0],
  ]);

  /** Shows a stroke of the logo as far as the pen has come. */
  function write(g: CanvasRenderingContext2D, name: Name, { line, far }: Route, upTo: number) {
    const piece = pieces[name];
    if (upTo >= 1) return g.drawImage(piece.c, piece.x, piece.y, piece.w, piece.h);
    const ribbon = g.createPattern(piece.c, 'no-repeat')!;
    ribbon.setTransform(new DOMMatrix([piece.w / piece.c.width, 0, 0, piece.h / piece.c.height, piece.x, piece.y]));
    g.strokeStyle = ribbon;
    g.lineCap = 'round';
    for (let i = 1; i < line.length && far[i - 1] < upTo; i++) {
      const [a, b] = [line[i - 1], line[i]];
      const k = Math.min(1, (upTo - far[i - 1]) / (far[i] - far[i - 1]));
      g.lineWidth = Math.max(a[2], b[2]) * s;
      g.beginPath();
      g.moveTo(X(a[0]), Y(a[1]));
      g.lineTo(X(a[0] + (b[0] - a[0]) * k), Y(a[1] + (b[1] - a[1]) * k));
      g.stroke();
    }
  }

  const along = ({ line, far }: Route, at: number) => {
    const i = Math.max(
      1,
      far.findIndex((f) => f >= at),
    );
    const k = clamp((at - far[i - 1]) / (far[i] - far[i - 1]));
    return [0, 1].map((n) => line[i - 1][n] + (line[i][n] - line[i - 1][n]) * k);
  };

  /** The bare line between two strokes. */
  function trail(g: CanvasRenderingContext2D, route: Route, from: number, to: number) {
    if (to - from < 0.004) return;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const [x, y] = along(route, from + ((to - from) * i) / 40);
      g[i ? 'lineTo' : 'moveTo'](X(x), Y(y));
    }
    g.strokeStyle = '#f8782655';
    g.lineWidth = Math.max(7, 24 * s);
    g.stroke();
    g.strokeStyle = '#fff';
    g.lineWidth = Math.max(2, 7 * s);
    g.stroke();
  }

  /** The light at the point of the pen. */
  function nib(g: CanvasRenderingContext2D, [x, y]: number[], strength: number) {
    const r = Math.max(26, 80 * s);
    const glow = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), r);
    glow.addColorStop(0, '#fff');
    glow.addColorStop(0.16, '#ffd9a0e6');
    glow.addColorStop(0.42, '#f8782666');
    glow.addColorStop(1, '#f8782600');
    g.globalAlpha = strength;
    g.fillStyle = glow;
    g.fillRect(X(x) - r, Y(y) - r, r * 2, r * 2);
    g.globalAlpha = 1;
  }

  function drawBook(g: CanvasRenderingContext2D, t: number) {
    const warm = out(t / 0.4) * (1 - inOut((t - 0.6) / 0.9));
    if (warm > 0.005) {
      const r = Math.max(book.w, book.h) * 0.78;
      const halo = g.createRadialGradient(book.x, book.y, 2, book.x, book.y, r);
      halo.addColorStop(0, `rgba(251,166,76,${(0.55 * warm).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(243,88,36,${(0.2 * warm).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(243,88,36,0)');
      g.fillStyle = halo;
      g.fillRect(book.x - r, book.y - r, r * 2, r * 2);
    }
    const gone = inOut((t - 0.5) / 0.95);
    if (gone > 0.995) return;
    g.save();
    g.globalAlpha = 1 - gone;
    g.translate(book.x, book.y + gone * book.h * 0.16);
    g.scale(1 - gone * 0.1, 1 - gone * 0.1);
    const [w, h] = [blank.canvas.width / scale, blank.canvas.height / scale];
    g.drawImage(shade.canvas, -book.w / 2 - 130, -book.h / 2 - 130, book.w + 260, book.h + 260);
    g.drawImage(blank.canvas, -w / 2, -h / 2 + 1, w, h);
    g.restore();
  }

  return function draw(g: CanvasRenderingContext2D, t: number) {
    drawBook(g, t);

    const lit = inOut((t - LIGHT.at) / LIGHT.lasts);
    if (lit > 0) {
      const c = pieces.circle;
      g.save();
      g.beginPath();
      g.arc(X(905), Y(292), lit * 178 * s, 0, 7);
      g.clip();
      g.drawImage(c.c, c.x, c.y, c.w, c.h);
      g.restore();
    }

    // letters rise from where they stand
    for (const [name, at] of LETTERS) {
      const k = out((t - at) / 0.62);
      const p = pieces[name];
      if (k > 0.01) g.drawImage(p.c, 0, 0, p.c.width, p.c.height * k, p.x, p.y + p.h * (1 - k), p.w, p.h * k);
    }

    const down = inOut(t / 0.72);
    const first = clamp((t - 0.62) / 1.05);
    const a = first * first * (3 - 2 * first);
    const over = clamp((t - 1.66) / 0.24);
    const last = out((t - 1.88) / 0.95);
    if (a > 0) write(g, 'line', arch, a);
    if (last > 0) write(g, 'swash', swash, last);
    if (t < 1.4) trail(g, lead, inOut((t - 0.4) / 0.62), down);
    if (over > 0 && t < 2.1) trail(g, leap, clamp((t - 1.78) / 0.24), over);

    for (const [name, at, lasts] of WORDS) {
      const k = clamp((t - at) / lasts);
      const p = pieces[name];
      if (k > 0.01) g.drawImage(p.c, 0, 0, p.c.width * k, p.c.height, p.x, p.y, p.w * k, p.h);
    }

    for (const f of cast) {
      const u = clamp((t - f.leaves) / f.lasts);
      const couple = f === cast[0];
      if (couple && lit >= 1) continue;
      if (!f.side && u <= 0) continue;
      const k = inOut(u) * 0.75 + u * 0.25;
      const arc = Math.sin(Math.PI * k);
      const w = (f.from.w + (f.to.w - f.from.w) * k) * (1 + arc * 0.16);
      g.save();
      g.translate(
        f.from.x + (f.to.x - f.from.x) * k,
        f.from.y + (f.to.y - f.from.y) * k - arc * (couple ? 0.05 : 0.2) * place.h,
      );
      g.rotate(arc * 0.16 * (f.side || 0));
      // what was printed on a turned page is mirrored, and turns around on the way
      g.scale(f.side < 0 ? -Math.cos(Math.PI * inOut(u * 1.25)) || 0.001 : 1, 1);
      const seen = (f.side ? 1 : clamp(u * 5)) * (couple ? 1 - lit : 1);
      const warm = clamp(u / 0.3);
      const white = clamp((u - 0.45) / 0.4);
      [warm < 1 ? 1 : 0, white < 1 ? warm : 0, white].forEach((alpha, i) => {
        if (alpha <= 0.004) return;
        g.globalAlpha = seen * alpha;
        g.drawImage(f.looks[i], -w / 2, (-w * f.tall) / 2, w, w * f.tall);
      });
      g.restore();
    }

    const tip =
      down < 1 ? along(lead, down) : a < 1 ? along(arch, a) : over < 1 ? along(leap, over) : along(swash, last);
    nib(g, tip, clamp(t / 0.25) * (1 - clamp((t - 2.62) / 0.35)));
  };
}

export const FIGURES = PAGES.map((who) => `/assets/${who}.svg`);
export const PARTS = '/assets/logo-parts.png';
