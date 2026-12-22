import * as THREE from 'three';

/* The scene uses the campus plan directly: x runs from Gate 1 into the campus, z runs across it, both in metres.
   The model was built on axes turned 32 degrees from that plan. */
const TURN = (-32 * Math.PI) / 180;
export const BOUNDS = { x: -75, z: -150, w: 765, h: 510 };
const DRAW_TO = [60, 150, 320, 1e9]; // metres; the smallest things disappear first

const SIGNS = [0, 1, 2, 3, 4, 5, 5, 7, 8];
const GRASS = new Set([
  0x6c864b, 0x6f5d45, 0x6faa6c, 0x798b50, 0x896e50, 0x93905d, 0x95b381, 0xa29365, 0xaa9373, 0xb69e7c,
]);

const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * Math.min(1, Math.max(0, t)));
const rgb = (hex: number) => [hex >> 16, (hex >> 8) & 255, hex & 255];
const ramp = (stops: [number, number][], t: number) => {
  const i = Math.max(
    1,
    stops.findIndex(([at]) => at >= t),
  );
  const [a, from] = stops[i - 1];
  const [b, to] = stops[i];
  return mix(rgb(from), rgb(to), (t - a) / (b - a));
};

/** Moves a real campus colour into the logo's palette, keeping how light or dark it was. */
function festive(r: number, g: number, b: number) {
  const light = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
  if (GRASS.has((r << 16) | (g << 8) | b)) return mix(rgb(0x51011f), rgb(0x730320), (light - 0.35) * 3);
  if (g > r * 1.06 && g > b * 1.15) {
    return ramp(
      [
        [0, 0x730320],
        [0.3, 0xa40733],
        [0.42, 0xc71c2c],
        [0.52, 0xf35824],
        [1, 0xfba64c],
      ],
      light,
    );
  }
  const high = Math.max(r, g, b);
  if (high - Math.min(r, g, b) > high * 0.42) {
    if (b > r) return ramp([[0, 0x51011f], [0.3, 0xa40733], [1, 0xf35824]], light); // prettier-ignore
    return ramp([[0, 0x8f0b21], [0.45, 0xf35824], [1, 0xfba64c]], light); // prettier-ignore
  }
  return ramp(
    [
      [0, 0x25000f],
      [0.2, 0x3d011d],
      [0.42, 0x8f3a4c],
      [0.62, 0xd9a3a6],
      [0.8, 0xffe6de],
      [1, 0xffffff],
    ],
    light,
  );
}

export type Lamps = { value: THREE.Texture | null };

