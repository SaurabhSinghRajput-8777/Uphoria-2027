import { clamp } from '@/lib/motion';

/** The pages of the loading book, in the order they turn. */
export const PAGES = ['couple', 'girl', 'boy'];

// how far the cover shows around the pages, as for .loader in globals.css
const RIM = { side: 9, top: 7, bottom: 9 };

export const LANDED = 2.85; // everything has arrived in the logo

const out = (u: number) => 1 - (1 - clamp(u)) ** 3;
export const inOut = (u: number) => (clamp(u) < 0.5 ? 4 * clamp(u) ** 3 : 1 - (2 - 2 * clamp(u)) ** 3 / 2);

export function scratch(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c.getContext('2d', { willReadFrequently: true })!;
}

/** One of the small triangles that the story line converts into to form the logo. */
export type Crumb = { x: number; y: number; corners: number[] };

/** Generates small triangle shapes for the logo shards. */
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
function paint(w: number, h: number, scale: number, figures: (HTMLImageElement | null)[]) {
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

type StoryLineOptions = {
  w: number;
  h: number;
  x: number;
  y: number;
  scale: number;
  logo: { x: number; y: number; w: number; h: number };
  figures: (HTMLImageElement | null)[];
};

function cubic(p0: number, p1: number, p2: number, p3: number, u: number) {
  const m = 1 - u;
  return m * m * m * p0 + 3 * m * m * u * p1 + 3 * m * u * u * p2 + u * u * u * p3;
}

/**
 * Keeps the open book intact and draws a continuous story line out of its spine that sweeps across
 * and converts into the Uphoria logo.
 */
export function unfurlBook({ w, h, x: bookX, y: bookY, scale, logo, figures }: StoryLineOptions) {
  const front = paint(w, h, scale, figures);

  // soft shadow under the book
  const shade = scratch((w + 260) / 4, (h + 260) / 4);
  shade.shadowColor = '#25000fb0';
  shade.shadowBlur = 15;
  shade.shadowOffsetX = 2000;
  shade.shadowOffsetY = 7.5;
  shade.fillRect(130 / 4 - 2000, 130 / 4, w / 4, h / 4);

  // Phase 1 (s in [0, 0.35]): emerges from the spine and arcs smoothly to the left side of the logo
  const lead = [
    [bookX, bookY + h * 0.06],
    [bookX - w * 0.15, bookY - h * 0.92],
    [logo.x - logo.w * 0.04, logo.y - logo.h * 0.18],
    [logo.x + logo.w * 0.03, logo.y + logo.h * 0.56],
  ] as const;

  // Phase 2 (s in [0.35, 1]): glides across the logo from left to right along a gentle ribbon wave
  const sweepAt = (u: number): [number, number] => [
    logo.x + logo.w * (0.03 + 0.94 * u),
    logo.y + logo.h * (0.56 - 0.16 * Math.sin(Math.PI * u) - 0.06 * Math.sin(Math.PI * 2 * u)),
  ];

  const SPLIT = 0.35;
  const LINE_END = 1.95;

  const pointAt = (s: number): [number, number] => {
    const q = clamp(s);
    if (q <= SPLIT) {
      const u = q / SPLIT;
      return [
        cubic(lead[0][0], lead[1][0], lead[2][0], lead[3][0], u),
        cubic(lead[0][1], lead[1][1], lead[2][1], lead[3][1], u),
      ];
    }
    return sweepAt((q - SPLIT) / (1 - SPLIT));
  };

  return {
    /** Where the story line passes near horizontal fraction `fx` (0..1 across the logo), and when its tip reaches there. */
    spawnAt(fx: number) {
      const u = clamp(fx);
      const s = SPLIT + (1 - SPLIT) * u;
      const [x, y] = sweepAt(u);
      const q = s < 0.5 ? (s / 4) ** (1 / 3) : 1 - ((1 - s) / 4) ** (1 / 3);
      return { x, y, at: q * LINE_END };
    },
    draw(g: CanvasRenderingContext2D, t: number) {
      // warm glow at the spine as the line begins to emerge
      const glow = out(t / 0.45) * (1 - inOut((t - 0.55) / 0.95));
      if (glow > 0.005) {
        const radius = Math.max(w, h) * 0.72;
        const halo = g.createRadialGradient(bookX, bookY, 2, bookX, bookY, radius);
        halo.addColorStop(0, `rgba(251, 166, 76, ${(0.45 * glow).toFixed(3)})`);
        halo.addColorStop(0.5, `rgba(243, 88, 36, ${(0.18 * glow).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(243, 88, 36, 0)');
        g.fillStyle = halo;
        g.beginPath();
        g.arc(bookX, bookY, radius, 0, Math.PI * 2);
        g.fill();
      }

      // the book stays completely whole and intact, softly fading out only after the line has left it
      const bookAlpha = 1 - inOut((t - 0.55) / 0.95);
      if (bookAlpha > 0.005) {
        const bw = w + RIM.side * 2;
        const bh = h + RIM.top + RIM.bottom;
        g.save();
        g.globalAlpha = bookAlpha;
        g.drawImage(shade.canvas, bookX - w / 2 - 130, bookY - h / 2 - 130, w + 260, h + 260);
        g.drawImage(front.canvas, bookX - w / 2 - RIM.side, bookY - h / 2 - RIM.top, bw, bh);
        g.restore();
      }

      // the unbroken story line drawing out from the book and converting into the logo
      const head = inOut(clamp(t / LINE_END));
      const tail = inOut(clamp((t - 0.55) / (LINE_END - 0.25)));
      if (head > tail + 0.003 && tail < 1) {
        const steps = 64;
        const grad = g.createLinearGradient(
          logo.x,
          bookY,
          logo.x + logo.w,
          logo.y + logo.h * 0.5,
        );
        grad.addColorStop(0, '#fba64c');
        grad.addColorStop(0.45, '#f87826');
        grad.addColorStop(1, '#ffffff');

        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.globalAlpha = 1 - inOut((t - (LINE_END + 0.1)) / 0.55);

        // soft outer ember glow along the line
        g.beginPath();
        for (let i = 0; i <= steps; i++) {
          const s = tail + ((head - tail) * i) / steps;
          const [px, py] = pointAt(s);
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.lineWidth = 10;
        g.strokeStyle = 'rgba(248, 120, 38, 0.28)';
        g.stroke();

        // crisp luminous story thread
        g.lineWidth = 3.2;
        g.strokeStyle = grad;
        g.stroke();

        // glowing tip at the front of the line
        if (head < 0.99) {
          const [hx, hy] = pointAt(head);
          const tip = g.createRadialGradient(hx, hy, 0, hx, hy, 18);
          tip.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          tip.addColorStop(0.4, 'rgba(251, 166, 76, 0.55)');
          tip.addColorStop(1, 'rgba(251, 166, 76, 0)');
          g.fillStyle = tip;
          g.beginPath();
          g.arc(hx, hy, 18, 0, Math.PI * 2);
          g.fill();
        }
        g.restore();
      }
    },
  };
}
