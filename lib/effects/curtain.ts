import { clamp, prefersReducedMotion } from '@/lib/motion';
import { fillWith, release } from './gl';

/* A velvet curtain with one opening for each artist. Behind an opening: stage light, haze, and someone standing in it,
   too far out of focus to recognise.
   r: canvas size, d: pixels per css pixel, t: seconds, b: where the openings are (x, y, width, height),
   g: columns and rows, o: how far each opening is parted, l: how bright its light is */
const FRAGMENT = `
precision highp float;uniform vec2 r,g;uniform float d,t;uniform vec4 b;uniform float o[6];uniform float l[6];
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float haze(vec2 p){return .55*noise(p)+.3*noise(p*2.1+7.)+.15*noise(p*4.3+3.);}
float oval(vec2 p,vec2 c,vec2 s){return (length((p-c)/s)-1.)*min(s.x,s.y);}
float bar(vec2 p,vec2 a,vec2 c,float w,float z){vec2 q=p-a,e=c-a;float k=clamp(dot(q,e)/dot(e,e),0.,1.);return length(q-e*k)-mix(w,z,k);}
float join(float a,float c,float k){float h=clamp(.5+.5*(c-a)/k,0.,1.);return mix(c,a,h)-k*h*(1.-h);}
/* someone at a microphone, feet at 0, about 1 tall, y up. Odd ones hold the stand, even ones hold the mic itself */
float person(vec2 p,float n){float k=hash(vec2(n,4.)),face=mod(n,4.)<1.5?1.:-1.;p.x*=face;
float sway=sin(t*.55+n*2.1);p.x-=(.010*sway+.018)*smoothstep(.1,1.,p.y);
float w=.93+.12*k,locks=step(1.5,mod(n,3.));
vec2 h=vec2(.012+.004*sway,.922);
float f=oval(p,h,vec2(.043,.060));f=join(f,oval(p,h+vec2(.012,-.032),vec2(.030,.036)),.02);
float hair=mix(oval(p,h+vec2(-.010,.014),vec2(.047,.054)),join(oval(p,h+vec2(-.008,.006),vec2(.056,.066)),bar(p,h+vec2(-.035,-.02),vec2(-.050,.80),.032,.020),.03),locks);
f=join(f,hair,.012);
f=join(f,bar(p,vec2(.004,.88),vec2(-.002,.815),.025,.032),.022);
f=join(f,bar(p,vec2(-.082*w,.790),vec2(.082*w,.790),.026,.026),.045);
f=join(f,bar(p,vec2(0.,.755),vec2(0.,.60),.088*w,.064*w),.04);
f=join(f,bar(p,vec2(0.,.60),vec2(.004,.49),.064*w,.077*w),.05);
float stand=mod(n,2.);
vec2 e1=mix(vec2(.150,.690),vec2(.158,.655),stand)*vec2(w,1.),hand=mix(vec2(.058,.868),vec2(.070,.745),stand);
float arm=bar(p,vec2(.096*w,.782),e1,.030,.023);arm=join(arm,bar(p,e1,hand,.023,.016),.012);
vec2 e2=mix(vec2(-.136,.640),vec2(-.132,.668),stand)*vec2(w,1.),h2=mix(vec2(-.112,.500),vec2(.052,.700),stand);
arm=min(arm,join(bar(p,vec2(-.096*w,.782),e2,.030,.023),bar(p,e2,h2,.023,.017),.012));
f=join(f,arm,.014);
f=join(f,join(bar(p,vec2(-.036,.50),vec2(-.052,.27),.046,.032),bar(p,vec2(-.052,.27),vec2(-.060,.02),.031,.020),.015),.03);
f=join(f,join(bar(p,vec2(.040,.50),vec2(.066,.28),.046,.031),bar(p,vec2(.066,.28),vec2(.058,.02),.030,.020),.015),.03);
f=min(f,min(bar(p,vec2(-.062,.012),vec2(-.092,.008),.016,.012),bar(p,vec2(.060,.012),vec2(.096,.008),.016,.012)));
vec2 mic=mix(vec2(.050,.892),vec2(.066,.878),stand);
f=min(f,bar(p,mic,hand,.013,.007));
return min(f,mix(9.,bar(p,vec2(.078,0.),vec2(.066,.87),.0035,.0035),stand));}
float fold(float m,float n){float a=m*22.+1.3*sin(m*7.+n)+n;float c=.5+.5*sin(a);return c*c*(1.5-.5*c)+.22*sin(a*2.3+n);}
vec3 velvet(float k){vec3 night=vec3(.075,0.,.030),wine=vec3(.225,.004,.090),claret=vec3(.450,.014,.120),red=vec3(.640,.055,.140);
return k<.3?mix(night,wine,smoothstep(0.,.3,k)):k<.66?mix(wine,claret,smoothstep(.3,.66,k)):mix(claret,red,smoothstep(.66,1.05,k));}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/d;vec2 full=r/d,cell=vec2(b.z/g.x,b.w/g.y);
float row=clamp(floor((p.y-b.y)/cell.y),0.,g.y-1.),col=clamp(floor((p.x-b.x)/cell.x),0.,g.x-1.);
float n=row*g.x+col,open=0.,lit=0.;
for(int i=0;i<6;i++)if(abs(float(i)-n)<.5){open=o[i];lit=l[i];}
vec2 c=vec2(b.x+(col+.5)*cell.x,b.y+row*cell.y);float v=(p.y-c.y)/cell.y,u=(p.x-c.x)/(cell.x*.5);
float ground=.86,H=cell.y*ground,rise=smoothstep(-.02,.62,v);
float a=open*(.82*pow(rise,.75)+.008*sin(v*9.+t*.7+n))*smoothstep(.0,.10,v);
float x=abs(u),side=sign(u);
/* behind the curtain */
vec2 q=vec2(p.x-c.x,c.y+H-p.y)/H;
float tall=min(.80,cell.x*1.55/H)*(.94+.1*hash(vec2(n,2.)));
float smoke=haze(vec2(q.x*3.+n*5.+t*.05,q.y*2.6-t*.07));
float glow=exp(-dot(q-vec2(0.,tall*.72),(q-vec2(0.,tall*.72))*vec2(9.,3.4))*1.5);
float shaft=exp(-pow(q.x/(.05+.17*(1.05-q.y)),2.))*smoothstep(-.1,1.,q.y);
float power=lit*(.62*glow+.55*shaft)*(.55+.8*smoke);
vec3 light=mix(vec3(.30,.01,.07),vec3(.90,.17,.10),smoothstep(.05,.5,power));
light=mix(light,vec3(.99,.62,.27),smoothstep(.45,1.0,power));
vec3 back=vec3(.055,0.,.024)+light*power*1.15;
float who=person(q/tall,n)*tall;
float shape=1.-smoothstep(-.012,.021,who);
/* low haze swallows the legs */
float low=(.16+smoothstep(.50,.0,q.y/tall))*(.35+.8*haze(vec2(q.x*5.-t*.10+n*3.,q.y*6.)));
back+=vec3(.42,.05,.05)*low*lit*.55;
back=mix(back,vec3(.062,.0,.028)+light*power*.07,shape*(1.-.62*low));
back+=vec3(.95,.38,.16)*exp(-abs(who-.004)*120.)*power*.38*smoothstep(.0,.5,q.y/tall);
/* the velvet */
float e=1.5/(cell.x*.5),m=(x-a)/max(.08,1.-a);
float lean=.05*sin(v*2.6+n)*(1.-rise*.5)+.004*sin(t*.5+v*5.);
float key=n*2.+step(0.,side)+3.;
float f0=fold(m+lean,key),f1=fold(m+lean+e/max(.08,1.-a),key);
float slope=(f0-f1)/e*.050*side;
float k=.40+.46*f0*.55+slope*.30;
vec2 s1=vec2(full.x*(.5+.36*sin(t*.17)),b.y+b.w*.40),s2=vec2(full.x*(.5+.40*sin(t*.13+2.4)),b.y+b.w*.34);
vec2 z=vec2(max(170.,full.x*.13),b.w*.46);
float spot=exp(-dot((p-s1)/z,(p-s1)/z))+exp(-dot((p-s2)/z,(p-s2)/z));
k*=(.34+.62*spot)*smoothstep(1.06,.5,abs(v-.42)+.12);
vec3 cloth=velvet(clamp(k,0.,1.1));
float edge=max(0.,x-a)*cell.x*.5;
cloth+=vec3(.95,.30,.12)*lit*open*(.55*exp(-edge/5.)+.24*exp(-edge/26.)*(.4+f0))*smoothstep(.0,.3,v);
cloth*=1.-.45*exp(-edge/14.)*(1.-open);
vec3 color=mix(back,cloth,smoothstep(-e*.8,e*.8,x-a+(1.-smoothstep(0.,e*2.,a))*e*1.7));
/* the stage floor, with the light falling out over it */
float w=(p.y-c.y-H)/cell.y;
if(w>0.){float wide=a+w*2.6;float spill=(1.-smoothstep(wide*.35,wide+.12,x))*exp(-w*9.)*lit*open;
float shade=1.-smoothstep(.0,.16,abs(u)*cell.x*.5/H/tall-.03);
vec3 board=vec3(.070,.0,.030)+velvet(.32)*exp(-w*30.)*.35;
color=board+mix(vec3(.80,.12,.10),vec3(.99,.55,.24),spill)*spill*1.25*(1.-.72*shade*exp(-w*7.));
color*=.94+.06*step(.5,fract((p.x-c.x)/cell.x*5.));}
color+=(hash(gl_FragCoord.xy)-.5)*.016;
float ends=smoothstep(0.,full.y*.16,p.y)*smoothstep(0.,full.y*.055,full.y-p.y);
gl_FragColor=vec4(color*ends,ends);}`;

