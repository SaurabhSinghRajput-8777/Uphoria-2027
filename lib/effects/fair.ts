import { ACTIVATION, BRANDS, ENTRY, FIELD, FOOD, RIDES } from '@/lib/fair';

/* Kinds of surface, as the campus shader knows them. */
const WHITE = 20;
const PAVED = 95;
const LIT = 100;
const BRIGHT = 160;

type P3 = [u: number, y: number, n: number];

/** The stalls and rides of the Cricket Ground as plain triangles, in the same form as the campus model. */
export function fairModel(toWorld: (u: number, n: number) => number[]) {
  const [x0, z0] = toWorld(FIELD.west - 20, FIELD.far - 20);
  const box = new Float32Array([x0 - 100, -2, z0 - 150, 300]);
  const out: number[] = [];
  const point = ([u, y, n]: P3, kind: number) => {
    const [x, z] = toWorld(u, n);
    out.push(...[x - box[0], y - box[1], z - box[2]].map((v) => Math.round((v / box[3]) * 65535)), kind);
  };
  const face = (kind: number, ...p: P3[]) => {
    for (let i = 2; i < p.length; i++) [p[0], p[i - 1], p[i]].forEach((q) => point(q, kind));
  };
  /** A block that may narrow towards the top. */
  const block = (kind: number, u: number, n: number, w: number, d: number, y0: number, y1: number, top = 1) => {
    const ring = (y: number, k: number): P3[] =>
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [u + (a * w * k) / 2, y, n + (b * d * k) / 2]); // prettier-ignore
    const [low, high] = [ring(y0, 1), ring(y1, top)];
    for (let i = 0; i < 4; i++) face(kind, low[i], low[(i + 1) % 4], high[(i + 1) % 4], high[i]);
    face(kind, ...high);
  };
  const disc = (kind: number, u: number, n: number, r: number, y0: number, y1: number, r1 = r) => {
    const at = (i: number, y: number, k: number): P3 => [u + Math.cos((i / 20) * 6.2832) * k, y, n + Math.sin((i / 20) * 6.2832) * k]; // prettier-ignore
    for (let i = 0; i < 20; i++) {
      face(kind, at(i, y0, r), at(i + 1, y0, r), at(i + 1, y1, r1), at(i, y1, r1));
      face(kind, [u, y1, n], at(i, y1, r1), at(i + 1, y1, r1));
    }
  };
  /** A straight beam. */
  const beam = (kind: number, a: P3, b: P3, t = 0.35) => {
    for (const [du, dn, dy] of [[t, 0, 0], [0, t, 0], [0, 0, t]])
      face(kind, [a[0] - du, a[1] - dy, a[2] - dn], [a[0] + du, a[1] + dy, a[2] + dn], [b[0] + du, b[1] + dy, b[2] + dn], [b[0] - du, b[1] - dy, b[2] - dn]); // prettier-ignore
  };

  for (const { x, z } of [...FOOD, ...BRANDS]) {
    block(WHITE, x, z, 3.05, 3.05, 0, 2.7);
    block(BRIGHT, x, z, 3.9, 3.9, 2.7, 4.6, 0.1);
  }
  const { x, z, side } = ACTIVATION;
  block(PAVED, x, z, side, side, 0, 0.4);
  const h = side / 2;
  for (const s of [-1, 1]) {
    for (const f of [-1, 1]) beam(WHITE, [x + s * h, 0, z + f * h], [x + s * h, 5.6, z + f * h], 0.3);
    beam(WHITE, [x - h, 5.6, z + s * h], [x + h, 5.6, z + s * h], 0.3);
    beam(WHITE, [x + s * h, 5.6, z - h], [x + s * h, 5.6, z + h], 0.3);
    block(WHITE, ENTRY.x + s * 5.4, ENTRY.z, 1.2, 1.2, 0, 7.4);
  }
  block(BRIGHT, ENTRY.x, ENTRY.z, 12, 1, 5.5, 7.8);

  for (const r of Object.values(RIDES)) block(PAVED, r.x, r.z, r.w, r.d, 0, 0.5);
  const { columbus: c, breakDance: b, crossSwing: w } = RIDES;
  for (const s of [-1, 1]) {
    for (const f of [-1, 1]) beam(WHITE, [c.x + s * 3.4, 0, c.z + f * 6], [c.x + s * 2.6, 11, c.z], 0.3);
    // the ship, in slices from the middle out to the bow
    for (let i = 0; i < 6; i++) {
      const at = (k: number) => [2.4 + ((k / 6) * (k / 6)) * 2.6, c.z + s * k * 1.1]; // prettier-ignore
      const [y0, n0] = at(i);
      const [y1, n1] = at(i + 1);
      for (const f of [-1.4, 1.4]) face(BRIGHT, [c.x + f, y0, n0], [c.x + f, y1, n1], [c.x + f, y1 + 1.7, n1], [c.x + f, y0 + 1.7, n0]); // prettier-ignore
      face(BRIGHT, [c.x - 1.4, y0 + 0.9, n0], [c.x + 1.4, y0 + 0.9, n0], [c.x + 1.4, y1 + 0.9, n1], [c.x - 1.4, y1 + 0.9, n1]); // prettier-ignore
    }
    beam(WHITE, [c.x, 11, c.z], [c.x, 4.4, c.z + s * 4.4], 0.2);
  }
  disc(LIT, b.x, b.z, 6.2, 1, 1.8);
  disc(WHITE, b.x, b.z, 0.8, 1.8, 6, 0.4);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.2832;
    disc(BRIGHT, b.x + Math.cos(a) * 4.4, b.z + Math.sin(a) * 4.4, 0.9, 1.8, 3.1);
    const q = (i / 4) * 6.2832;
    if (i > 3) continue;
    const tip = (r: number, y: number): P3 => [w.x + Math.cos(q) * r, y, w.z + Math.sin(q) * r];
    beam(BRIGHT, tip(0, 10.6), tip(5, 10.6), 0.35);
    for (const r of [2.8, 4.9]) {
      beam(WHITE, tip(r, 10.5), tip(r + 2.3, 5), 0.1);
      block(BRIGHT, tip(r + 2.3, 0)[0], tip(r + 2.3, 0)[2], 1, 1, 4.2, 5.4);
    }
  }
  disc(WHITE, w.x, w.z, 0.8, 0, 10.4, 0.5);
  disc(BRIGHT, w.x, w.z, 1.5, 10.4, 12.6, 0.1);

  return { box, vertices: new Uint16Array(out), count: out.length / 4 };
}
