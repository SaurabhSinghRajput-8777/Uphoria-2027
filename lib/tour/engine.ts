import * as THREE from 'three';
import { prefersReducedMotion } from '@/lib/motion';
import { loadCampus, loadGround, type Lamps } from './campus';
import { dressCampus } from './decor';
import { STOPS } from './stops';

const BYTES = 2_020_000; // both model files, for the loading bar
const EYES = 1.65;

export type Tour = Awaited<ReturnType<typeof startTour>>;
type Events = { onProgress: (share: number) => void; onArrive: (stop: number) => void };

const v3 = (p: number[]) => new THREE.Vector3(p[0], p[1], p[2]);
const eyeAt = (i: number) => v3((innerWidth < innerHeight && STOPS[i].narrow) || STOPS[i].eye);
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function sky() {
  const paint = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader:
      'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 d;
      float lot(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec3 n = normalize(d); float h = n.y;
        vec3 c = mix(vec3(.905,.098,.018), vec3(.57,.012,.025), smoothstep(-.02, .07, h));
        c = mix(c, vec3(.17,.001,.014), smoothstep(.05, .22, h)); c = mix(c, vec3(.051,.0003,.013), smoothstep(.18, .5, h)); c = mix(c, vec3(.019,.0,.005), smoothstep(.45, 1., h));
        vec2 g = vec2(atan(n.z, n.x) * 60., h * 90.); vec2 cell = floor(g); float s = lot(cell);
        c += vec3(1.,.85,.8) * smoothstep(.16, 0., length(fract(g) - .5)) * step(.965, s) * smoothstep(.12, .4, h) * (s - .95) * 18.;
        vec3 moon = normalize(vec3(.86, .36, -.36)); float m = dot(n, moon);
        c += vec3(.5,.06,.03) * pow(max(m, 0.), 60.) * .6; c = mix(c, vec3(1.,.93,.9), smoothstep(.9976, .9979, m));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), paint);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  return dome;
}

