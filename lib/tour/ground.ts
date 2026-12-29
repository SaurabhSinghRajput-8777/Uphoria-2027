import * as THREE from 'three';
import { ACTIVATION, BRANDS, ENTRY, FIELD, FOOD, RIDES, STALL } from '@/lib/fair';

type P3 = [x: number, y: number, z: number];
type Paint = Record<'plum' | 'claret' | 'red' | 'white' | 'ember' | 'light', THREE.Material>;

/** What the rest of the decor lends to this part of it. */
export type Kit = {
  scene: THREE.Scene;
  paint: Paint;
  small: boolean;
  rnd: () => number;
  mesh: (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, turn?: number, parent?: THREE.Object3D) => THREE.Mesh; // prettier-ignore
  weld: (group: THREE.Object3D) => void;
  sign: (text: string, w?: number) => THREE.Material;
  stall: (x: number, z: number, turn: number, name: THREE.Material, wide: number, parent: THREE.Object3D) => void;
  strand: (a: P3, b: P3, sag: number, bunting?: boolean) => void;
  pole: (x: number, z: number, h: number) => void;
  bulb: (x: number, y: number, z: number, size?: number) => void;
  pool: (x: number, z: number, r: number, color: string, power: number) => void;
  huddle: (x: number, z: number, n: number, r?: number) => void;
  block: (x: number, z: number, r: number) => void;
  beam: (x: number, y: number, z: number, base: number, scale?: number, lean?: number) => void;
};

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

