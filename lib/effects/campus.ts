import { prefersReducedMotion } from '@/lib/motion';
import { fairModel } from './fair';
import { release as freeGraphics } from './gl';
import type { Model } from './campus.worker';
import { whenCalm } from './calm';

const MODEL = '/assets/campus.bin';

/* The campus plan is turned 58 degrees from the model's own axes; u and n are metres along the plan. */
const TURN = (58 * Math.PI) / 180;
export const toWorld = (u: number, n: number) => [
  u * Math.sin(TURN) + n * Math.cos(TURN),
  n * Math.sin(TURN) - u * Math.cos(TURN),
];
const [CX, CZ] = toWorld(290, 90);

export const PLACES: { name: string; u: number; n: number; y: number; main: boolean; near?: number }[] = [
  { name: 'Gate No. 1', u: -17, n: 113, y: 14, main: true },
  { name: 'A and B Blocks', u: 338, n: 113, y: 34, main: true },
  { name: 'N and P Blocks', u: 152, n: 94, y: 30, main: false },
  { name: 'Melting Pot', u: 327, n: -50, y: 20, main: false },
  { name: 'Cricket Ground', u: 95, n: -72, y: 34, main: true, near: 330 },
  { name: 'Sports complex', u: 553, n: 214, y: 22, main: true },
];

const VERTEX = `#version 300 es
in vec3 p; in float code; uniform mat4 view; uniform vec4 box; uniform vec3 mid;
out vec3 at; flat out float kind;
void main(){ at = p * box.w + box.xyz - mid; kind = code; gl_Position = view * vec4(at, 1.); }`;

/* The model carries no normals: each face finds its own from how its position changes across the screen.
   kind: 0 built, 50 grass, 75 paving, 100 glass, 125 solar panels, 150 trees, plus up to 20 for brightness. */
const FRAGMENT = `#version 300 es
precision highp float;
in vec3 at; flat in float kind; uniform vec3 eye, key; uniform float t, tall; out vec4 o;
const vec3 NIGHT=vec3(.145,0.,.059),PLUM=vec3(.318,.004,.122),CLARET=vec3(.451,.012,.125),ROSE=vec3(.643,.027,.2),EMBER=vec3(.953,.345,.141),LIGHT=vec3(.984,.651,.298);
float hash(vec3 q){return fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){
  vec3 n=normalize(cross(dFdx(at),dFdy(at))); if(dot(n,eye-at)<0.)n=-n;
  float sun=max(dot(n,key),0.),up=max(n.y,0.);
  float lum=mod(kind,25.)/20.; vec3 c;
  if(kind<25.) c=mix(mix(ROSE,vec3(.86,.5,.54),.45),vec3(1.,.97,.95),smoothstep(.05,.62,sun))*mix(.74,1.,lum);
  else if(kind<74.) c=mix(PLUM,CLARET,lum);
  else if(kind<99.) c=mix(CLARET,ROSE,lum*.8);
  else if(kind<124.){float h=hash(floor(at/3.4)+.5);c=mix(CLARET,LIGHT,step(.42,h)*(.8+.2*sin(t*.8+h*40.)));}
  else if(kind<149.) c=PLUM*1.1;
  else c=mix(vec3(.62,.05,.14),EMBER,clamp(.15+sun*.9+up*.2,0.,1.));
  c=mix(c,NIGHT,(1.-smoothstep(-1.,16.,at.y))*.22);
  vec2 plan=vec2(at.x*.848-at.z*.53,at.x*.53+at.z*.848); // metres from the middle, along the campus grid
  vec2 out2=max(abs(plan-vec2(0.,45.))-vec2(315.,205.),0.); float edge=1.-smoothstep(10.,75.,length(out2));
  // and the Cricket Ground, which lies outside that, stays in sight too
  edge=max(edge,1.-smoothstep(4.,52.,length(max(abs(plan-vec2(-190.,-162.))-vec2(62.,40.),0.))));
  if(edge<=0.)discard;
  edge*=min(1.,gl_FragCoord.y/(tall*.18)); // the foot of the picture dissolves
  o=vec4(c*edge,edge);
}`;

/** Fetches and unpacks the model in a worker, so the page keeps scrolling meanwhile. */
const load = (signal: AbortSignal) =>
  new Promise<Model>((resolve, reject) => {
    const worker = new Worker(new URL('./campus.worker.ts', import.meta.url), { type: 'module' });
    const end = () => worker.terminate();
    signal.addEventListener('abort', end);
    worker.onmessage = (e: MessageEvent<Model | string>) => {
      end();
      if (typeof e.data === 'string') reject(new Error(e.data));
      else resolve(e.data);
    };
    worker.onerror = (e) => {
      end();
      reject(new Error(e.message));
    };
    worker.postMessage({ url: new URL(MODEL, location.href).href, middle: [CX, CZ] });
  });

