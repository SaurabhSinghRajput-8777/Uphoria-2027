import { clamp, prefersReducedMotion } from '@/lib/motion';
import { fillWith, release } from './gl';
import { ease, mountPin } from './pin';

/* photos that follow one another: a beam of stage light passes over, and the next one is behind it */
const FRAGMENT = `precision highp float;
uniform vec2 res; uniform vec3 hole; uniform vec4 boxA, boxB; uniform sampler2D a, b;
uniform float pass, open, ring, t;
// no sine in here: graphics cards round it differently from cell to cell, and squares show up
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return abs(fract((q.x+q.y)*q.z)*2.-1.);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*noise(p);p=p*2.03+7.1;k*=.5;}return v;}
vec3 photo(sampler2D s, vec4 q, vec2 at){return texture2D(s,clamp((at-q.xy)/q.zw,.002,.998)).rgb;}
void main(){
  vec2 at=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), uv=at/res;
  float d=length(at-hole.xy)-hole.z;
  float inside=1.-smoothstep(-1.,1.,d);
  if(inside<=0.) {gl_FragColor=vec4(0.);return;}
  vec3 c=photo(a,boxA,at);
  if(pass>0.){
    vec2 q=at/min(res.x,res.y);
    float k=pass*1.75-.37-uv.x*.78-uv.y*.2-.07*fbm(q*2.2+t*.05);
    float beam=exp(-k*k*55.);
    c=mix(c,photo(b,boxB,at),smoothstep(-.11,.11,k));
    c+=(c*.9+vec3(.5,.22,.07))*beam;
  }
  // words lie on the lower part of the full photo
  c*=mix(1.,mix(.96,.3,smoothstep(.3,.95,uv.y))*mix(.62,1.,smoothstep(0.,.18,uv.y)),open);
  c+=(hash(at+fract(t)*91.)-.5)*.05*open;
  c=mix(c,vec3(1.),smoothstep(-ring-1.,-ring+1.,d));
  gl_FragColor=vec4(c*inside,inside);
}`;

const HOLD = [0.4, 0.62, 0.84]; // where each photo starts to give way, along the way
const PASSES = 0.1;

/** The round window grows until the photo fills the screen, then one photo gives way to the next behind each line. */
export function mountStory(run: HTMLElement, files: string[]) {
  const canvas = run.querySelector('canvas')!;
  const slot = run.querySelector<HTMLElement>('.hole')!;
  const lines = [...run.querySelectorAll<HTMLElement>('.lines > *')];
  if (prefersReducedMotion()) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' });
  const at = gl && fillWith(gl, FRAGMENT, ['res', 'hole', 'boxA', 'boxB', 'a', 'b', 'pass', 'open', 'ring', 't']);

  const photos = files.map((file, i) => {
    const image = new Image();
    const texture = gl?.createTexture() ?? null;
    const photo = { texture, ready: false, ratio: 1 };
    image.onload = () => {
      if (!gl) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      for (const [name, value] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ])
        gl.texParameteri(gl.TEXTURE_2D, name, value);
      photo.ratio = image.width / image.height;
      photo.ready = true;
      if (i === 0) run.classList.add('drawn');
    };
    image.src = file;
    return photo;
  });

  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  const point = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener('pointermove', point, { passive: true });

  const stop = mountPin(
    run,
    (p, now) => {
      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;
      const open = ease(p, 0.02, 0.2);
      run.style.setProperty('--o', open.toFixed(4));
      run.style.setProperty('--px', sx.toFixed(3));
      run.style.setProperty('--py', sy.toFixed(3));
      lines.forEach((line, i) => {
        const from = i ? HOLD[i - 1] + 0.05 : 0.17;
        const until = HOLD[i] ?? 2;
        line.style.setProperty('--in', clamp((p - from) / 0.1).toFixed(3));
        line.style.setProperty('--out', clamp((p - until) / 0.05).toFixed(3));
      });
      if (!gl || !at || !photos[0].ready) return;

      const dpr = Math.min(1.3, devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      const box = slot.getBoundingClientRect();
      const top = canvas.getBoundingClientRect().top;
      const r = box.width / 2;
      const cx = box.left + r;
      const cy = box.top - top + r;
      const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) + 20;

      let n = 0;
      let pass = 0;
      HOLD.forEach((from, i) => {
        if (p > from) {
          n = i;
          pass = clamp((p - from) / PASSES);
        }
      });
      if (pass >= 1) {
        n++;
        pass = 0;
      }
      if (pass && !photos[n + 1].ready) pass = 0;
      if (!photos[n].ready) n = 0;

      /** Where photo i lies on the screen, in pixels. The first one starts out inside the round window. */
      const lay = (i: number) => {
        const { ratio } = photos[i];
        const zoom = 1.1 + 0.05 * Math.sin(now / 9000 + i * 2);
        let H = Math.max(h, w / ratio) * zoom;
        let X = w / 2;
        let Y = h / 2;
        if (!i) {
          H = r * 2.28 + (H - r * 2.28) * open;
          X = cx + (X - cx) * open;
          Y = cy + (Y - cy) * open;
        }
        const W = H * ratio;
        return [(X - W / 2 - sx * 14) * dpr, (Y - H / 2 - sy * 10) * dpr, W * dpr, H * dpr] as const;
      };
      const next = Math.min(n + 1, photos.length - 1);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, photos[n].texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, photos[next].texture);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(at.a, 0);
      gl.uniform1i(at.b, 1);
      gl.uniform2f(at.res, canvas.width, canvas.height);
      gl.uniform3f(at.hole, cx * dpr, cy * dpr, (r + (far - r) * open) * dpr);
      gl.uniform4f(at.boxA, ...lay(n));
      gl.uniform4f(at.boxB, ...lay(next));
      gl.uniform1f(at.pass, pass);
      gl.uniform1f(at.open, open);
      gl.uniform1f(at.ring, Math.max(5, w * 0.006) * dpr);
      gl.uniform1f(at.t, (now / 1000) % 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    true,
  );

  return () => {
    stop();
    removeEventListener('pointermove', point);
    release(gl);
  };
}