export async function startTour(canvas: HTMLCanvasElement, signal: AbortSignal, { onProgress, onArrive }: Events) {
  const still = prefersReducedMotion();
  const small = matchMedia('(pointer: coarse), (max-width: 860px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let sharp = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(sharp);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#730320', 0.0031);
  scene.add(sky());
  scene.add(new THREE.HemisphereLight('#ffb09c', '#c71c2c', 1.75));
  const key = new THREE.DirectionalLight('#ffd9cf', 1.75);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 2048);
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.25;
  Object.assign(key.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 10, far: 520 });
  scene.add(key, key.target);

  const lamps: Lamps = { value: null };
  let got = 0;
  const count = (n: number) => onProgress(Math.min(0.92, (got += n) / BYTES));
  const [campus, ground] = await Promise.all([
    loadCampus(lamps, count, signal),
    loadGround(count, signal),
    document.fonts.ready,
  ]);
  scene.add(campus.group);
  const decor = await dressCampus(scene, lamps, ground, small);
  signal.throwIfAborted();

  const camera = new THREE.PerspectiveCamera(58, 1, 0.15, 1400);
  camera.rotation.order = 'YXZ';

  /* ---------- where the camera is ---------- */
  let stop = 0;
  let leg: { path: THREE.CatmullRomCurve3; from: THREE.Vector3; to: THREE.Vector3; look0: THREE.Vector3; long: number; at: number } | null = null; // prettier-ignore
  const base = eyeAt(0);
  const look = v3(STOPS[0].look);
  let turn = 0; // how far the visitor has looked away from the planned view
  let nod = 0;
  let walking = false;
  const me = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, speed: 0, step: 0 };
  const keys = new Set<string>();
  const stick = { x: 0, y: 0 };

  const arrive = () => {
    leg = null;
    base.copy(eyeAt(stop));
    look.copy(v3(STOPS[stop].look));
    onArrive(stop);
  };
  const go = (to: number) => {
    const next = (to + STOPS.length) % STOPS.length;
    const forward = next === stop + 1;
    const back = next === stop - 1;
    const end = eyeAt(next);
    const start = camera.position.clone();
    let via: THREE.Vector3[] = [];
    if (forward && !walking) via = (STOPS[next].via ?? []).map(v3);
    else if (back && !walking) via = (STOPS[stop].via ?? []).map(v3).reverse();
    else {
      // not neighbours: rise over the roofs and come down
      const high = Math.min(90, 30 + start.distanceTo(end) * 0.18);
      via = [0.3, 0.7].map((t) => start.clone().lerp(end, t).setY(high));
    }
    const ahead = new THREE.Vector3();
    camera.getWorldDirection(ahead);
    const look0 = start.clone().addScaledVector(ahead, 40);
    walking = false;
    stop = next;
    turn = nod = 0;
    if (still) return arrive();
    const path = new THREE.CatmullRomCurve3([start, ...via, end], false, 'centripetal');
    const long = Math.min(11, Math.max(3.5, path.getLength() / 24));
    leg = { path, from: start, to: v3(STOPS[next].look), look0, long, at: 0 };
  };
  const walk = () => {
    const s = STOPS[stop];
    me.x = s.feet[0];
    me.z = s.feet[1];
    me.y = ground.height(me.x, me.z) ?? 0;
    const [x, z] = s.face ?? [s.look[0], s.look[2]];
    me.yaw = Math.atan2(me.x - x, me.z - z);
    me.pitch = 0.06;
    me.speed = 0;
    leg = null;
    walking = true;
  };

  /* ---------- input ---------- */
  let grab: { id: number; x: number; y: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => {
      grab = { id: e.pointerId, x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    }, { signal }); // prettier-ignore
  canvas.addEventListener('pointermove', (e) => {
      if (!grab || grab.id !== e.pointerId) return;
      const k = e.pointerType === 'touch' ? 0.0052 : 0.0036;
      const dx = (e.clientX - grab.x) * k;
      const dy = (e.clientY - grab.y) * k;
      grab.x = e.clientX;
      grab.y = e.clientY;
      if (walking) {
        me.yaw += dx;
        me.pitch = Math.max(-1.1, Math.min(1.2, me.pitch + dy));
      } else {
        turn += dx;
        nod = Math.max(-0.7, Math.min(0.9, nod + dy));
      }
    }, { signal }); // prettier-ignore
  const drop = () => (grab = null);
  canvas.addEventListener('pointerup', drop, { signal });
  canvas.addEventListener('pointercancel', drop, { signal });
  addEventListener('keydown', (e) => {
      if (!walking || e.ctrlKey || e.metaKey || e.altKey) return;
      keys.add(e.code);
      if (/^Arrow|^Space/.test(e.code) && !(e.target as Element).closest?.('button, a')) e.preventDefault();
    }, { signal }); // prettier-ignore
  addEventListener('keyup', (e) => keys.delete(e.code), { signal });
  addEventListener('blur', () => keys.clear(), { signal });

  /* ---------- every frame ---------- */
  const dir = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const lit = new THREE.Vector3(1e6, 0, 0);
  const step = (dt: number, now: number) => {
    if (walking) {
      const on = (...c: string[]) => (c.some((k) => keys.has(k)) ? 1 : 0);
      const fw = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - stick.y;
      const st = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + stick.x;
      const push = Math.min(1, Math.hypot(fw, st));
      me.speed += (push * (on('ShiftLeft', 'ShiftRight') || push > 0.95 && small ? 9 : 4.6) - me.speed) * Math.min(1, dt * 8); // prettier-ignore
      if (push > 0.05) {
        const a = me.yaw - Math.atan2(st, fw);
        const d = me.speed * dt;
        const nx = me.x - Math.sin(a) * d;
        const nz = me.z - Math.cos(a) * d;
        // slide along walls
        if (ground.free(nx, nz, me.y)) [me.x, me.z] = [nx, nz];
        else if (ground.free(nx, me.z, me.y)) me.x = nx;
        else if (ground.free(me.x, nz, me.y)) me.z = nz;
        me.step += d;
      }
      me.y += ((ground.height(me.x, me.z) ?? me.y) - me.y) * Math.min(1, dt * 10);
      camera.position.set(me.x, me.y + EYES + (still ? 0 : Math.sin(me.step * 2.1) * 0.035), me.z);
      camera.rotation.set(me.pitch, me.yaw, 0);
      return;
    }
    if (leg) {
      leg.at = Math.min(1, leg.at + dt / leg.long);
      const t = smooth(leg.at);
      leg.path.getPointAt(t, base);
      // look along the way, then settle on what the stop is about
      leg.path.getPointAt(Math.min(1, t + 0.12), aim);
      aim.sub(base).setY(0).normalize().multiplyScalar(40).add(base);
      aim.y = base.y - 1.5 - base.y * 0.42; // the higher it flies, the more it looks down
      look.copy(leg.look0).lerp(aim, smooth(Math.min(1, leg.at / 0.3)));
      look.lerp(leg.to, smooth(Math.max(0, (leg.at - 0.55) / 0.45)));
      if (leg.at >= 1) arrive();
    }
    camera.position.copy(base);
    if (!still && !leg) {
      camera.position.x += Math.sin(now * 0.21) * 0.5;
      camera.position.y += Math.sin(now * 0.29) * 0.22;
      camera.position.z += Math.cos(now * 0.17) * 0.9 - 0.9;
    }
    camera.lookAt(look);
    camera.rotation.y += turn;
    camera.rotation.x = Math.max(-1.3, Math.min(1.3, camera.rotation.x + nod));
  };

  const fit = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 74 : 56;
    // the words sit at the bottom left on a wide screen and along the bottom on a phone
    if (w < h) camera.setViewOffset(w, h, 0, h * 0.13, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    decor.view.value = (h * sharp) / (2 * Math.tan((camera.fov * Math.PI) / 360));
  };
  const resized = new ResizeObserver(fit);
  resized.observe(canvas);
  fit();

  let raf = 0;
  let last = performance.now();
  let slow = 0;
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const gap = t - last;
    last = t;
    const dt = Math.min(0.05, gap / 1000);
    const now = t / 1000;
    step(dt, now);
    camera.updateMatrixWorld();
    campus.cull(camera.position, small ? 0.62 : 1);
    // shadows are drawn again only after moving a while
    camera.getWorldDirection(dir);
    aim.copy(camera.position).addScaledVector(dir.setY(0).normalize(), 55).setY(0);
    if (aim.distanceTo(lit) > 38) {
      lit.copy(aim);
      key.target.position.copy(aim);
      key.position.copy(aim).add(new THREE.Vector3(-150, 190, -95));
      key.target.updateMatrixWorld();
      renderer.shadowMap.needsUpdate = true;
    }
    decor.frame(still ? 8 : now, camera.position);
    renderer.render(scene, camera);
    // a machine that cannot keep up gets a softer picture
    slow = gap > 37 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 45 && sharp > 0.75) {
      sharp = Math.max(0.75, sharp - 0.25);
      renderer.setPixelRatio(sharp);
      fit();
      slow = 0;
    }
  };
  step(0, 0);
  camera.updateMatrixWorld();
  await renderer.compileAsync(scene, camera);
  signal.throwIfAborted();
  raf = requestAnimationFrame(frame);
  onProgress(1);

  signal.addEventListener('abort', () => {
    cancelAnimationFrame(raf);
    resized.disconnect();
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.LineSegments) o.geometry.dispose();
    });
    renderer.dispose();
  });

  return { go, walk, stick, info: () => ({ ...renderer.info.render, sharp, at: camera.position.toArray(), me: { ...me } }) }; // prettier-ignore
}
