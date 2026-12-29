import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { coverBanners, logo, page, words } from './art';
import { BOUNDS, festLight, type Ground, type Lamps } from './campus';
import { dressGround } from './ground';
import { ROUTE } from './route';

const EMBER = '#f35824';
const GLOW = '#f87826';
const LIGHT = '#fba64c';
const FLAGS = ['#ffffff', EMBER, '#c71c2c', LIGHT, '#a40733'];

/** Repeatable randomness, so the fest looks the same on every visit. */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Everything the fest adds to the campus. */
export async function dressCampus(scene: THREE.Scene, lamps: Lamps, ground: Ground, small: boolean) {
  const rnd = dice(2027);
  const time = { value: 0 };
  const [banners, mark] = await Promise.all([coverBanners(), logo()]);

  /* ---------- shared paint and lists that are drawn in one go at the end ---------- */
  const lit = (color: string, extra: THREE.MeshLambertMaterialParameters = {}) =>
    festLight(new THREE.MeshLambertMaterial({ color, ...extra }), lamps, 'plain');
  const plum = lit('#40011e');
  const claret = lit('#730320');
  const red = lit('#c71c2c');
  const white = lit('#ffe9e2');
  const bulbs: number[] = [];
  const bulbSize: number[] = [];
  const cables: number[] = [];
  const flags: THREE.Matrix4[] = [];
  const poles: THREE.Matrix4[] = [];

  // lamp light falls on a small map of the campus, which every wall and lawn reads from
  const map = document.createElement('canvas');
  map.width = BOUNDS.w;
  map.height = BOUNDS.h;
  const m = map.getContext('2d')!;
  m.fillStyle = '#000';
  m.fillRect(0, 0, map.width, map.height);
  m.globalCompositeOperation = 'lighter';
  const pool = (x: number, z: number, r: number, color: string, power: number) => {
    const u = x - BOUNDS.x;
    const v = z - BOUNDS.z;
    const g = m.createRadialGradient(u, v, 0, u, v, r);
    const hex = (a: number) =>
      color +
      Math.round(a * power * 255)
        .toString(16)
        .padStart(2, '0');
    g.addColorStop(0, hex(1));
    g.addColorStop(0.4, hex(0.42));
    g.addColorStop(1, hex(0));
    m.fillStyle = g;
    m.fillRect(u - r, v - r, r * 2, r * 2);
  };

  const mesh = (
    g: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    turn = 0,
    parent: THREE.Object3D = scene,
  ) => {
    const o = new THREE.Mesh(g, material);
    o.position.set(x, y, z);
    o.rotation.y = turn;
    parent.add(o);
    return o;
  };
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  const picture = (t: THREE.Texture, extra: THREE.MeshBasicMaterialParameters = {}) =>
    new THREE.MeshBasicMaterial({ map: t, fog: true, ...extra });

  /** Joins the pieces of a group that share a paint, so it takes a few drawing steps instead of hundreds. */
  const weld = (group: THREE.Object3D) => {
    group.updateWorldMatrix(true, true);
    const back = group.matrixWorld.clone().invert();
    const lists = new Map<THREE.Material, THREE.BufferGeometry[]>();
    group.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const from: THREE.BufferGeometry = o.geometry;
      const g = from.index ? from.toNonIndexed() : from.clone();
      g.applyMatrix4(back.clone().multiply(o.matrixWorld));
      lists.set(o.material, [...(lists.get(o.material) ?? []), g]);
    });
    group.clear();
    for (const [material, list] of lists) group.add(new THREE.Mesh(mergeGeometries(list)!, material));
  };

  const pole = (x: number, z: number, h: number) => {
    const y = ground.height(x, z) ?? 0;
    poles.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + h / 2, z), new THREE.Quaternion(), new THREE.Vector3(1, h, 1))); // prettier-ignore
    ground.block(x, z, 0.5);
  };
  const bulb = (x: number, y: number, z: number, size = 1) => {
    bulbs.push(x, y, z);
    bulbSize.push(size);
  };

  type P3 = [x: number, y: number, z: number];
  /** A hanging cable with bulbs, and bunting under it if asked. */
  const strand = (a: P3, b: P3, sag: number, bunting = false) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const n = Math.max(6, Math.round(long / 1.5));
    const turn = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
    let last: P3 | null = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p: P3 = [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t),
        a[2] + (b[2] - a[2]) * t,
      ];
      if (last) cables.push(...last, ...p);
      last = p;
      if (i % 2 === 0) bulb(p[0], p[1] - 0.12, p[2]);
      if (bunting && i < n) {
        const e = new THREE.Euler(0, turn + (rnd() - 0.5) * 0.3, 0);
        flags.push(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(1, 1, 1))); // prettier-ignore
      }
      if (i % 4 === 2) pool(p[0], p[2], 9, LIGHT, 0.2);
    }
  };

  const swing = (material: THREE.Material, amount: number) => {
    const before = material.onBeforeCompile;
    material.onBeforeCompile = (s, r) => {
      before?.call(material, s, r);
      s.uniforms.time = time;
      s.vertexShader = s.vertexShader.replace('void main() {', 'uniform float time;\nvoid main() {').replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
          float drop = 1. - uv.y; vec4 here = modelMatrix * vec4(position, 1.);
          #ifdef USE_INSTANCING
            here = modelMatrix * instanceMatrix * vec4(position, 1.);
          #endif
          transformed.z += sin(time * 1.7 + here.x * .35 + here.z * .5 + drop * 2.4) * drop * ${amount.toFixed(3)};`,
      );
    };
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => `${key}-swing${amount}`;
    return material;
  };

  const cloth = banners.map((map) => swing(picture(map, { side: THREE.DoubleSide }), 0.16));
  const bannerShape = new THREE.PlaneGeometry(1.9, 3.8, 1, 8);
  /** A pole with one of the nine art forms on it. */
  const flagpole = (x: number, z: number, i: number, turn: number) => {
    const y = ground.height(x, z) ?? 0;
    pole(x, z, 6.4);
    const side = new THREE.Vector3(1.15, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn);
    mesh(bannerShape, cloth[i % cloth.length], x + side.x, y + 4.3, z + side.z, turn);
    mesh(box(2.2, 0.07, 0.07), plum, x + side.x, y + 6.25, z + side.z, turn);
    bulb(x, y + 6.6, z, 2.2);
    pool(x, z, 9, GLOW, 0.4);
  };

  const heartShape = (() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.9);
    s.bezierCurveTo(-0.55, -0.3, -1.05, 0.05, -1.05, 0.5);
    s.bezierCurveTo(-1.05, 1.1, -0.25, 1.15, 0, 0.6);
    s.bezierCurveTo(0.25, 1.15, 1.05, 1.1, 1.05, 0.5);
    s.bezierCurveTo(1.05, 0.05, 0.55, -0.3, 0, -0.9);
    return s;
  })();
  const heart = new THREE.ExtrudeGeometry(heartShape, { depth: 0.25, bevelEnabled: false, curveSegments: 10 });

  /* ---------- people: dark shapes with a warm edge, as in the logo and the ticket art ---------- */
  const figure = (() => {
    const part = (g: THREE.BufferGeometry, x: number, y: number, z: number, tint: number, rx = 0, rz = 0) => {
      g.rotateX(rx);
      g.rotateZ(rz);
      g.translate(x, y, z);
      const n = g.attributes.position.count;
      g.setAttribute('skin', new THREE.BufferAttribute(new Float32Array(n).fill(tint), 1));
      return g;
    };
    const build = (armsUp: boolean) =>
      mergeGeometries([
        part(new THREE.CapsuleGeometry(0.085, 0.68, 2, 6), 0.1, 0.42, 0, 0),
        part(new THREE.CapsuleGeometry(0.085, 0.68, 2, 6), -0.1, 0.42, 0, 0),
        part(new THREE.CylinderGeometry(0.2, 0.17, 0.62, 8), 0, 1.13, 0, 2),
        part(new THREE.SphereGeometry(0.2, 8, 5, 0, 7, 0, 1.6), 0, 1.4, 0, 2),
        part(new THREE.SphereGeometry(0.125, 9, 8), 0, 1.68, 0, 1),
        part(new THREE.SphereGeometry(0.148, 10, 7, 0, 7, 0, 1.9), 0, 1.695, -0.03, 0, -0.62),
        part(new THREE.CapsuleGeometry(0.055, 0.5, 2, 5), armsUp ? 0.3 : 0.26, armsUp ? 1.72 : 1.12, 0, 1, 0, armsUp ? -0.3 : 0.12), // prettier-ignore
        part(new THREE.CapsuleGeometry(0.055, 0.5, 2, 5), armsUp ? -0.3 : -0.26, armsUp ? 1.72 : 1.12, 0, 1, 0, armsUp ? 0.3 : -0.12), // prettier-ignore
      ])!;
    return [build(false), build(true)];
  })();
  const crowdPaint = festLight(new THREE.MeshLambertMaterial(), lamps, 'plain');
  {
    const before = crowdPaint.onBeforeCompile;
    crowdPaint.onBeforeCompile = (s, r) => {
      before.call(crowdPaint, s, r);
      s.uniforms.time = time;
      s.vertexShader = s.vertexShader
        .replace('void main() {', 'attribute float skin; varying float vSkin; uniform float time;\nvoid main() {')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vSkin = skin; vec3 stand = instanceMatrix[3].xyz; float beat = time * 2.6 + stand.x * 1.7 + stand.z * 2.3;
          transformed.y += abs(sin(beat)) * .07 * step(.4, position.y); transformed.x += sin(beat * .5) * .05 * position.y;`,
        );
      s.fragmentShader = s.fragmentShader
        .replace('void main() {', 'varying float vSkin;\nvoid main() {')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec3 hair = vec3(.03, .0, .008), skinTone = mix(vec3(.2, .05, .035), vec3(.42, .16, .1), vColor.r);
          diffuseColor.rgb = vSkin < .5 ? hair : vSkin < 1.5 ? skinTone : diffuseColor.rgb;`,
        )
        .replace(
          'vec2 onPlan',
          'outgoingLight += vec3(.9, .22, .06) * pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.) * .5;\nvec2 onPlan',
        );
    };
    crowdPaint.customProgramCacheKey = () => 'fest-crowd';
  }
  const people: [Map<'x', THREE.Matrix4[]>, Map<'x', THREE.Matrix4[]>] = [new Map(), new Map()];
  people.forEach((p) => p.set('x', []));
  const person = (x: number, z: number, faceX: number, faceZ: number, up = false, lift = 0) => {
    const y = ground.height(x, z);
    if (y === null) return;
    ground.block(x, z, 0.35);
    const s = 0.92 + rnd() * 0.14;
    const e = new THREE.Euler(0, Math.atan2(faceX - x, faceZ - z) + (rnd() - 0.5) * 0.5, 0);
    people[up ? 1 : 0].get('x')!.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + lift, z), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(s, s, s))); // prettier-ignore
  };
  const huddle = (x: number, z: number, n: number, r = 1) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.28 + rnd();
      person(x + Math.cos(a) * r, z + Math.sin(a) * r, x, z);
    }
  };
  /** Rows of people watching a stage, leaving an aisle where the camera and the thread pass. */
  const audience = (
    x0: number,
    x1: number,
    z0: number,
    z1: number,
    to: [number, number],
    gap: number,
    aisle: (x: number, z: number) => boolean,
  ) => {
    // prettier-ignore
    for (let x = x0; x <= x1; x += gap)
      for (let z = z0; z <= z1; z += gap) {
        const px = x + (rnd() - 0.5) * gap * 0.7;
        const pz = z + (rnd() - 0.5) * gap * 0.7;
        if (!aisle(px, pz) && rnd() > 0.14) person(px, pz, to[0], to[1], rnd() > 0.62);
      }
  };

  /* ---------- beams of light ---------- */
  const beams: { o: THREE.Object3D; a: number; base: number; lean: number }[] = [];
  const beamShape = new THREE.CylinderGeometry(0.15, 2.6, 34, 20, 1, true);
  beamShape.translate(0, -17, 0);
  beamShape.rotateX(Math.PI);
  const beamPaint = (color: string) =>
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { c: { value: new THREE.Color(color) } },
      vertexShader:
        'varying float h; varying vec3 n; varying vec3 e; void main(){ h = position.y / 34.; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); e = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader:
        'uniform vec3 c; varying float h; varying vec3 n; varying vec3 e; void main(){ float soft = pow(abs(dot(normalize(n), normalize(e))), 1.6); gl_FragColor = vec4(c * soft * pow(1. - h, 1.7) * .5, 1.); }',
    });
  const beamColors = [beamPaint(EMBER), beamPaint(LIGHT), beamPaint('#c71c2c')];
  const beam = (x: number, y: number, z: number, base: number, scale = 1, lean = 0) => {
    const o = new THREE.Mesh(beamShape, beamColors[beams.length % 3]);
    o.position.set(x, y, z);
    o.scale.setScalar(scale);
    scene.add(o);
    beams.push({ o, a: rnd() * 6, base, lean });
  };

  /* ---------- Gate 1: the logo above the road ---------- */
  {
    const [x, z] = [-9.5, 113.5];
    mesh(box(0.5, 9.4, 25.5), plum, x + 0.3, 14.4, z);
    mesh(box(0.7, 0.35, 26.4), lit(EMBER), x + 0.2, 19.25, z);
    mesh(box(0.7, 0.35, 26.4), lit(EMBER), x + 0.2, 9.6, z);
    const sign = mesh(new THREE.PlaneGeometry(23, 23 * (644 / 1800)), picture(mark, { transparent: true }), x - 0.02, 14.5, z, -Math.PI / 2); // prettier-ignore
    sign.renderOrder = 2;
    const inside = sign.clone(); // the same sign for those walking out
    inside.position.x = x + 0.6;
    inside.rotation.y = Math.PI / 2;
    scene.add(inside);
    for (const s of [-1, 1]) {
      mesh(box(1.5, 9.4, 1.5), claret, x + 0.2, 4.7, z + s * 11.8);
      for (let y = 1; y < 9.4; y += 1.05) bulb(x - 0.7, y, z + s * 11.8, 1.5);
      strand([x, 19, z + s * 13], [x - 6, 4.5, z + s * 34], 2, true);
      pole(x - 6, z + s * 34, 4.6);
      const h = mesh(heart, red, x - 0.4, 20.9, z + s * 12.4, -Math.PI / 2);
      h.scale.setScalar(1.2);
      pool(x - 5, z + s * 11, 24, GLOW, 0.6);
    }
    for (let k = 0; k <= 24; k++) {
      bulb(x - 0.2, 19.25, z - 12.8 + (k * 25.6) / 24, 1.3);
      bulb(x - 0.2, 9.6, z - 12.8 + (k * 25.6) / 24, 1.3);
    }
    pool(x - 10, z, 34, LIGHT, 0.5);
    [0, 1, 2, 3].forEach((i) => {
      flagpole(-38 + i * 7.5, 97.5, i, -Math.PI / 2);
      flagpole(-38 + i * 7.5, 127, i + 4, -Math.PI / 2);
    });
    huddle(-19, 104, 4, 1.1);
    huddle(-24, 120, 5, 1.3);
    huddle(-15, 121, 3);
    for (let i = 0; i < 12; i++) person(-33 + i * 2.2, 106 + rnd() * 14, 20, 113);
  }

  /* ---------- the lane between N block and the hangar ---------- */
  for (let i = 0; i < 9; i++) {
    const x = 76 + i * 13;
    flagpole(x, 79.6, i, -Math.PI / 2);
    pole(x, 92.6, 7);
    strand([x, 6.8, 79.6], [x, 7, 92.6], 1.1, true);
    if (i) strand([x - 13, 7, 92.6], [x, 6.8, 79.6], 1.4);
    if (i % 2) huddle(x + 5, 89.5, 3 + (i % 3), 1);
    else huddle(x + 4, 82, 3);
    // and the P block side
    flagpole(x, 136.5, i + 3, -Math.PI / 2);
    if (i) strand([x - 13, 6.4, 136.5], [x, 6.4, 136.5], 1.2, true);
  }

  /* ---------- A-B plaza: the open book ---------- */
  const loose: { o: THREE.Mesh; k: number }[] = [];
  {
    const [x, z] = [300, 113.6];
    const base = new THREE.CylinderGeometry(5.2, 5.8, 0.9, 40);
    mesh(base, claret, x, 0.55, z);
    mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.9, 40), plum, x, 1.4, z);
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      bulb(x + Math.cos(a) * 5.35, 1.05, z + Math.sin(a) * 5.35, 1.2);
    }
    const book = new THREE.Group();
    book.position.set(x, 4.7, z);
    book.rotation.set(0, -Math.PI / 2, 0);
    scene.add(book);
    const tilt = new THREE.Group();
    tilt.rotation.x = 0.95;
    book.add(tilt);
    for (const s of [-1, 1]) {
      // a page curves up from the spine and settles outwards
      const leaf = (w: number, d: number, lift: number) => {
        const g = new THREE.PlaneGeometry(w, d, 16, 1);
        g.rotateX(-Math.PI / 2);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const t = (p.getX(i) + w / 2) / w;
          const out = s > 0 ? t : 1 - t;
          p.setX(i, s * out * w);
          p.setY(i, Math.sin(Math.min(1, out * 1.25) * Math.PI * 0.62) * lift);
        }
        g.computeVertexNormals();
        return g;
      };
      mesh(leaf(4.2, 6, 0.9), picture(page(s > 0), { side: THREE.DoubleSide, color: '#fff4ef' }), 0, 0.14, 0, 0, tilt);
      for (let k = 1; k < 4; k++) mesh(leaf(4.2, 6, 0.9), white, 0, 0.14 - k * 0.09, 0, 0, tilt);
      const cover = mesh(leaf(4.5, 6.5, 0.5), lit('#c71c2c', { side: THREE.DoubleSide }), 0, -0.36, 0, 0, tilt);
      cover.renderOrder = -1;
    }
    mesh(box(0.7, 3.2, 0.7), claret, x + 0.4, 3, z);
    const sheetShape = new THREE.PlaneGeometry(1.1, 1.5, 4, 4);
    const bend = sheetShape.attributes.position;
    for (let i = 0; i < bend.count; i++) bend.setZ(i, Math.sin(bend.getY(i) * 1.6) * 0.22);
    const paper = new THREE.MeshBasicMaterial({ color: '#ffe9e2', side: THREE.DoubleSide });
    for (let k = 0; k < 26; k++) loose.push({ o: mesh(sheetShape, paper, x, 5, z), k });
    ground.block(x, z, 5.8);
    pool(x, z, 24, GLOW, 0.5);
    pool(x - 9, z, 14, GLOW, 0.32);
    for (let u = 278; u <= 320; u += 8.4) {
      strand([u, 13, 101.5], [u + 4, 13, 126], 3.2, true);
      strand([u + 4, 13, 126], [u + 8.4, 13, 101.5], 3.2);
    }
    [270, 279, 288, 311, 320].forEach((u, i) => {
      flagpole(u, 103.6, i, -Math.PI / 2);
      flagpole(u, 122.6, i + 5, -Math.PI / 2);
    });
    huddle(289, 107, 5, 1.4);
    huddle(287, 119, 4, 1.2);
    huddle(306, 105.6, 4);
    huddle(276, 120, 3);
    for (let i = 0; i < 9; i++) person(291 + rnd() * 3, 108 + i * 1.3, x, z, i % 3 === 0);
  }

  /* ---------- stalls ---------- */
  const stripes = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 32;
    const g = c.getContext('2d')!;
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? '#ffffff' : '#c71c2c';
      g.fillRect(i * 32, 0, 32, 32);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const awning = lit('#ffffff', { map: stripes, side: THREE.DoubleSide });
  const stall = (
    x: number,
    z: number,
    turn: number,
    name: THREE.Material,
    wide = 5,
    parent: THREE.Object3D = scene,
  ) => {
    const y = ground.height(x, z) ?? 0;
    const s = new THREE.Group();
    s.position.set(x, y, z);
    s.rotation.y = turn;
    parent.add(s);
    mesh(box(wide, 1.05, 0.9), claret, 0, 0.52, 1.2, 0, s);
    mesh(box(wide + 0.2, 0.08, 1.1), white, 0, 1.08, 1.2, 0, s);
    mesh(box(wide, 2.9, 0.12), plum, 0, 1.45, -1.3, 0, s);
    for (const a of [-1, 1]) {
      mesh(box(0.12, 3.2, 0.12), white, (a * wide) / 2, 1.6, 1.6, 0, s);
      mesh(box(0.12, 3.2, 0.12), white, (a * wide) / 2, 1.6, -1.3, 0, s);
    }
    const roof = new THREE.PlaneGeometry(wide + 0.7, 2.2, 1, 1);
    const front = mesh(roof, awning, 0, 3.55, 1.05, 0, s);
    front.rotation.x = -1.08;
    const back = mesh(roof, awning, 0, 3.55, -0.85, 0, s);
    back.rotation.x = 1.08 + Math.PI;
    mesh(new THREE.PlaneGeometry(wide, 0.85), name, 0, 2.72, 1.75, 0, s);
    mesh(box(wide + 0.1, 0.95, 0.08), red, 0, 2.72, 1.68, 0, s);
    s.updateMatrixWorld();
    for (let k = 0; k <= 6; k++) {
      const p = new THREE.Vector3(-wide / 2 + (k * wide) / 6, 3.2, 2).applyMatrix4(s.matrixWorld);
      bulb(p.x, p.y, p.z, 1);
    }
    const f = new THREE.Vector3(0, 0, 3.2).applyMatrix4(s.matrixWorld);
    pool(f.x, f.z, 10, LIGHT, 0.6);
    pool(x, z, 6, GLOW, 0.5);
    ground.block(x, z, wide / 2);
    if (rnd() > 0.2) person(f.x + (rnd() - 0.5) * 2, f.z + (rnd() - 0.5), x, z);
    if (rnd() > 0.3) person(f.x + (rnd() - 0.5) * 3, f.z + (rnd() - 0.5) * 2, x, z);
  };
  const sign = (t: string, w = 1024) => picture(words(t, w, 176, '#ffffff', '#a40733'));

  /* ---------- Food street ---------- */
  {
    const street = new THREE.Group();
    scene.add(street);
    ['Chai', 'Momos', 'Chaat', 'Dosa', 'Rolls', 'Kulfi'].forEach((t, i) => stall(322.4, -44 - i * 9.4, Math.PI / 2, sign(t), 5, street)); // prettier-ignore
    weld(street);
    for (let i = 0; i < 8; i++) {
      const z = -42 - i * 8.4;
      pole(330.4, z, 6);
      pole(353.6, z, 6);
      strand([330.4, 5.9, z], [353.6, 5.9, z], 1.3, i % 2 === 0);
      if (i) strand([330.4, 5.9, z + 8.4], [353.6, 5.9, z], 1.5);
      huddle(327.8, z - 3, 2 + (i % 3), 0.8);
    }
  }

  /* ---------- small stage at C5 and the main stage, from the arches on the ticket art ---------- */
  const arch = (w: number, h: number, thick: number, depth: number) => {
    const s = new THREE.Shape();
    const side = (a: number, up: number) => {
      s.moveTo(-a, 0);
      s.lineTo(-a, up * 0.55);
      s.bezierCurveTo(-a, up * 1.13, a, up * 1.13, a, up * 0.55);
      s.lineTo(a, 0);
    };
    side(w / 2, h);
    const i = w / 2 - thick;
    s.lineTo(i, 0);
    s.lineTo(i, h * 0.55 - thick * 0.2);
    s.bezierCurveTo(i, (h - thick) * 1.13, -i, (h - thick) * 1.13, -i, h * 0.55 - thick * 0.2);
    s.lineTo(-i, 0);
    return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 28 });
  };
  const screenPaint = (w: number, h: number) =>
    new THREE.ShaderMaterial({
      uniforms: { time, mark: { value: mark }, size: { value: new THREE.Vector2(w, h) } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', // prettier-ignore
      // the site's silk, moving behind the logo
      fragmentShader: `uniform float time; uniform sampler2D mark; uniform vec2 size; varying vec2 v;
        void main(){ vec2 p = v * vec2(size.x / size.y, 1.) * 1.5; float t = time * .16;
          p += .5 * sin(p.yx * 2.1 + t * 2.) + .28 * sin(p.yx * 4.3 - t * 3.);
          float f = .5 + .5 * sin(p.x * 2.2 + p.y * 3.1 + t * 4.);
          vec3 c = mix(vec3(.05,.0,.012), vec3(.27,.003,.03), smoothstep(0., .45, f));
          c = mix(c, vec3(.57,.012,.025), smoothstep(.4, .75, f)); c = mix(c, vec3(.9,.12,.02), smoothstep(.72, .96, f)); c = mix(c, vec3(.96,.38,.08), smoothstep(.95, 1., f));
          vec2 q = (v - .5) * vec2(1., size.y / size.x * (1800. / 644.)) / .72 + .5;
          float a = q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ? texture2D(mark, q).a : 0.;
          gl_FragColor = vec4(mix(c, vec3(1.), a), 1.);
          #include <colorspace_fragment>
        }`,
    });
  const stage = (x: number, y: number, z: number, turn: number, k: number, floor: boolean) => {
    const s = new THREE.Group();
    s.position.set(x, y, z);
    s.rotation.y = turn;
    s.scale.setScalar(k);
    scene.add(s);
    if (floor) {
      mesh(box(26, 1.5, 10), plum, 0, 0.75, 0, 0, s);
      mesh(box(26.2, 0.16, 10.2), red, 0, 1.52, 0, 0, s);
      mesh(box(15, 0.7, 2), claret, 0, 0.35, 5.8, 0, s);
    }
    const f = floor ? 1.5 : 0;
    mesh(arch(27, 14, 2, 1), claret, 0, 0, 0.6, 0, s);
    mesh(arch(23, 12.1, 1.7, 1), red, 0, f, -0.9, 0, s);
    mesh(arch(19.6, 10.5, 1.4, 1), lit(EMBER), 0, f, -2.4, 0, s);
    mesh(arch(16.8, 9.2, 1, 1), lit(LIGHT), 0, f, -3.6, 0, s);
    const back = mesh(new THREE.PlaneGeometry(17, 9), screenPaint(17, 9), 0, f + 4.5, -3.9, 0, s);
    back.renderOrder = 1;
    mesh(floor ? box(20, 10, 0.3) : box(27, 13, 0.3), plum, 0, floor ? 5 : 6.2, -4.3, 0, s);
    s.updateMatrixWorld();
    const spot = (a: number, b: number, c: number) => new THREE.Vector3(a, b, c).applyMatrix4(s.matrixWorld);
    // bulbs along the outer arch
    for (let i = 0; i <= 44; i++) {
      const t = i / 44;
      const half = 12.5;
      const up = 14 * 0.55;
      let p: THREE.Vector3;
      if (t < 0.22) p = spot(-half, (t / 0.22) * up, 1.75);
      else if (t > 0.78) p = spot(half, ((1 - t) / 0.22) * up, 1.75);
      else {
        const b = (t - 0.22) / 0.56;
        const q = 1 - b;
        p = spot(
          -half * (q * q * q + 3 * q * q * b) + half * (3 * q * b * b + b * b * b),
          up * (q * q * q + b * b * b) + 3 * 13 * 1.13 * (q * q * b + q * b * b),
          1.75,
        );
      }
      bulb(p.x, p.y, p.z, 1.6 * k);
    }
    // the band
    const dark = new THREE.MeshLambertMaterial({ color: '#25000f' });
    [-4.2, 0, 4.2].forEach((a, i) => {
      const p = mesh(figure[i === 1 ? 1 : 0], dark, a, f, i === 1 ? 1.6 : 0.4, 0, s);
      p.scale.setScalar(1.18 / Math.sqrt(k));
    });
    mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.9, 18), claret, 2.1, f + 0.55, -1.4, 0, s);
    mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 16), red, 1, f + 0.95, -1.2, 0, s);
    mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 16), red, 3.1, f + 0.95, -1.2, 0, s);
    for (const a of [-1, 1]) for (let j = 0; j < 3; j++) mesh(box(1.7, 1.35, 1.2), lit('#25000f'), a * 10.7, f + 0.7 + j * 1.42, 2.4, a * -0.2, s); // prettier-ignore
    const front = spot(0, 0, 9);
    pool(front.x, front.z, 26 * k, EMBER, 0.75);
    pool(x, z, 17 * k, LIGHT, 0.7);
    return spot;
  };
  {
    // C5: the raised platform is already there
    stage(419.5, 1.1, 45.6, 0, 0.56, false);
    for (const u of [410, 429]) beam(u, 7, 46, u < 420 ? -0.35 : 0.35, 0.8);
    ground.block(419.5, 46, 7);
    audience(
      409,
      431,
      56,
      76,
      [419.5, 46],
      1.7,
      (x, z) => Math.abs(x - 421) < 1.7 || (z > 73 && Math.abs(x - 421) < 4),
    );
    for (const u of [404, 435])
      for (let i = 0; i < 4; i++) {
        flagpole(u, 57 + i * 10, i + (u > 420 ? 4 : 0), 0);
        pole(u, 57 + i * 10, 11);
      }
    for (let i = 0; i < 4; i++) strand([404, 11, 57 + i * 10], [435, 11, 57 + i * 10], 1.8, true);
  }

  /* ---------- the Cricket Ground: stalls and rides ---------- */
  const paint = { plum, claret, red, white, ember: lit(EMBER), light: lit(LIGHT, { side: THREE.DoubleSide }) };
  const { block } = ground;
  const ride = dressGround({ scene, paint, small, rnd, mesh, weld, sign, stall, strand, pole, bulb, pool, huddle, block, beam }); // prettier-ignore

  /* ---------- the lawn at D block ---------- */
  {
    for (let i = 0; i < 4; i++) {
      strand([408, 10.5, 138 + i * 8.2], [433.6, 10.5, 138 + i * 8.2], 1.6, true);
      for (const u of [408, 433.6]) pole(u, 138 + i * 8.2, 10.6);
      huddle(414 + (i % 2) * 12, 147 + i * 6, 3 + (i % 3), 1);
    }
    // a photo spot on the platform
    const h = mesh(new THREE.ExtrudeGeometry(heartShape, { depth: 0.5, bevelEnabled: false, curveSegments: 24 }), lit(EMBER), 420, 6, 177.6, Math.PI); // prettier-ignore
    h.scale.setScalar(4.2);
    const inner = mesh(new THREE.ShapeGeometry(heartShape, 24), new THREE.MeshBasicMaterial({ color: '#40011e' }), 420, 6.05, 175.3, Math.PI); // prettier-ignore
    inner.scale.setScalar(3.65);
    mesh(new THREE.PlaneGeometry(6.4, 6.4 * (644 / 1800)), picture(mark, { transparent: true }), 420, 6.7, 175.2, Math.PI); // prettier-ignore
    heartShape.getSpacedPoints(54).forEach((p) => bulb(420 - p.x * 4.05, 6 + p.y * 4.05, 175.1, 1.7));
    pool(420, 172, 20, GLOW, 0.85);
    huddle(420, 168.6, 4, 0.9);
  }

  /* ---------- the German Hangar, with the main stage inside, facing the main door ---------- */
  {
    const [west, east, z] = [89.5, 180.6, 113];
    const [half, eave, ridge] = [14.7, 4.15, 8.7];
    const folds = ['#730320', '#8f0b21'].map((c) => lit(c, { side: THREE.DoubleSide }));

    // cloth hung from the ridge to the walls, one length for every bay
    const bays = 18;
    const wide = (east - west) / bays;
    for (const s of [-1, 1]) {
      const g = new THREE.PlaneGeometry(wide, 1, 6, 12);
      const p = g.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const across = p.getX(k) / wide + 0.5;
        const down = 0.5 - p.getY(k);
        const sag = 4 * down * (1 - down) * 0.42 + 4 * across * (1 - across) * 0.3;
        p.setXYZ(k, p.getX(k), ridge - (ridge - eave) * down - sag, s * half * down);
      }
      g.computeVertexNormals();
      for (let b = 0; b < bays; b++) mesh(g, folds[b % 2], west + (b + 0.5) * wide, 0, z);
      // pleated walls
      const wall = new THREE.PlaneGeometry(east - west, eave, 260, 1);
      const w = wall.attributes.position;
      for (let k = 0; k < w.count; k++) w.setZ(k, Math.sin(w.getX(k) * 4.4) * 0.12);
      wall.computeVertexNormals();
      mesh(wall, lit('#51011f', { side: THREE.DoubleSide }), (west + east) / 2, eave / 2, z + s * half);
    }
    const gable = (door: boolean) => {
      const s = new THREE.Shape();
      s.moveTo(-half, 0);
      s.lineTo(half, 0);
      s.lineTo(half, eave);
      s.lineTo(0, ridge);
      s.lineTo(-half, eave);
      if (door) {
        const hole = new THREE.Path();
        hole.moveTo(-2.05, 0.02);
        hole.lineTo(-2.05, 4.1);
        hole.lineTo(2.6, 4.1);
        hole.lineTo(2.6, 0.02);
        s.holes.push(hole);
      }
      return new THREE.ShapeGeometry(s);
    };
    const drape = lit('#40011e', { side: THREE.DoubleSide });
    mesh(gable(false), drape, west, 0, z, Math.PI / 2);
    mesh(gable(true), drape, east, 0, z, -Math.PI / 2);

    // the stage, at the far end from the door
    const x = 95.5;
    stage(x, 0, z, Math.PI / 2, 0.58, true);
    for (const s of [-1, 1]) {
      const name = words('Your brand here', 512, 768, '#a40733', '#a40733');
      const c = name.image.getContext('2d') as CanvasRenderingContext2D;
      c.fillStyle = '#fff';
      c.font = c.font.replace(/\d+px/, '148px');
      ['Your', 'brand', 'here'].forEach((t, k) => c.fillText(t, 256, 232 + k * 152));
      name.needsUpdate = true;
      mesh(box(0.4, 4.4, 3.1), plum, x + 1.6, 2.3, z + s * 10.6);
      mesh(new THREE.PlaneGeometry(2.8, 4.1), picture(name), x + 1.82, 2.35, z + s * 10.6, Math.PI / 2);
      ground.block(x + 1.6, z + s * 10.6, 1.8);
      // cloth banners down both walls
      for (let k = 0; k < 6; k++) {
        const b = mesh(bannerShape, cloth[(k + (s > 0 ? 6 : 0)) % cloth.length], 112 + k * 11.5, 2.75, z + s * (half - 0.5), s > 0 ? Math.PI : 0); // prettier-ignore
        b.scale.setScalar(0.66);
      }
    }
    for (let dz = -8; dz <= 8; dz += 4) ground.block(x + 1, z + dz, 4.6);

    // two bars of moving lights over the crowd
    for (const [bar, high] of [
      [104, 7.7],
      [116, 7.9],
    ]) {
      // prettier-ignore
      mesh(box(0.3, 0.3, 11), claret, bar, high - 1.4, z);
      for (let k = -2; k <= 2; k++) {
        beam(bar, high - 1.6, z + k * 2.4, Math.PI + k * 0.12, 0.2, bar < 110 ? 0.5 : -0.45);
        bulb(bar, high - 1.62, z + k * 2.4, 2.6);
      }
    }
    // lights strung wall to wall, high enough to keep the stage clear
    for (let k = 0; k < 8; k++) {
      const u = 121 + k * 7.6;
      for (const s of [-1, 1]) strand([u, eave - 0.2, z + s * (half - 0.4)], [u, ridge - 0.9, z], 0.35, k % 2 === 0);
      pool(u, z - 8, 9, LIGHT, 0.24);
      pool(u, z + 8, 9, LIGHT, 0.24);
    }
    audience(107, 150, z - 12.6, z + 12.6, [x, z], small ? 1.9 : 1.5, (a, b) => Math.abs(b - z - 0.3) < 1.7 || (a > 143 && Math.abs(b - z) < 6)); // prettier-ignore

    // the main door
    const front = 181.6;
    const sign = mesh(new THREE.PlaneGeometry(8.4, 8.4 * (644 / 1800)), picture(mark, { transparent: true }), front + 0.12, 6.05, z, Math.PI / 2); // prettier-ignore
    sign.renderOrder = 2;
    const face = new THREE.Shape();
    face.moveTo(-half - 0.3, 4.3);
    face.lineTo(half + 0.3, 4.3);
    face.lineTo(0, 9);
    mesh(new THREE.ShapeGeometry(face), claret, front, 0, z, Math.PI / 2);
    for (const s of [-1, 1]) {
      for (let k = 0; k <= 16; k++) bulb(front + 0.15, 4.35 + (k / 16) * 4.6, z + s * (half + 0.2) * (1 - k / 16), 1.4);
      for (let k = 0; k < 5; k++) bulb(front + 0.15, 0.5 + k * 0.85, z + 0.3 + s * 2.7, 1.4);
      const b = mesh(bannerShape, cloth[s > 0 ? 1 : 2], front + 0.25, 2.3, z + s * 6, Math.PI / 2);
      b.scale.setScalar(0.95);
      mesh(box(0.5, 4.2, 0.5), red, front, 2.1, z + 0.3 + s * 2.7);
      beam(front - 4, 8, z + s * 13, s * 0.25, 1);
      beam(west + 4, 8, z + s * 13, s * 0.25, 1);
      pool(front + 4, z + s * 5, 14, GLOW, 0.6);
    }
    for (let k = 0; k <= 5; k++) bulb(front + 0.15, 4.3, z + 0.3 - 2.5 + k, 1.4);
    huddle(199, 109, 4, 1.1);
    huddle(201, 118, 3);
  }

  /* ---------- the lawn inside Gate 1 ---------- */
  for (let i = 0; i < 6; i++) {
    const x = 32 + i * 9.5;
    flagpole(x, 99, i, -Math.PI / 2);
    flagpole(x, 127, i + 3, -Math.PI / 2);
    pole(x, 113, 8.5);
    strand([x, 6.4, 99], [x, 8.3, 113], 1.2, true);
    strand([x, 8.3, 113], [x, 6.4, 127], 1.2, true);
    if (i) strand([x - 9.5, 8.3, 113], [x, 8.3, 113], 1.1);
    huddle(x + 4, 105 + (i % 3) * 7, 3 + (i % 3), 1);
  }

  /* ---------- a few bright windows of life elsewhere ---------- */
  for (let i = 4; i < ROUTE.length; i += 3) {
    const [x, z] = ROUTE[i];
    if (rnd() > 0.45) huddle(x + 3, z + 2.4, 2 + Math.floor(rnd() * 3), 0.9);
    pool(x, z, 11, LIGHT, 0.28);
  }

  /* ---------- the thread: one white line through the whole evening ---------- */
  {
    const points: THREE.Vector3[] = [];
    ROUTE.forEach(([x, z, h], i) => {
      points.push(new THREE.Vector3(x, h + 0.35 + Math.sin(i * 0.9) * 0.18, z));
    });
    const curve = new THREE.CatmullRomCurve3(points);
    const tube = new THREE.TubeGeometry(curve, points.length * 10, 0.075, 6);
    const paint = new THREE.ShaderMaterial({
      uniforms: { time },
      vertexShader:
        'varying float a; varying float far; void main(){ a = uv.x; vec4 p = modelViewMatrix * vec4(position, 1.); far = -p.z; gl_Position = projectionMatrix * p; }',
      fragmentShader:
        'uniform float time; varying float a; varying float far; void main(){ float run = pow(.5 + .5 * sin(a * 520. - time * 2.2), 8.); vec3 c = mix(vec3(1., .82, .74), vec3(1.), run); gl_FragColor = vec4(mix(c, vec3(.32,.004,.03), smoothstep(60., 260., far)), 1.); }',
    });
    mesh(tube, paint, 0, 0, 0);
  }

  /* ---------- draw the lists ---------- */
  const instanced = (
    g: THREE.BufferGeometry,
    material: THREE.Material,
    list: THREE.Matrix4[],
    paint?: (i: number) => string,
  ) => {
    // prettier-ignore
    const o = new THREE.InstancedMesh(g, material, list.length);
    const c = new THREE.Color();
    list.forEach((x, i) => {
      o.setMatrixAt(i, x);
      if (paint) o.setColorAt(i, c.set(paint(i)));
    });
    o.computeBoundingSphere();
    scene.add(o);
    return o;
  };
  instanced(new THREE.CylinderGeometry(0.055, 0.075, 1, 7), plum, poles);
  const flagShape = new THREE.BufferGeometry();
  flagShape.setAttribute('position', new THREE.Float32BufferAttribute([-0.36, 0, 0, 0.36, 0, 0, 0, -0.85, 0], 3));
  flagShape.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  flagShape.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 0.5, 0], 2));
  const flagPaint = swing(new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), 0.35);
  instanced(flagShape, flagPaint, flags, (i) => FLAGS[i % FLAGS.length]);
  const clothes = ['#c71c2c', '#ffe9e2', '#a40733', EMBER, '#730320', LIGHT, '#51011f', '#8f0b21', GLOW];
  // people are drawn in groups by place, so the ones out of sight cost nothing
  people.forEach((set, up) => {
    const places = new Map<string, THREE.Matrix4[]>();
    for (const x of set.get('x')!) {
      const key = `${Math.floor(x.elements[12] / 70)},${Math.floor(x.elements[14] / 70)}`;
      places.set(key, [...(places.get(key) ?? []), x]);
    }
    for (const list of places.values()) instanced(figure[up], crowdPaint, list, () => clothes[Math.floor(rnd() * clothes.length)]); // prettier-ignore
  });
  const lines = new THREE.BufferGeometry();
  lines.setAttribute('position', new THREE.Float32BufferAttribute(cables, 3));
  scene.add(new THREE.LineSegments(lines, new THREE.LineBasicMaterial({ color: '#25000f' })));

  const dot = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, '#fff');
    r.addColorStop(0.13, '#fff');
    r.addColorStop(0.2, '#ffffff66');
    r.addColorStop(0.5, '#ffffff1c');
    r.addColorStop(1, '#ffffff00');
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const view = { value: 900 };
  const glow = (move: string) =>
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { time, dot: { value: dot }, view, eye: { value: new THREE.Vector3() } },
      vertexShader: `attribute float size; attribute vec3 tint; varying vec3 c; varying float dim; uniform float time, view; uniform vec3 eye;
        void main(){ c = tint; vec3 q = position; ${move} vec4 p = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * p;
          float px = size * view / -p.z; dim = min(1., px / 3.) * exp(p.z / 260.); gl_PointSize = clamp(px, 3., 90.); }`,
      fragmentShader:
        'uniform sampler2D dot; varying vec3 c; varying float dim; void main(){ float a = texture2D(dot, gl_PointCoord).a; gl_FragColor = vec4(mix(c, vec3(1., .93, .8), smoothstep(.6, 1., a)) * a * dim, 1.); }',
    });
  const cloud = (pos: number[], size: number[], tint: (i: number) => string, move: string) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('size', new THREE.Float32BufferAttribute(size, 1));
    const c = new THREE.Color();
    g.setAttribute('tint', new THREE.Float32BufferAttribute(size.flatMap((_, i) => c.set(tint(i)).toArray()), 3)); // prettier-ignore
    const o = new THREE.Points(g, glow(move));
    o.frustumCulled = false;
    o.renderOrder = 5;
    scene.add(o);
    return o;
  };
  const warm = [LIGHT, GLOW, LIGHT];
  cloud(bulbs, bulbSize.map((s) => s * 1.25), (i) => warm[i % 3], ''); // prettier-ignore

  /* ---------- paper lanterns rising, petals falling ---------- */
  const lanternShape = new THREE.CylinderGeometry(0.62, 0.44, 1.5, 10, 1);
  const lanternPaint = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  lanternPaint.onBeforeCompile = (s) => {
    s.uniforms.time = time;
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying float vHigh; uniform float time;\nvoid main() {').replace(
      '#include <project_vertex>',
      `vHigh = uv.y; vec4 mvPosition = instanceMatrix * vec4(transformed, 1.);
       float id = instanceMatrix[3].x * .37 + instanceMatrix[3].z * .71;
       mvPosition.y += mod(instanceMatrix[3].y + time * (.55 + fract(id) * .5), 78.) - instanceMatrix[3].y + 9.;
       mvPosition.x += sin(time * .22 + id) * 3.; mvPosition.z += cos(time * .19 + id * 2.) * 3.;
       mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`,
    ); // prettier-ignore
    s.fragmentShader = s.fragmentShader
      .replace('void main() {', 'varying float vHigh;\nvoid main() {')
      .replace(
        '#include <color_fragment>',
        'diffuseColor.rgb = mix(vec3(1., .62, .2), vec3(.8, .1, .03), smoothstep(0., .95, vHigh));',
      );
  };
  const sky: THREE.Matrix4[] = [];
  for (let i = 0; i < (small ? 120 : 260); i++)
    sky.push(new THREE.Matrix4().makeTranslation(-60 + rnd() * 560, rnd() * 78, -110 + rnd() * 340));
  instanced(lanternShape, lanternPaint, sky).frustumCulled = false;

  const petals: number[] = [];
  const n = small ? 90 : 220;
  for (let i = 0; i < n; i++) petals.push(rnd() * 40, rnd() * 16, rnd() * 40);
  const drift = cloud(petals, petals.slice(0, n).map(() => 0.16 + rnd() * 0.16), (i) => [EMBER, '#c71c2c', LIGHT][i % 3], `
    q.y = 16. - mod(16. - q.y + time * .5, 16.); q.x += time * .3 + sin(time * .7 + position.z) * .8; q.z += cos(time * .5 + position.x);
    q.xz = eye.xz + mod(q.xz - eye.xz, 40.) - 20.; q.y += eye.y - 5.;`); // prettier-ignore

  lamps.value = new THREE.CanvasTexture(map);
  lamps.value.flipY = false;

  return {
    view,
    frame(now: number, eye: THREE.Vector3) {
      time.value = now;
      ride(now);
      (drift.material as THREE.ShaderMaterial).uniforms.eye.value.copy(eye);
      for (const b of beams) {
        b.o.rotation.x = b.base + Math.sin(now * 0.5 + b.a) * 0.32;
        b.o.rotation.z = b.lean + Math.sin(now * 0.37 + b.a * 2) * 0.28;
      }
      for (const { o, k } of loose) {
        const t = (now * 0.045 + k / 26) % 1;
        const a = t * 11 + k * 0.6;
        const r = 0.6 + t * 6.5;
        o.position.set(300 + Math.cos(a) * r, 5.6 + t * 21, 113.6 + Math.sin(a) * r);
        o.rotation.set(Math.sin(a * 1.3) * 0.9, -a, Math.cos(a * 0.9) * 0.8);
        o.scale.setScalar(Math.min(1, t * 9) * Math.min(1, (1 - t) * 6));
      }
    },
  };
}
