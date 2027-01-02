import { prefersReducedMotion } from '@/lib/motion';
import { fillWith, release } from './gl';

/* The footer is one piece of dark wine satin with the logo printed on it, so the letters ride on its waves.
   r: canvas size, d: pixels per css pixel, t: seconds, m: pointer (x, y, strength), l: the logo's place (x, y, width, height),
   w: the last tap (x, y, seconds since), v: how much of the logo is inked, 0 to 1 */
const FRAGMENT = `
precision highp float;uniform vec2 r;uniform float d,t,v;uniform vec3 m,w;uniform vec4 l;uniform sampler2D logo;
float ridge(float s){float c=.5+.5*sin(s);return c*c*(1.6-.6*c);}
float front(vec2 p){return v*1.3-(p.x-l.x)/l.z-.05*sin(p.y*.021)-.012*sin(p.y*.07+1.);}
float cloth(vec2 p){float x=p.x*.58+p.y*1.05+30.*sin(p.x*.0052-t*.13)+16.*sin(p.y*.012+p.x*.0031+t*.16);
float h=1.05*ridge(x*.0082+t*.18)+.3*ridge(x*.0185-t*.14+p.x*.0046)+.08*sin(p.x*.017-p.y*.015+t*.3);
float g=length(p-m.xy);h+=m.z*.26*exp(-g*g/42000.)*cos(g*.018-t*1.6);
g=length(p-w.xy)-w.z*430.;h+=.42*exp(-g*g/2600.)*exp(-w.z*1.7);
g=front(p)*l.z;return h+.4*exp(-g*g/3200.)*step(.001,v)*step(v,.999);}
float ink(vec2 p){vec2 u=(p-l.xy)/l.zw;vec2 e=step(vec2(0.),u)*step(u,vec2(1.));return texture2D(logo,u).a*e.x*e.y;}
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/d;
float h=cloth(p);vec2 n=vec2(cloth(p+vec2(2.,0.))-h,cloth(p+vec2(0.,2.))-h)*30.;
vec3 up=normalize(vec3(-n,1.15));float light=clamp(dot(up,normalize(vec3(-.45,-.62,.66))),0.,1.);
float sheen=pow(clamp(dot(up,normalize(vec3(-.3,-.42,1.1))),0.,1.),26.);
float k=light*.92+.10*p.x/(r.x/d);
vec3 night=vec3(.150,0.,.064),wine=vec3(.262,.004,.112),claret=vec3(.440,.014,.124),red=vec3(.545,.045,.130);
vec3 c=k<.3?mix(night,wine,smoothstep(0.,.3,k)):k<.66?mix(wine,claret,smoothstep(.3,.66,k)):mix(claret,red,smoothstep(.66,1.02,k));
c+=vec3(.60,.16,.07)*sheen*.13+grain(gl_FragCoord.xy)*.014;
vec2 s=p+n*2.2;float shown=smoothstep(0.,.07,front(s)),a=ink(s)*shown;
float shade=ink(s-vec2(1.5,2.5))*shown*(1.-a);
c*=1.-shade*.45;c=mix(c,mix(vec3(.93,.84,.84),vec3(1.),smoothstep(.15,.6,light)),a);
gl_FragColor=vec4(c,1.);}`;