const NAMES = ['r', 'g', 'd', 't', 'b', 'o', 'l'];

/** Runs the artist reveal: the curtain parts in front of one artist after another as the section is scrolled. */
export function mountCurtain(canvas: HTMLCanvasElement) {
  const stage = canvas.parentElement!;
  const section = stage.parentElement!;
  const list = stage.querySelector<HTMLElement>('ol')!;
  const bays = [...list.children] as HTMLElement[];
  const gl = canvas.getContext('webgl', {
    antialias: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const still = prefersReducedMotion();
  const events = new AbortController();
  const { signal } = events;
  const open = bays.map(() => 0);
  const light = bays.map(() => 0);
  let at: Record<string, WebGLUniformLocation | null> = {};
  let chosen = -1; // the artist being pointed at
  let ready = false;
  let raf = 0;
  let last = 0;

  const setup = () => {
    const places = fillWith(gl, FRAGMENT, NAMES);
    if (!places) return false;
    at = places;
    return true;
  };

  /** 0 when the section fills the screen, 1 when it is about to leave */
  const progress = () => {
    const box = section.getBoundingClientRect();
    const room = box.height - innerHeight;
    return still || room < 40 ? 1 : clamp(-box.top / room);
  };

  const draw = (now: number) => {
    const ease = still || !last ? 1 : 1 - Math.exp(-Math.min(100, now - last) / 240);
    last = now;
    const p = progress();
    bays.forEach((bay, i) => {
      const x = clamp((p - 0.04 - i * 0.115) / 0.24);
      const parted = x * x * (3 - 2 * x);
      const focus = chosen < 0 ? 0 : chosen === i ? 1 : -1;
      open[i] += (0.03 + parted * (0.72 + 0.2 * focus) - open[i]) * ease;
      light[i] += (0.35 + parted * (0.65 + (focus > 0 ? 0.35 : focus * 0.4)) - light[i]) * ease;
      bay.classList.toggle('lit', parted > 0.5);
    });
    gl.uniform1f(at.t, still ? 8 : now / 1000);
    gl.uniform1fv(at.o, open);
    gl.uniform1fv(at.l, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    if (!ready || gl.isContextLost()) return;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length;
    gl.uniform2f(at.r, canvas.width, canvas.height);
    gl.uniform1f(at.d, ratio);
    gl.uniform2f(at.g, columns, Math.ceil(bays.length / columns));
    gl.uniform4f(at.b, list.offsetLeft, list.offsetTop, list.offsetWidth, list.offsetHeight);
    draw(performance.now());
    stage.classList.add('drawn');
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last > 22) draw(now);
  };
  const seen = new IntersectionObserver((entries) => {
    cancelAnimationFrame(raf);
    if (entries[entries.length - 1].isIntersecting && ready && !still && !gl.isContextLost())
      raf = requestAnimationFrame(loop);
  });
  const start = () => {
    ready = setup();
    if (!ready) return;
    resize();
    seen.disconnect();
    seen.observe(stage);
  };

  bays.forEach((bay, i) => {
    bay.addEventListener('pointerenter', () => (chosen = i), { signal });
    bay.addEventListener('pointerleave', () => (chosen = -1), { signal });
  });
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      stage.classList.remove('drawn');
    },
    { signal },
  );
  canvas.addEventListener('webglcontextrestored', start, { signal });
  const size = new ResizeObserver(resize);
  size.observe(stage);
  size.observe(list);
  start();

  return () => {
    events.abort();
    cancelAnimationFrame(raf);
    seen.disconnect();
    size.disconnect();
    stage.classList.remove('drawn');
    release(gl);
  };
}