/** Adds what the fest brings to a material: pools of lamp light on the ground and walls, and lit windows. */
export function festLight<T extends THREE.Material>(
  material: T,
  lamps: Lamps,
  kind: 'plain' | 'glass' | 'sign' | 'panes',
) {
  material.onBeforeCompile = (s) => {
    s.uniforms.lamps = lamps;
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vPlan;\nvoid main() {').replace(
      '#include <project_vertex>',
      `#include <project_vertex>
        vec4 spot = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          spot = instanceMatrix * spot;
        #endif
        vPlan = (modelMatrix * spot).xyz;`,
    );
    if (kind === 'plain') {
      s.vertexShader = s.vertexShader.replace(
        '#include <color_vertex>',
        '#include <color_vertex>\n#ifdef USE_COLOR\nvColor.rgb = pow(vColor.rgb, vec3(2.2));\n#endif',
      );
    }
    s.fragmentShader = s.fragmentShader
      .replace(
        'void main() {',
        `varying vec3 vPlan; uniform sampler2D lamps;
        float lot(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        void main() {`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        ${
          kind === 'sign' || kind === 'panes'
            ? 'float tone = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(mix(vec3(.073,.0003,.014), vec3(.37,.003,.034), smoothstep(0., .3, tone)), vec3(1., .86, .8), smoothstep(.25, .85, tone));'
            : ''
        }`,
      )
      .replace(
        '#include <opaque_fragment>',
        `vec2 onPlan = (vPlan.xz - vec2(${BOUNDS.x}., ${BOUNDS.z}.)) / vec2(${BOUNDS.w}., ${BOUNDS.h}.);
        vec3 lamp = texture2D(lamps, onPlan).rgb; lamp *= lamp * exp(-max(vPlan.y - 1.5, 0.) / 9.);
        outgoingLight += diffuseColor.rgb * lamp * 2.6 + lamp * .035;
        ${
          kind === 'glass' || kind === 'panes'
            ? `${kind === 'panes' ? 'if (vMapUv.y < .2 && vMapUv.x < .68)' : ''} {vec3 pane = floor(vPlan / vec3(2.6, 3.3, 2.6)); float on = lot(pane);
               outgoingLight += on > .72 ? vec3(1., .5, .16) : on > .42 ? vec3(.75, .15, .025) : vec3(.03, 0., .006); }`
            : ''
        }
        #include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => `fest-${kind}`;
  return material;
}

async function unzip(url: string, onBytes: (n: number) => void, signal: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) throw new Error(`${url}: ${res.status}`);
  const count = new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
    transform(chunk, out) {
      onBytes(chunk.length);
      out.enqueue(chunk);
    },
  });
  return new Response(res.body.pipeThrough(count).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

type Tile = [m: number, k: number, v: number, i: number, x: number, y: number, z: number, s: number, cx: number, cy: number, cz: number, r: number, uv: number]; // prettier-ignore
type Meta = { tiles: Tile[]; mats: { n: string; t: number | null }[]; pal: number[]; V: number; I: number; UV: number };

/** Reads campus.bin: a JSON header, then positions, colours, triangles and texture coordinates, stored as differences. */
export async function loadCampus(lamps: Lamps, onBytes: (n: number) => void, signal: AbortSignal) {
  const raw = await unzip('/tour/campus.bin', onBytes, signal);
  const bytes = new Uint8Array(raw);
  const size = new DataView(raw).getUint32(0, true);
  const meta: Meta = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)));
  const { V, I } = meta;
  let at = 4 + size;
  const position = bytes.subarray(at, (at += V * 6));
  const colour = bytes.subarray(at, (at += V));
  const index = bytes.subarray(at, (at += I * 4));
  const coords = bytes.subarray(at, (at += meta.UV * 4));

  const paint = new Uint8Array(256 * 3);
  for (let i = 0; i < meta.pal.length; i += 3) paint.set(festive(meta.pal[i], meta.pal[i + 1], meta.pal[i + 2]), i);

  const loader = new THREE.TextureLoader();
  const signs = new Map<number, THREE.Texture>();
  const sign = (t: number) => {
    const n = SIGNS[t];
    if (!signs.has(n)) {
      const map = loader.load(`/tour/sign-${n}.webp`);
      map.flipY = false;
      map.colorSpace = THREE.SRGBColorSpace;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = 4;
      signs.set(n, map);
    }
    return signs.get(n)!;
  };
  const plain = festLight(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), lamps, 'plain');
  const materials = meta.mats.map(({ n, t }) => {
    if (t !== null)
      return festLight(
        new THREE.MeshLambertMaterial({ map: sign(t), flatShading: true }),
        lamps,
        n === 'hostel_art' ? 'panes' : 'sign',
      );
    const glass = /window|glass|dark|light/.test(n) && !/car/.test(n);
    const color = glass ? 0x3d011d : /white|car_light/.test(n) ? 0xffe6de : /solar/.test(n) ? 0x51011f : 0x730320;
    return festLight(new THREE.MeshLambertMaterial({ color, flatShading: true }), lamps, glass ? 'glass' : 'plain');
  });

  const group = new THREE.Group();
  group.rotation.y = TURN;
  group.updateMatrixWorld();
  const parts: { mesh: THREE.Mesh; at: THREE.Vector3; r: number; far: number }[] = [];
  let v0 = 0;
  let i0 = 0;
  let t0 = 0;
  for (const [m, k, v, i, ox, oy, oz, step, cx, cy, cz, r, uv] of meta.tiles) {
    const p = new Uint16Array(v * 4);
    for (let axis = 0; axis < 3; axis++) {
      let value = 0;
      for (let n = 0; n < v; n++) {
        const o = axis * V + v0 + n;
        value = (value + position[o] + (position[V * 3 + o] << 8)) & 65535;
        p[n * 4 + axis] = value;
      }
    }
    const idx = v < 65536 ? new Uint16Array(i) : new Uint32Array(i);
    let last = 0;
    for (let n = 0; n < i; n++) {
      const o = i0 + n;
      const d = index[o] | (index[I + o] << 8) | (index[I * 2 + o] << 16) | (index[I * 3 + o] << 24);
      last += (d >>> 1) ^ -(d & 1);
      idx[n] = last;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 4, true));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    if (!m) {
      const c = new Uint8Array(v * 4);
      for (let n = 0; n < v; n++) {
        const from = colour[v0 + n] * 3;
        c[n * 4] = paint[from];
        c[n * 4 + 1] = paint[from + 1];
        c[n * 4 + 2] = paint[from + 2];
      }
      g.setAttribute('color', new THREE.BufferAttribute(c, 4, true));
    }
    if (uv) {
      const b = new Uint8Array(v * 8);
      for (let part = 0; part < 4; part++)
        for (let n = 0; n < v * 2; n++) b[n * 4 + part] = coords[part * meta.UV + t0 + n];
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b.buffer), 2));
      t0 += v * 2;
    }
    v0 += v;
    i0 += i;
    const mesh = new THREE.Mesh(g, m ? materials[m - 1] : plain);
    const scale = step * 65535;
    mesh.position.set(ox, oy, oz);
    mesh.scale.setScalar(scale);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx - ox, cy - oy, cz - oz).divideScalar(scale), r / scale);
    mesh.castShadow = k > 0;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    group.add(mesh);
    parts.push({ mesh, at: new THREE.Vector3(cx, cy, cz).applyMatrix4(group.matrixWorld), r, far: DRAW_TO[k] });
  }

  return {
    group,
    /** Leaves out small things that are too far away to see. */
    cull(eye: THREE.Vector3, reach: number) {
      for (const p of parts) p.mesh.visible = p.at.distanceTo(eye) - p.r < p.far * reach;
    },
  };
}