/** Draws the footer's silk, with the logo on it, into the canvas. Without WebGL the CSS gradient and the flat logo stay. */
export function mountFlag(canvas: HTMLCanvasElement) {
  const panel = canvas.parentElement!;
  const mark = panel.querySelector<HTMLElement>('.endlogo')!;
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const still = prefersReducedMotion();
  const picture = new Image();
  const pointer = { x: 0, y: 0, power: 0, goal: 0 };
  let at: Record<string, WebGLUniformLocation | null> = {};
  let raf = 0;
  let last = 0;
  let rested = 0; // how long the satin has stood still for a finger on the photo wall (lib/effects/wall.ts)
  let ready = false;
  let inked = still ? 1 : 0; // the logo is inked on once, just before it first comes into view
  let inking = false;
  const tap = { x: 0, y: 0, at: -100 };

  const setup = () => {
    const places = fillWith(gl, FRAGMENT, ['r', 'd', 't', 'm', 'l', 'w', 'v']);
    if (!places) return false;
    at = places;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return true;
  };

  const draw = (now: number) => {
    pointer.power += (pointer.goal - pointer.power) * 0.06;
    if (inking) inked = Math.min(1, inked + Math.min(0.05, (now - last) / 1000) / 1.2);
    last = now;
    gl.uniform1f(at.v, inked);
    gl.uniform3f(at.w, tap.x, tap.y, Math.min(20, now / 1000 - tap.at));
    gl.uniform1f(at.t, still ? 4 : (now - rested) / 1000);
    gl.uniform3f(at.m, pointer.x, pointer.y, pointer.power);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    if (!ready || gl.isContextLost()) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const box = canvas.getBoundingClientRect();
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // the logo is scaled down here, at the size it is shown, so its thin lines stay smooth.
    // offset sizes, because the logo may still be sliding into place
    const [w, h] = [mark.offsetWidth, mark.offsetHeight];
    const print = document.createElement('canvas');
    print.width = Math.round(w * ratio);
    print.height = Math.round(h * ratio);
    const pen = print.getContext('2d')!;
    pen.imageSmoothingQuality = 'high';
    pen.drawImage(picture, 0, 0, print.width, print.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, print);
    let [x, y] = [0, 0];
    for (let e: HTMLElement | null = mark; e && e !== panel; e = e.offsetParent as HTMLElement | null) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    gl.uniform2f(at.r, canvas.width, canvas.height);
    gl.uniform1f(at.d, ratio);
    gl.uniform4f(at.l, x, y, w, h);
    draw(performance.now());
    panel.classList.add('silken');
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if ('swipe' in document.documentElement.dataset) {
      rested += now - last;
      last = now;
      return;
    }
    const lively = (inking && inked < 1) || now / 1000 - tap.at < 2.5 || pointer.goal;
    if (now - last < (lively ? 15 : 30)) return; // slow waves need no more than about 30 frames a second
    draw(now);
  };
  // it only runs while the footer is on screen
  const seen = new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    cancelAnimationFrame(raf);
    if (entry.isIntersecting && ready && !still && !gl.isContextLost()) raf = requestAnimationFrame(loop);
  });
  // by the logo itself, because on a phone much of the footer lies above and below it
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      inking = true;
      near.disconnect();
    },
    { rootMargin: '0px 0px 25% 0px' },
  );
  const start = () => {
    ready = setup();
    if (!ready) return;
    resize();
    seen.disconnect();
    seen.observe(panel);
    if (!inking) near.observe(mark);
  };
  const onMove = (e: PointerEvent) => {
    const box = panel.getBoundingClientRect();
    pointer.x = e.clientX - box.left;
    pointer.y = e.clientY - box.top;
    pointer.goal = 1;
  };
  const onTap = (e: PointerEvent) => {
    onMove(e);
    if (e.pointerType !== 'mouse') pointer.goal = 0;
    Object.assign(tap, {
      x: pointer.x,
      y: pointer.y,
      at: performance.now() / 1000,
    });
  };
  const onLeave = () => (pointer.goal = 0);
  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    panel.classList.remove('silken');
  };

  const size = new ResizeObserver(resize);
  size.observe(panel);
  panel.addEventListener('pointermove', onMove);
  panel.addEventListener('pointerdown', onTap);
  panel.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', start);
  picture.onload = start;
  picture.src = '/assets/logo-white.webp';

  return () => {
    picture.onload = null;
    cancelAnimationFrame(raf);
    seen.disconnect();
    near.disconnect();
    size.disconnect();
    panel.removeEventListener('pointermove', onMove);
    panel.removeEventListener('pointerdown', onTap);
    panel.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', start);
    panel.classList.remove('silken');
    release(gl);
  };
}
