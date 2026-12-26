import { prefersReducedMotion } from '@/lib/motion';
import { dateMask, GRAINS } from './figures';
import { compile, placesOf } from './gl';

/* a: where a grain lies, b: where it goes, s: its own chance. m: how far the move is, k: how hard the plate shakes,
   c: middle and half size of the plate, h: the mouse, all in canvas pixels */
const VERTEX = `
attribute vec2 a,b,s;uniform vec2 r,h;uniform vec3 c;uniform float m,t,k,d;varying float v;varying vec2 w;
void main(){float q=clamp(m*1.7-s.x*.7,0.,1.);q=q*q*(3.-2.*q);
float up=sin(q*3.14159);float ang=s.y*6.2832;vec2 way=vec2(cos(ang),sin(ang));
vec2 p=mix(a,b,q);p+=way*up*(.05+.32*s.x*s.x);
p+=vec2(-p.y,p.x)*up*.22;
p+=vec2(sin(t*31.+ang*9.),cos(t*37.+ang*7.))*(.0016+.012*k*s.x);
vec2 px=c.xy+p*c.z;vec2 g=px-h;float l=length(g)/c.z;px+=normalize(g+.001)*c.z*.13*exp(-l*l*34.);
v=.45+.55*fract(s.x*7.3+s.y*3.1);float glint=step(.965,fract(s.y*41.7))*pow(.5+.5*sin(t*1.7+ang*13.),6.);
v+=glint*1.4;w=p;
gl_PointSize=d*(1.05+.75*fract(s.x*13.7)+1.5*glint+.5*up);
gl_Position=vec4(px.x/r.x*2.-1.,1.-px.y/r.y*2.,0.,1.);}`;
const FRAGMENT = `
precision mediump float;uniform vec3 x,y;varying float v;varying vec2 w;
void main(){float e=length(gl_PointCoord-.5);float a=smoothstep(.5,.3,e)*min(v,1.);
vec3 c=mix(x,y,clamp(length(w)*.95+(v-.8)*.35,0.,1.));c+=max(v-1.,0.)*.5;gl_FragColor=vec4(c*a,a);}`;

/** Sand on one day's card. Returns `show`: 0 spells the date, 1 and up are the acts of that night. */
export function mountSand(canvas: HTMLCanvasElement, day: number, date: string, sand: [number[], number[]]) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  const still = prefersReducedMotion();
  const card = canvas.parentElement!;
  const spots: Float32Array[] = []; // worked out once, kept if the graphics are reset
  let buffers: WebGLBuffer[] = [];
  let at: ReturnType<typeof placesOf> | undefined;
  let spot: Record<'a' | 'b' | 's', number>;
  let from = 0;
  let to = 0;
  let next = 0;
  let move = 1;
  let shake = 0;
  let seen = false;
  let ready = false;
  let gone = false;
  let worker: Worker | undefined;
  let raf = 0;
  let last = 0;
  let centre = [0, 0, 1];
  const mouse = [-9999, -9999];

  const chance = new Float32Array(GRAINS * 2).map(() => Math.random());
  const feed = (place: number, buffer: WebGLBuffer) => {
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    gl!.enableVertexAttribArray(place);
    gl!.vertexAttribPointer(place, 2, gl!.FLOAT, false, 0, 0);
  };
  const store = (data: Float32Array) => {
    const buffer = gl!.createBuffer();
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
    return buffer;
  };
  const draw = (now: number) => {
    if (!gl || !at || !ready || gl.isContextLost()) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (move >= 1 && next !== to && buffers[next]) {
      from = to;
      to = next;
      move = still ? 1 : 0;
      shake = 1;
    }
    move = Math.min(1, move + dt / 1.25);
    shake *= Math.exp(-dt * 2.2);
    feed(spot.a, buffers[from]);
    feed(spot.b, buffers[to]);
    gl.uniform1f(at.m, move);
    gl.uniform1f(at.k, still ? 0 : shake);
    gl.uniform1f(at.t, still ? 1 : (now / 1000) % 600);
    gl.uniform2f(at.h, mouse[0], mouse[1]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, GRAINS);
  };
  const resize = () => {
    const ratio = Math.min(devicePixelRatio, canvas.clientWidth < 220 ? 3 : 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    const half = canvas.width / 2;
    centre = [half, half * 1.02, half * 0.9];
    if (!gl || !at) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at.r, canvas.width, canvas.height);
    gl.uniform3f(at.c, centre[0], centre[1], centre[2]);
    gl.uniform1f(at.d, ratio * Math.max(0.42, Math.min(1.25, canvas.clientWidth / 340)));
    draw(performance.now());
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    draw(now);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (!seen || !ready) return;
    if (still) draw(performance.now());
    else raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!gl || !spots.length) return;
    const program = compile(gl, VERTEX, FRAGMENT);
    if (!program) return;
    at = placesOf(gl, program, ['r', 'h', 'c', 'm', 't', 'k', 'd', 'x', 'y']);
    spot = {
      a: gl.getAttribLocation(program, 'a'),
      b: gl.getAttribLocation(program, 'b'),
      s: gl.getAttribLocation(program, 's'),
    };
    buffers = spots.map(store);
    feed(spot.s, store(chance));
    gl.uniform3fv(at.x, sand[0]);
    gl.uniform3fv(at.y, sand[1]);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    ready = true;
    resize();
    canvas.classList.add('drawn'); // the printed date steps aside
    run();
  };

  // the figures take a moment to work out, so a worker starts on them well before the card is reached
  const near = new IntersectionObserver(
    async (entries) => {
      if (!entries[entries.length - 1].isIntersecting || !gl) return;
      near.disconnect();
      await document.fonts.ready;
      if (gone) return;
      worker = new Worker(new URL('./sand.worker.ts', import.meta.url), { type: 'module' });
      worker.onmessage = (e: MessageEvent<Float32Array>) => {
        spots.push(e.data);
        if (ready) buffers.push(store(e.data));
        else start();
      };
      worker.postMessage({ day, date: dateMask(date, getComputedStyle(card.querySelector('b')!).fontFamily) });
    },
    { rootMargin: '2000px' },
  );
  near.observe(canvas);
  const look = new IntersectionObserver((entries) => {
    seen = entries[entries.length - 1].isIntersecting;
    run();
  });
  look.observe(canvas);
  const size = new ResizeObserver(resize);
  size.observe(canvas);

  const point = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || still) return;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    mouse[0] = x * canvas.width;
    mouse[1] = y * canvas.height;
    card.style.setProperty('--tx', `${((x - 0.5) * 7).toFixed(2)}deg`);
    card.style.setProperty('--ty', `${((0.5 - y) * 5).toFixed(2)}deg`);
  };
  const leave = () => {
    mouse[0] = mouse[1] = -9999;
    card.style.removeProperty('--tx');
    card.style.removeProperty('--ty');
  };
  const lost = (e: Event) => {
    e.preventDefault();
    ready = false;
    cancelAnimationFrame(raf);
  };
  card.addEventListener('pointermove', point);
  card.addEventListener('pointerleave', leave);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', start);

  return {
    show: (i: number) => {
      next = i;
      if (still) draw(performance.now());
    },
    stop: () => {
      gone = true;
      worker?.terminate();
      cancelAnimationFrame(raf);
      near.disconnect();
      look.disconnect();
      size.disconnect();
      card.removeEventListener('pointermove', point);
      card.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', start);
    },
  };
}
