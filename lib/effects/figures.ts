/* Sand on a plate that hums with sound gathers along the lines that stay still.
   Each figure below is zero on those lines. x and y run from -1 to 1 across the plate. */
type Figure = (x: number, y: number) => number;
const { PI, cos, sin, hypot, atan2, sqrt, abs, exp, random } = Math;

/** rings pulled into n petals */
const petals =
  (n: number, rings: number, pull: number, turn = 0): Figure =>
  (x, y) => {
    const r = hypot(x, y);
    return cos(rings * PI * r + pull * r * cos(n * (atan2(y, x) + turn)));
  };
/** hearts inside hearts, for the 14th of February */
const hearts: Figure = (x, y) => cos(6.4 * PI * hypot(x, -1.12 * y - 0.72 * sqrt(abs(x)) + 0.14));
/** the classic square plate */
const plate =
  (n: number, m: number): Figure =>
  (x, y) =>
    cos(n * PI * x) * cos(m * PI * y) - cos(m * PI * x) * cos(n * PI * y);
/** n waves crossing in the middle */
const star =
  (n: number, k: number): Figure =>
  (x, y) => {
    let v = 0;
    for (let i = 0; i < n; i++) v += cos(k * (x * cos((i * PI) / n) + y * sin((i * PI) / n)));
    return v - 0.35;
  };

/** a wreath with n loops, braided from two waves */
const wreath =
  (n: number): Figure =>
  (x, y) => {
    const r = hypot(x, y);
    const a = cos(n * atan2(y, x)) * 0.075;
    const lines = [r - 0.8 - a, r - 0.8 + a, r - 0.8 - a * 0.4, r - 0.8 + a * 0.4, r - 0.93, r - 0.67];
    return 3 * Math.min(...lines.map(abs));
  };

/** For each day: the pattern around the date, then one figure for each act of the night. */
export const figures: Figure[][] = [
  [wreath(14), hearts, petals(4, 6, 5.5, PI / 4), petals(6, 5, 6), petals(10, 6, 5)],
  [wreath(15), plate(3, 5), plate(2, 7), plate(5, 8)],
  [wreath(16), star(5, 26), star(8, 32)],
];

export const GRAINS = 17000;

/** Draws the date: red on it, blue just beside it, clear away from it. */
export function dateMask(text: string, font: string) {
  const S = 320;
  const c = Object.assign(document.createElement('canvas'), {
    width: S,
    height: S,
  });
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.font = `${S * 0.56}px ${font}`;
  g.textAlign = 'center';
  const m = g.measureText(text);
  const x = S / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  const y = S / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  g.lineWidth = S * 0.075;
  g.lineJoin = 'round';
  g.strokeStyle = '#00f';
  g.strokeText(text, x, y);
  g.fillStyle = '#f00';
  g.fillText(text, x, y);
  return g.getImageData(0, 0, S, S);
}

/** Shares the grains out over a figure. With a date, the middle of the plate spells it. */
export function settle(figure: Figure, date?: ImageData) {
  const spots: [number, number, number][] = [];
  const onDate = date ? GRAINS * 0.46 : 0;
  let inDate = 0;
  for (let tries = 0; spots.length < GRAINS && tries < 900000; tries++) {
    const x = random() * 2 - 1;
    const y = random() * 2 - 1;
    if (hypot(x, y) > 0.97) continue;
    const at = date ? ((((y + 1) / 2) * date.height) | 0) * date.width + ((((x + 1) / 2) * date.width) | 0) : 0;
    if (date && date.data[at * 4] > 128) {
      if (inDate >= onDate) continue;
      inDate++;
    } else {
      if (date && date.data[at * 4 + 2] > 90) continue;
      if (spots.length - inDate >= GRAINS - onDate) continue;
      const f = figure(x, y);
      const e = 0.004;
      const slope = hypot(figure(x + e, y) - f, figure(x, y + e) - f) / e;
      const away = abs(f) / (slope + 0.4); // about how far the nearest quiet line is
      if (random() > exp(-((away / 0.0085) ** 2)) + 0.003) continue;
    }
    spots.push([x, y, ((atan2(y, x) / PI + 1) * 30) | 0]);
  }
  // neighbours stay neighbours, so the grains flow from one figure to the next
  spots.sort((a, b) => a[2] - b[2] || hypot(a[0], a[1]) - hypot(b[0], b[1]));
  const out = new Float32Array(GRAINS * 2);
  for (let i = 0; i < GRAINS; i++) {
    const p = spots[((i / GRAINS) * spots.length) | 0];
    out[i * 2] = p[0];
    out[i * 2 + 1] = p[1];
  }
  return out;
}