/** Projection times view for a camera at `eye` looking at `target`. Column-major, as WebGL wants it. */
function camera(eye: number[], target: number[], fov: number, aspect: number, shift: number) {
  const norm = (v: number[]) => {
    const l = Math.hypot(...v);
    return v.map((x) => x / l);
  };
  const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const z = norm(eye.map((e, i) => e - target[i]));
  const x = norm([z[2], 0, -z[0]]);
  const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  const f = 1 / Math.tan(fov / 2);
  const [near, far] = [40, 3000];
  const a = (far + near) / (near - far);
  const b = (2 * far * near) / (near - far);
  const m = new Float32Array(16);
  for (let i = 0; i < 3; i++) {
    m[i * 4] = (f / aspect) * x[i] - shift * z[i];
    m[i * 4 + 1] = f * y[i];
    m[i * 4 + 2] = a * z[i];
    m[i * 4 + 3] = -z[i];
  }
  m[12] = (-f / aspect) * dot(x, eye) + shift * dot(z, eye);
  m[13] = -f * dot(y, eye);
  m[14] = -a * dot(z, eye) + b;
  m[15] = dot(z, eye);
  return m;
}

/** Shows the model. `fly(f)` moves the camera: 0 is the whole campus, 1 the first of PLACES, and so on. */
export function mountCampus(host: HTMLElement) {
  let at = 0;
  const canvas = host.querySelector('canvas')!;
  const pins = [...host.querySelectorAll<HTMLElement>('.pin')];
  const still = prefersReducedMotion();
  const stop = new AbortController();
  const { signal } = stop;
  let gl: WebGL2RenderingContext | null = null;
  let draw: (now: number) => void = () => {};
  let raf = 0;
  let visible = false;
  let angle = innerWidth < 861 ? -0.92 : -0.55; // on a phone, look down the length of the campus
  let push = 0; // speed left over from a drag
  let grabbed: number | null = null;
  let sharp = 1.5; // pixels per point; goes down on graphics that cannot keep up

  async function start() {
    const model = await load(signal);
    gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
    if (!gl) return;
    const g = gl;
    const program = g.createProgram();
    for (const [type, source] of [
      [g.VERTEX_SHADER, VERTEX],
      [g.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = g.createShader(type)!;
      g.shaderSource(shader, source);
      g.compileShader(shader);
      if (!g.getShaderParameter(shader, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(shader));
      g.attachShader(program, shader);
    }
    g.linkProgram(program);
    g.useProgram(program);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, model.vertices, g.STATIC_DRAW);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, model.indices, g.STATIC_DRAW);
    const p = g.getAttribLocation(program, 'p');
    const code = g.getAttribLocation(program, 'code');
    const layout = () => {
      g.enableVertexAttribArray(p);
      g.vertexAttribPointer(p, 3, g.UNSIGNED_SHORT, true, 8, 0);
      g.enableVertexAttribArray(code);
      g.vertexAttribPointer(code, 1, g.UNSIGNED_SHORT, false, 8, 6);
    };
    layout();
    // the stalls and rides are a small model of their own
    const land = g.createVertexArray();
    const fair = fairModel(toWorld);
    g.bindVertexArray(land);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, fair.vertices, g.STATIC_DRAW);
    layout();
    g.bindVertexArray(null);
    const uBox = g.getUniformLocation(program, 'box');
    g.enable(g.DEPTH_TEST);
    g.uniform3f(g.getUniformLocation(program, 'mid'), CX, 0, CZ);
    const uView = g.getUniformLocation(program, 'view');
    const uEye = g.getUniformLocation(program, 'eye');
    const uKey = g.getUniformLocation(program, 'key');
    const uTime = g.getUniformLocation(program, 't');
    const uTall = g.getUniformLocation(program, 'tall');

    draw = (now) => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      const dpr = Math.min(sharp, devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const phone = w < 861;
      const stop = (i: number) => {
        const place = PLACES[i - 1];
        if (!place) return [0, phone ? 0 : 60, 0, phone ? 1560 : 1320, phone ? 0.72 : 0.5];
        const [wx, wz] = toWorld(place.u, place.n);
        return [wx - CX, 10, wz - CZ, (place.near ?? 560) * (phone ? 1.14 : 1), 0.46];
      };
      const from = Math.floor(at);
      const part = at - from;
      const goal = stop(Math.min(from + 1, PLACES.length));
      const [tx, ty, tz, near, lift] = stop(from).map((v, i) => v + (goal[i] - v) * part);
      // between two places the camera pulls back a little, so the way there can be seen
      const reach = near + (from ? Math.sin(part * Math.PI) * 170 : 0);
      const turned = angle + at * 0.34;
      const eye = [
        tx + Math.sin(turned) * Math.cos(lift) * reach,
        ty + Math.sin(lift) * reach,
        tz + Math.cos(turned) * Math.cos(lift) * reach,
      ];
      // on a wide screen the campus sits right of the words
      const view = camera(
        eye,
        [tx, ty, tz],
        phone ? 0.42 : 0.44,
        w / h,
        phone ? 0 : 0.3 * (1 - Math.min(1, at) * 0.75),
      );
      g.viewport(0, 0, canvas.width, canvas.height);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniformMatrix4fv(uView, false, view);
      g.uniform3fv(uEye, eye);
      // the light follows the camera from over its left shoulder, so one side of every block stays bright
      g.uniform3f(uKey, Math.sin(turned - 0.95) * 0.76, 0.65, Math.cos(turned - 0.95) * 0.76);
      g.uniform1f(uTall, canvas.height);
      g.uniform1f(uTime, still ? 0 : now / 1000);
      g.uniform4fv(uBox, model.box);
      g.drawElements(g.TRIANGLES, model.count, g.UNSIGNED_INT, 0);
      g.uniform4fv(uBox, fair.box);
      g.bindVertexArray(land);
      g.drawArrays(g.TRIANGLES, 0, fair.count);
      g.bindVertexArray(null);

      PLACES.forEach((place, i) => {
        const [wx, wz] = toWorld(place.u, place.n);
        const v = [wx - CX, place.y, wz - CZ];
        const on = (r: number) => view[r] * v[0] + view[4 + r] * v[1] + view[8 + r] * v[2] + view[12 + r];
        const x = (on(0) / on(3) / 2 + 0.5) * w;
        const y = (0.5 - on(1) / on(3) / 2) * h;
        pins[i].style.visibility = on(3) > 40 && x > 50 && x < w - 50 && y > 90 && y < h ? 'visible' : 'hidden';
        pins[i].style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, calc(-100% - 26px))`;
      });
    };
    draw(performance.now());
    host.classList.add('ready');
    if (visible && !still) raf = requestAnimationFrame(loop);
  }

  let last = 0;
  let drawn = 0;
  let drawnAt = -1;
  let pace = 8; // running average of the time between frames
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const gap = now - last;
    last = now;
    if (gap < 100) pace += (gap - pace) * 0.04;
    if (pace > 19 && sharp > 0.8) {
      sharp = Math.max(0.8, Math.min(sharp, devicePixelRatio || 1) * 0.8);
      pace = 12; // give the new size a moment before judging it
    }
    // the slow sway needs far fewer frames than a flight or a drag
    const moving = at !== drawnAt || grabbed !== null || Math.abs(push) > 0.00002;
    if (!moving && now - drawn < 24) return;
    const dt = Math.min(50, now - drawn);
    drawn = now;
    drawnAt = at;
    if (grabbed === null) {
      angle += dt * 0.00005 * Math.cos(now / 9000) + push * dt; // sways gently until someone turns it
      push *= 0.94;
    }
    draw(now);
  };

  host.addEventListener(
    'pointerdown',
    (e) => {
      grabbed = e.clientX;
      host.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  host.addEventListener(
    'pointermove',
    (e) => {
      if (grabbed === null) return;
      const d = (e.clientX - grabbed) * -0.005;
      grabbed = e.clientX;
      angle += d;
      push = d / 16;
      if (still) draw(0);
    },
    { signal },
  );
  const release = () => (grabbed = null);
  host.addEventListener('pointerup', release, { signal });
  host.addEventListener('pointercancel', release, { signal });

  const unwait = whenCalm(host, 900, () =>
    start().catch((e) => {
      if (!signal.aborted) console.warn('The campus model did not load.', e);
    }),
  );
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    cancelAnimationFrame(raf);
    if (visible && gl && !still) raf = requestAnimationFrame(loop);
  });
  seen.observe(host);
  const resized = new ResizeObserver(() => gl && draw(performance.now()));
  resized.observe(host);

  const fly = (f: number) => {
    at = Math.max(0, Math.min(PLACES.length, f));
    if (still && gl) draw(0);
  };
  const end = () => {
    stop.abort();
    unwait();
    seen.disconnect();
    resized.disconnect();
    cancelAnimationFrame(raf);
    freeGraphics(gl);
  };
  return { fly, stop: end };
}
