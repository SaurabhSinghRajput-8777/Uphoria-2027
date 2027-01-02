import { prefersReducedMotion } from '@/lib/motion';

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

/* r: canvas size, t: seconds, s: how far the page is scrolled.
   ramp() holds the logo's own colours, from wine to ember. */
const FRAGMENT = `
precision highp float;uniform vec2 r;uniform float t,s;
vec3 ramp(float h){vec3 a=vec3(.239,.004,.114),b=vec3(.318,.004,.122),c=vec3(.561,.043,.129),d=vec3(.780,.110,.173),e=vec3(.953,.345,.141),f=vec3(.984,.651,.298);
h=clamp(h,0.,1.);if(h<.12)return mix(a,b,h/.12);if(h<.36)return mix(b,c,(h-.12)/.24);if(h<.58)return mix(c,d,(h-.36)/.22);if(h<.82)return mix(d,e,(h-.58)/.24);return mix(e,f,(h-.82)/.18);}
float fold(float a,float b,float edge,float soft){float d=a-edge;return d<0.?exp(d*soft):exp(-d*70.);}
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 u=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 p=vec2(u.x*as,u.y);float k=min(1.,.45+as*.35)*mix(1.,.86,smoothstep(.15,.6,s));
vec2 dir=normalize(vec2(.62,-.78)),q=p-vec2(0.,1.);float a=dot(q,dir)/k,b=dot(q,vec2(-dir.y,dir.x))/k;
float w=.09*sin(b*2.6+t*.22+s*1.7)+.04*sin(b*5.1-t*.17+s);
float h=.62*fold(a,b,.30+w+.05*sin(s*2.),7.)*smoothstep(1.35,.1,abs(b-.15));
h+=.42*fold(a,b,.13+w*1.4,11.)*smoothstep(1.1,.0,abs(b+.1));
q=vec2(as,0.)-p;q=vec2(q.x,-q.y);a=dot(q,dir)/k;b=dot(q,vec2(-dir.y,dir.x))/k;
float v=.10*sin(b*2.3+1.+t*.19-s*1.5)+.035*sin(b*5.6+t*.15);
float g=exp(-max(a-.08,0.)*3.1)*.52*smoothstep(1.7,.2,abs(b));
g+=.62*fold(-a,b,-(.27+v),5.5)*smoothstep(1.25,.05,abs(b-.05));
g*=mix(1.,.18,smoothstep(.25+v,.02+v,a)*step(a,.27+v));
g+=.5*fold(-a,b,-(.10+v*.8),9.)*smoothstep(.9,.0,abs(b));
h=(h*.9+g)*mix(1.,.6,smoothstep(.15,.6,s));h+=(n(gl_FragCoord.xy+fract(t))-.5)*.022;gl_FragColor=vec4(ramp(h),1.);}`;

/** Draws the logo's silk folds with a fragment shader. Without WebGL the CSS gradient on <html> stays instead. */
export function mountSilk(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) {
    canvas.style.display = 'none';
    return;
  }
  const still = prefersReducedMotion();

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
    return shader;
  };
  let uSize: WebGLUniformLocation | null;
  let uTime: WebGLUniformLocation | null;
  let uScroll: WebGLUniformLocation | null;
  const setup = () => {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    // one triangle that covers the screen
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    uSize = gl.getUniformLocation(program, 'r');
    uTime = gl.getUniformLocation(program, 't');
    uScroll = gl.getUniformLocation(program, 's');
    return () => {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  };
  let clear = setup();

  let rested = 0; // how long the folds have stood still for a finger, so they go on from where they were
  const draw = (now: number) => {
    gl.uniform2f(uSize, canvas.width, canvas.height);
    gl.uniform1f(uTime, still ? 3 : (now - rested) / 1000 + 3);
    gl.uniform1f(uScroll, (scrollY / innerHeight) * 0.55);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let width = 0;
  const resize = () => {
    // phones resize whenever the address bar hides; only a new width matters there
    if (width === innerWidth && innerWidth < 860) return;
    width = innerWidth;
    const scale = Math.min(0.75, 900 / innerWidth); // soft folds do not need full resolution
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(performance.now());
  };

  /** Whether a page is turning, a finger is turning the photo wall, or the evening over the hostel covers the whole screen. */
  const unseen = () =>
    'turn' in document.documentElement.dataset ||
    'swipe' in document.documentElement.dataset ||
    (scrollY < innerHeight * 1.5 && !!document.querySelector('.stay-stage'));

  let raf = 0;
  let last = 0;
  let before = 0;
  let lastScroll = -1;
  const loop = (now: number) => {
    // full rate while scrolling, about 25 fps at rest
    if (before && 'swipe' in document.documentElement.dataset) rested += now - before;
    before = now;
    const moved = scrollY !== lastScroll;
    if (now - last > (moved ? 15 : 40) && (moved || !unseen())) {
      last = now;
      lastScroll = scrollY;
      draw(now);
    }
    raf = requestAnimationFrame(loop);
  };
  const onScroll = () => draw(0);
  // when the graphics of the browser start over, the CSS gradient fills in until the folds can be drawn again
  const onLost = (e: Event) => {
    e.preventDefault();
    canvas.style.display = 'none';
  };
  const onRestored = () => {
    clear = setup();
    canvas.style.display = '';
    width = 0;
    resize();
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  resize();
  addEventListener('resize', resize);
  if (still) addEventListener('scroll', onScroll, { passive: true });
  else raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', resize);
    removeEventListener('scroll', onScroll);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
    clear();
  };
}