/** The walkable ground: 255 is a wall, anything else is the floor height in steps of 2 cm. One cell is half a metre. */
export async function loadGround(onBytes: (n: number) => void, signal: AbortSignal) {
  const cells = new Uint8Array(await unzip('/tour/ground.bin', onBytes, signal));
  const W = BOUNDS.w * 2;
  const H = BOUNDS.h * 2;
  const cell = (x: number, z: number) => {
    const i = Math.floor((x - BOUNDS.x) * 2);
    const j = Math.floor((z - BOUNDS.z) * 2);
    return i < 0 || j < 0 || i >= W || j >= H ? 255 : cells[j * W + i];
  };
  const height = (x: number, z: number) => {
    const c = cell(x, z);
    return c === 255 ? null : c * 0.02;
  };
  return {
    height,
    /** Can someone standing at height y stand here? */
    free(x: number, z: number, y: number) {
      for (const [dx, dz] of [
        [0, 0],
        [0.4, 0],
        [-0.4, 0],
        [0, 0.4],
        [0, -0.4],
      ]) {
        // prettier-ignore
        const h = height(x + dx, z + dz);
        if (h === null || h - y > 0.55) return false;
      }
      return true;
    },
    /** Marks a circle as a wall, for decor. */
    block(x: number, z: number, r: number) {
      for (let a = x - r; a <= x + r; a += 0.5)
        for (let b = z - r; b <= z + r; b += 0.5) {
          const i = Math.floor((a - BOUNDS.x) * 2);
          const j = Math.floor((b - BOUNDS.z) * 2);
          if (Math.hypot(a - x, b - z) <= r && i >= 0 && j >= 0 && i < W && j < H) cells[j * W + i] = 255;
        }
    },
  };
}
export type Ground = Awaited<ReturnType<typeof loadGround>>;
