import { clamp } from '@/lib/motion';

/** The pages of the loading book, in the order they turn. */
export const PAGES = ['couple', 'girl', 'boy'];

// how far the cover shows around the pages, as for .loader in globals.css
const RIM = { side: 9, top: 7, bottom: 9 };

export const out = (u: number) => 1 - (1 - clamp(u)) ** 3;
export const inOut = (u: number) => (clamp(u) < 0.5 ? 4 * clamp(u) ** 3 : 1 - (2 - 2 * clamp(u)) ** 3 / 2);

export function scratch(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c.getContext('2d', { willReadFrequently: true })!;
}

/** One of the small triangles that the pointer can scatter. */
export type Crumb = { x: number; y: number; corners: number[] };

/** Cuts an area into small triangles, no two alike. */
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

function box(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, corners: number[]) {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, corners);
  else g.rect(x, y, w, h);
  g.fill();
}

/** Paints the open book as the page shows it. The origin is the middle of the fold. */
export function paint(w: number, h: number, scale: number, figures: (HTMLImageElement | null)[]) {
  const g = scratch((w + RIM.side * 2) * scale, (h + RIM.top + RIM.bottom) * scale);
  g.setTransform(scale, 0, 0, scale, (w / 2 + RIM.side) * scale, (h / 2 + RIM.top) * scale);
  const cover = g.createLinearGradient(-w / 2 - RIM.side, 0, w / 2 + RIM.side, 0);
  ['#c71c2c', '#8f0b21', '#51011f', '#8f0b21', '#c71c2c'].forEach((c, i) =>
    cover.addColorStop([0, 0.47, 0.5, 0.53, 1][i], c),
  );
  g.fillStyle = cover;
  box(g, -w / 2 - RIM.side, -h / 2 - RIM.top, w + RIM.side * 2, h + RIM.top + RIM.bottom, [7]);
  g.fillStyle = '#d9b3bb'; // under the fold, or the cover shows between the pages
  g.fillRect(-1, -h / 2, 2, h);
  figures.forEach((figure, i) => {
    const side = i ? 1 : -1;
    const paper = g.createLinearGradient(0, 0, (side * w) / 2, 0);
    paper.addColorStop(0, '#d9b3bb');
    paper.addColorStop(0.24, '#fff');
    g.fillStyle = paper;
    box(g, i ? 0 : -w / 2, -h / 2, w / 2, h, i ? [0, 4, 4, 0] : [4, 0, 0, 4]);
    if (!figure?.naturalWidth) return;
    const fit = Math.min((w * 0.34) / figure.naturalWidth, (h * 0.6) / figure.naturalHeight);
    const print = scratch(figure.naturalWidth * fit * scale, figure.naturalHeight * fit * scale);
    print.drawImage(figure, 0, 0, print.canvas.width, print.canvas.height);
    print.globalCompositeOperation = 'source-in';
    print.fillStyle = '#a40733';
    print.fillRect(0, 0, print.canvas.width, print.canvas.height);
    g.save();
    g.translate((side * w) / 4, 0);
    g.scale(side, 1); // the left page has been turned over, so its print is mirrored
    const [pw, ph] = [figure.naturalWidth * fit, figure.naturalHeight * fit];
    g.drawImage(print.canvas, -pw / 2, -ph / 2, pw, ph);
    g.restore();
  });
  return g;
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
    effect!.updateTiming({ iterations: (n * turn + 2 - Number(delay)) / cycle, fill: 'forwards' });
  }
  return { at: performance.now() + n * turn - time, open: [(n + 1) % PAGES.length, (n + 2) % PAGES.length] };
}