/** The Cricket Ground: stalls, rides, the activation area and the way in. Returns what moves the rides. */
export function dressGround(kit: Kit) {
  const { scene, paint, rnd, mesh, weld, sign, stall, strand, pole, bulb, pool, huddle, block, beam } = kit;
  const { plum, claret, red, white, ember, light } = paint;
  const lamp = new THREE.MeshBasicMaterial({ color: '#ffd9a0' });
  const lampShape = new THREE.SphereGeometry(0.11, 6, 5);
  const fixed = new THREE.Group(); // everything that stands still, drawn together
  scene.add(fixed);

  /** A round bar from one point to another. */
  const bar = (a: P3, b: P3, r: number, m: THREE.Material, parent: THREE.Object3D) => {
    const from = new THREE.Vector3(...a);
    const way = new THREE.Vector3(...b).sub(from);
    const o = mesh(new THREE.CylinderGeometry(r, r, way.length(), 7), m, 0, 0, 0, 0, parent);
    o.position.copy(from).addScaledVector(way, 0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.normalize());
  };
  /** Someone sitting in a ride. */
  const rider = (x: number, y: number, z: number, parent: THREE.Object3D) => {
    mesh(new THREE.CapsuleGeometry(0.19, 0.4, 2, 6), [white, red, ember, light][Math.floor(rnd() * 4)], x, y + 0.3, z, 0, parent); // prettier-ignore
    mesh(new THREE.SphereGeometry(0.15, 7, 6), plum, x, y + 0.82, z, 0, parent);
  };

  /* ---------- stalls ---------- */
  FOOD.forEach(({ x, z }, i) => stall(x, z, Math.PI, sign(`Food ${i + 1}`, 632), STALL, fixed));
  const yours = sign('Your brand here', 632);
  BRANDS.forEach(({ x, z }) => stall(x, z, Math.PI / 2, yours, STALL, fixed));

  /* ---------- the way in, from the campus road ---------- */
  {
    const { x, z } = ENTRY;
    for (const s of [-1, 1]) {
      mesh(box(0.9, 7.4, 0.9), claret, x + s * 5.4, 3.7, z, 0, fixed);
      mesh(box(1.3, 0.5, 1.3), plum, x + s * 5.4, 0.25, z, 0, fixed);
      for (let y = 1; y < 7.2; y += 0.9) for (const f of [-1, 1]) bulb(x + s * 5.4, y, z + f * 0.52, 1.2);
      block(x + s * 5.4, z, 0.9);
      pool(x + s * 5, z + 3, 13, '#f87826', 0.55);
      pool(x + s * 5, z - 3, 13, '#f87826', 0.55);
    }
    mesh(box(11.7, 2.1, 0.7), plum, x, 6.6, z, 0, fixed);
    mesh(box(11.9, 0.18, 0.9), ember, x, 7.7, z, 0, fixed);
    mesh(box(11.9, 0.18, 0.9), ember, x, 5.5, z, 0, fixed);
    mesh(box(3.3, 0.95, 0.4), red, x, 4.9, z, 0, fixed);
    for (const f of [-1, 1]) {
      const turn = f > 0 ? 0 : Math.PI;
      mesh(new THREE.PlaneGeometry(10.2, 1.75), sign('Cricket Ground', 1026), x, 6.6, z + f * 0.37, turn, fixed);
      mesh(new THREE.PlaneGeometry(3.05, 0.85), sign('Entry', 632), x, 4.9, z + f * 0.22, turn, fixed);
      for (let k = 0; k <= 12; k++) bulb(x - 5.8 + (k * 11.6) / 12, 7.8, z + f * 0.4, 1.3);
    }
  }

  /* ---------- lights around the field ---------- */
  {
    const { west, east, road, far } = FIELD;
    const ring: [number, number][] = [
      [ENTRY.x + 5.4, road], [east, road], [east, -60], [east, -84], [east, far], [134, far], [114, far - 2],
      [93, far - 2], [75, far - 3], [58, far - 3], [west, far], [west, -84], [west, -60], [west, road], [62, road],
      [80, road], [98, road], [116, road], [ENTRY.x - 5.4, road],
    ]; // prettier-ignore
    ring.forEach(([x, z], i) => {
      const last = i === ring.length - 1;
      if (i && !last) pole(x, z, 6.4);
      if (!last) strand([x, 6.3, z], [ring[i + 1][0], 6.3, ring[i + 1][1]], 1.2, i % 2 === 0);
    });
  }

  /* ---------- the activation area: an open square under lights ---------- */
  {
    const { x, z, side } = ACTIVATION;
    const h = side / 2;
    mesh(box(side, 0.12, side), claret, x, 0.06, z, 0, fixed);
    for (const [a, b] of [[-h, -h], [h, -h], [h, h], [-h, h]]) {
      mesh(box(0.34, 5.6, 0.34), white, x + a, 2.8, z + b, 0, fixed);
      block(x + a, z + b, 0.5);
      // lines of light out over the field
      strand([x + a, 5.6, z + b], [x + Math.sign(a) * 34, 6.3, z + (b > 0 ? 35.2 : -2)], 2.2, true);
    } // prettier-ignore
    for (const s of [-1, 1]) {
      mesh(box(side + 0.3, 0.34, 0.34), white, x, 5.6, z + s * h, 0, fixed);
      mesh(box(0.34, 0.34, side), white, x + s * h, 5.6, z, 0, fixed);
      strand([x - h, 5.6, z - s * h], [x + h, 5.6, z + s * h], 0.9);
      for (let k = 0; k <= 10; k++) {
        bulb(x - h + (k * side) / 10, 5.85, z + s * h, 1.3);
        bulb(x + s * h, 5.85, z - h + (k * side) / 10, 1.3);
      }
    }
    const name = sign('Activation area', 1026);
    mesh(new THREE.PlaneGeometry(7, 1.2), name, x, 4.75, z + h + 0.19, 0, fixed);
    mesh(new THREE.PlaneGeometry(7, 1.2), name, x + h + 0.19, 4.75, z, Math.PI / 2, fixed);
    mesh(box(7.1, 1.3, 0.1), red, x, 4.75, z + h + 0.1, 0, fixed);
    mesh(box(0.1, 1.3, 7.1), red, x + h + 0.1, 4.75, z, 0, fixed);
    pool(x, z, 15, '#fba64c', 0.75);
    huddle(x - 2.6, z - 1.5, 5, 1.2);
    huddle(x + 3, z + 2.2, 4, 1);
  }

  /** The floor, the rail of lamps and the name of a ride. */
  const base = ({ name, x, z, w, d }: (typeof RIDES)[keyof typeof RIDES]) => {
    mesh(box(w, 0.4, d), plum, x, 0.2, z, 0, fixed);
    for (const s of [-1, 1]) {
      mesh(box(w, 0.08, 0.08), light, x, 1.35, z + s * (d / 2 - 0.1), 0, fixed);
      mesh(box(0.08, 0.08, d), light, x + s * (w / 2 - 0.1), 1.35, z, 0, fixed);
      for (let k = 0; k <= 6; k++) {
        bulb(x - w / 2 + (k * w) / 6, 1.4, z + s * (d / 2), 1.1);
        bulb(x + s * (w / 2), 1.4, z - d / 2 + (k * d) / 6, 1.1);
      }
    }
    const front = z + d / 2 + 0.5;
    for (const s of [-1, 1]) mesh(box(0.2, 3.7, 0.2), white, x + s * 2.7, 1.85, front - 0.1, 0, fixed);
    mesh(box(5.7, 1.1, 0.12), red, x, 3.3, front, 0, fixed);
    mesh(new THREE.PlaneGeometry(5.5, 0.94), sign(name, 1026), x, 3.3, front + 0.07, 0, fixed);
    pool(x, z, Math.max(w, d) * 1.35, '#f35824', 1);
    pool(x, z, Math.max(w, d) * 0.7, '#fba64c', 0.7);
    beam(x, 1, z - d / 2 - 1.5, -0.25, 0.9);
    pool(x, front + 3, 10, '#fba64c', 0.6);
    block(x, z, Math.max(w, d) / 2 + 0.5);
    huddle(x - 3.4, front + 3, 3 + Math.floor(rnd() * 3), 0.9);
    huddle(x + 3, front + 2.6, 3, 0.8);
  };

  /* ---------- Columbus: a ship that swings between two frames ---------- */
  const ship = new THREE.Group();
  {
    const { x, z } = RIDES.columbus;
    const top = 11;
    base(RIDES.columbus);
    for (const s of [-1, 1]) {
      for (const f of [-1, 1]) bar([x + s * 3.6, 0.3, z + f * 6], [x + s * 2.6, top, z], 0.24, white, fixed);
      bar([x + s * 3.3, 3.6, z - 4.2], [x + s * 3.3, 3.6, z + 4.2], 0.13, white, fixed);
      for (const f of [-1, 1])
        for (let k = 1; k < 9; k++) bulb(x + s * (3.85 - k * 0.11), 0.3 + k * 1.19, z + f * 6 * (1 - k / 9), 1.2);
    }
    bar([x - 2.9, top, z], [x + 2.9, top, z], 0.3, ember, fixed);
    ship.position.set(x, top, z);
    scene.add(ship);
    const side = (deep: number, high: number, thick: number) => {
      const s = new THREE.Shape();
      s.moveTo(-6.4, -6.2 + high);
      s.quadraticCurveTo(0, -11.4 - deep, 6.4, -6.2 + high);
      s.lineTo(5.9, -6.9 + high);
      s.quadraticCurveTo(0, -9.6, -5.9, -6.9 + high);
      const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 14 });
      g.translate(0, 0, -thick / 2);
      return g.rotateY(-Math.PI / 2);
    };
    mesh(side(0.5, 0, 2.6), red, 0, 0, 0, 0, ship);
    mesh(side(0, 0.5, 2.9), light, 0, 0.12, 0, 0, ship);
    for (const f of [-1, 1]) {
      bar([0, -6.4, f * 5.9], [0, -4.1, f * 7], 0.16, ember, ship); // stem and stern
      mesh(new THREE.SphereGeometry(0.36, 9, 7), light, 0, -4, f * 7, 0, ship);
      for (const s of [-1, 1]) bar([s * 1.2, 0, 0], [s * 1.2, -7.1, f * 4.2], 0.11, white, ship);
    }
    for (let row = -3; row <= 3; row++) {
      const y = -8.05 + row * row * 0.085;
      mesh(box(2.3, 0.7, 0.14), claret, 0, y + 0.3, row * 1.35 + 0.3, 0, ship);
      for (const s of [-0.62, 0.05, 0.7]) if (rnd() > 0.2) rider(s, y, row * 1.35, ship);
    }
    for (let k = -8; k <= 8; k++) {
      const t = k / 8;
      for (const s of [-1, 1]) mesh(lampShape, lamp, s * 1.5, -8.35 + t * t * 2.35, t * 5.9, 0, ship);
    }
    weld(ship);
  }

  /* ---------- Break Dance: a leaning floor that turns one way, with four crosses of cars turning the other ---------- */
  const floor = new THREE.Group();
  const crosses: THREE.Group[] = [];
  {
    const { x, z } = RIDES.breakDance;
    base(RIDES.breakDance);
    mesh(new THREE.CylinderGeometry(2.4, 3.4, 1.1, 20), claret, x, 0.85, z, 0, fixed);
    const lean = new THREE.Group();
    lean.position.set(x, 1.75, z);
    lean.rotation.set(0.11, 0, -0.05); // the high side is at the back, so the floor can be seen
    scene.add(lean);
    lean.add(floor);
    const deck = new THREE.Group();
    floor.add(deck);
    mesh(new THREE.CylinderGeometry(6.2, 6, 0.3, 40), red, 0, 0, 0, 0, deck);
    mesh(new THREE.CylinderGeometry(6.3, 6.3, 0.12, 40), light, 0, -0.04, 0, 0, deck);
    mesh(new THREE.CylinderGeometry(0.5, 0.8, 3.6, 14), claret, 0, 1.9, 0, 0, deck);
    mesh(new THREE.SphereGeometry(0.95, 16, 12), light, 0, 4.2, 0, 0, deck);
    for (let k = 0; k < 32; k++) {
      const a = (k / 32) * Math.PI * 2;
      mesh(lampShape, lamp, Math.cos(a) * 6.3, 0.16, Math.sin(a) * 6.3, 0, deck);
      if (k % 4 === 0) bar([0, 0.18, 0], [Math.cos(a) * 6, 0.18, Math.sin(a) * 6], 0.06, light, deck);
    }
    weld(deck);
    for (let q = 0; q < 4; q++) {
      const cross = new THREE.Group();
      const a = (q / 4) * Math.PI * 2;
      cross.position.set(Math.cos(a) * 3.65, 0.25, Math.sin(a) * 3.65);
      mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.5, 12), plum, 0, 0.2, 0, 0, cross);
      for (let c = 0; c < 4; c++) {
        const b = (c / 4) * Math.PI * 2;
        const [cx, cz] = [Math.cos(b) * 1.5, Math.sin(b) * 1.5];
        bar([0, 0.3, 0], [cx, 0.3, cz], 0.1, white, cross);
        const tub = [ember, white, claret, ember][q];
        mesh(new THREE.CylinderGeometry(0.62, 0.45, 0.6, 12), tub, cx, 0.5, cz, 0, cross);
        const back = mesh(new THREE.CylinderGeometry(0.66, 0.62, 0.7, 12, 1, true, -1.2, 2.4), light, cx, 1.05, cz, 0, cross); // prettier-ignore
        back.rotation.y = Math.PI / 2 - b;
        if (rnd() > 0.15) rider(cx, 0.55, cz, cross);
      }
      weld(cross);
      floor.add(cross);
      crosses.push(cross);
    }
  }

  /* ---------- Cross Swing: seats on ropes under a turning cross ---------- */
  const swing = new THREE.Group();
  {
    const { x, z } = RIDES.crossSwing;
    base(RIDES.crossSwing);
    mesh(new THREE.CylinderGeometry(0.45, 0.75, 10.4, 14), white, x, 5.4, z, 0, fixed);
    mesh(new THREE.CylinderGeometry(1.3, 1.8, 1.4, 16), claret, x, 0.9, z, 0, fixed);
    for (let k = 1; k < 9; k++) bulb(x, 1.4 + k, z + 0.75 - k * 0.03, 1.4);
    swing.position.set(x, 10.4, z);
    scene.add(swing);
    mesh(new THREE.CylinderGeometry(1.5, 0.9, 1, 18), red, 0, 0, 0, 0, swing);
    mesh(new THREE.ConeGeometry(1.5, 1.4, 18), light, 0, 1.2, 0, 0, swing);
    for (let q = 0; q < 4; q++) {
      const arm = new THREE.Group();
      arm.rotation.y = (q / 4) * Math.PI * 2;
      swing.add(arm);
      mesh(box(5.1, 0.34, 0.42), ember, 2.6, 0.1, 0, 0, arm);
      bar([0.4, 1.3, 0], [4.8, 0.2, 0], 0.07, white, arm);
      for (let k = 0; k < 7; k++) mesh(lampShape, lamp, 1.6 + k * 0.58, 0.33, 0, 0, arm);
      for (const r of [2.7, 3.8, 4.9])
        for (const s of [-0.32, 0.32]) {
          // flung outwards, so the ropes hang at an angle
          const [sx, sy] = [r + 2.3, -6];
          bar([r, 0, s], [sx, sy + 0.9, s * 1.2], 0.025, white, arm);
          if (s > 0) continue;
          mesh(box(0.5, 0.1, 1), red, sx, sy, 0, 0, arm);
          mesh(box(0.1, 0.7, 1), red, sx + 0.25, sy + 0.4, 0, 0, arm);
          if (rnd() > 0.12) rider(sx, sy, 0, arm);
        }
    }
    weld(swing);
  }
  weld(fixed);

  /* ---------- people strolling about ---------- */
  const spots: [number, number][] = [[62, -50], [73, -48], [85, -50], [97, -49], [109, -51], [120, -48], [57, -62], [59, -76], [70, -72], [80, -66], [116, -66], [118, -82], [128, -72], [142, -62], [146, -80], [137, -92], [122, -94], [134, -48], [146, -46]]; // prettier-ignore
  spots.forEach(([x, z], i) => {
    if (kit.small && i % 2) return;
    huddle(x + rnd() * 3, z + rnd() * 3, 2 + Math.floor(rnd() * 4), 0.9);
    pool(x, z, 12, '#fba64c', 0.3);
  });

  return (now: number) => {
    ship.rotation.x = Math.sin(now * 1.15) * 0.78;
    floor.rotation.y = now * 0.42;
    crosses.forEach((c, i) => (c.rotation.y = -now * (1.1 + i * 0.12)));
    swing.rotation.y = now * 0.75;
  };
}
