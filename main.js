(() => {
const C = window.UPHORIA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), DPR = Math.min(2, devicePixelRatio || 1);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const HEART = new Path2D(window.HEART);

/* ---------- content ---------- */
const ARTS = ['Music', 'Dance', 'Theatre', 'Poetry', 'Fashion', 'Fine arts', 'Film', 'Gaming', 'Comedy', 'Star nights', 'Nukkad natak', 'Mehfil'];
const strip = ARTS.map(a => `<span>${a}</span><svg viewBox="-7 -7 14 11"><path d="${window.HEART}"/></svg>`).join('');
$('#ticker').innerHTML = `<div>${strip}</div>`.repeat(3);
$('#nEvents').textContent = C.events.reduce((n, e) => n + e.list.length, 0);
$('#nArts').textContent = C.events.length;
$('#maps').href = C.maps; $('#ig').href = C.instagram; $('#li').href = C.linkedin; $('#noteA').href = C.instagram;
['#maps', '#ig', '#li'].forEach(s => { $(s).target = '_blank'; $(s).rel = 'noopener'; });

/* book covers: one slice of the logo's silk each */
const COVERS = [
  ['#730320', 'radial-gradient(120% 60% at 100% 100%,#c71c2c,#c71c2c00 70%),linear-gradient(160deg,#51011f,#730320)'],
  ['#c71c2c', 'radial-gradient(120% 60% at 0 100%,#f35824,#f3582400 75%),linear-gradient(#a40733,#c71c2c)'],
  ['#40011e', 'radial-gradient(100% 50% at 100% 0,#8f0b21,#8f0b2100 75%),linear-gradient(#40011e,#51011f)'],
  ['#d72d1a', 'radial-gradient(130% 60% at 100% 100%,#f87826,#f8782600 75%),linear-gradient(165deg,#c71c2c,#d72d1a)'],
  ['#8f0b21', 'radial-gradient(110% 60% at 0 0,#40011e,#40011e00 80%),linear-gradient(#730320,#a40733)'],
  ['#51011f', 'radial-gradient(120% 50% at 0 100%,#a40733,#a4073300 75%),linear-gradient(#3d011d,#51011f)'],
  ['#b71619', 'radial-gradient(120% 60% at 100% 0,#f35824,#f3582400 70%),linear-gradient(200deg,#c71c2c,#8f0b21)'],
  ['#730320', 'radial-gradient(120% 60% at 0 100%,#d72d1a,#d72d1a00 70%),linear-gradient(20deg,#8f0b21,#51011f)'],
  ['#a40733', 'radial-gradient(120% 60% at 50% 0,#c71c2c,#c71c2c00 80%),linear-gradient(#a40733,#730320)'],
];
const shelf = $('#shelf'), num = n => n === 1 ? '1 competition' : n + ' competitions';
C.events.forEach((e, i) => {
  const b = el('button', 'vol'); b.style.setProperty('--n', COVERS[i % 9][0]); b.style.setProperty('--g', COVERS[i % 9][1]);
  b.setAttribute('aria-label', `${e.title}, ${num(e.list.length)}. Open the book`);
  const inn = el('div', 'in'); e.list.slice(0, 6).forEach(x => inn.append(el('b', '', x[0]))); inn.append(el('i', '', 'Open'));
  const cv = el('div', 'cv'); cv.innerHTML = window.ART[e.id] || ''; cv.append(el('strong', '', e.title), el('small', '', num(e.list.length)));
  b.append(inn, cv); b.onclick = () => openBook(i); shelf.append(b);
});
const book = $('#book'); let cur = 0;
function openBook(i) {
  cur = i; const e = C.events[i], a = $('#bookArt');
  a.innerHTML = window.ART[e.id]; a.style.setProperty('--n', COVERS[i % 9][0]); a.style.setProperty('--g', COVERS[i % 9][1]);
  $('#bookT').textContent = e.title; $('#bookL').textContent = e.line;
  $('#bookE').replaceChildren(...e.list.map(x => { const li = el('li'); li.append(el('b', '', x[0]), el('span', '', x[1]), el('em', '', x[2])); return li; }));
  if (!book.open) book.showModal(); $('.right', book).scrollTop = 0;
}
$('#bookN').onclick = () => openBook((cur + 1) % C.events.length);
const arrows = () => { $('#prev').disabled = shelf.scrollLeft < 8; $('#next').disabled = shelf.scrollLeft > shelf.scrollWidth - shelf.clientWidth - 8; };
$('#prev').onclick = () => shelf.scrollBy({ left: -shelf.clientWidth * .7, behavior: still ? 'auto' : 'smooth' });
$('#next').onclick = () => shelf.scrollBy({ left: shelf.clientWidth * .7, behavior: still ? 'auto' : 'smooth' });
shelf.addEventListener('scroll', arrows, { passive: true });

C.nights.forEach((n, i) => {
  const t = el('article', 'tk'), pic = el('div', 'pic'), s = el('div', 'stub'); pic.innerHTML = window.NIGHT(i);
  s.append(el('b', '', n.date), el('h3', '', n.day), el('p', '', n.artist || 'Artist to be announced')); t.append(pic, s); $('#tickets').append(t);
});
C.photos.forEach(([f, cap, w]) => {
  const fg = el('figure'), im = el('img'); im.width = w; im.height = 700; im.loading = 'lazy'; im.alt = cap; im.src = `assets/photos/${f}.webp`; fg.append(im, el('figcaption', '', cap)); $('#reel').append(fg);
});

/* hostel */
const PET = 'M0-11C8-5 8 6 0 11-7 6-7-4 0-11Z';
$('#hostel').innerHTML = window.HOSTEL.replace('<g transform="translate(1300', '<g class="tree"><g transform="translate(1300') + '</g><image href="assets/boy.svg" x="595" y="100" width="148" height="189"/><image class="tree" href="assets/girl.svg" x="1018" y="562" width="253" height="168"/>' + [0, 1, 2, 3, 4].map(i => `<path class="pet" style="animation-delay:-${i * 2.2}s" d="${PET}"/>`).join('');
{ const q = matchMedia('(max-width:860px)'), fit = () => { $('#hostel').setAttribute('viewBox', q.matches ? '470 0 560 800' : '0 0 1440 800'); $$('#hostel .tree').forEach(n => q.matches ? n.setAttribute('transform', 'translate(-330 0)') : n.removeAttribute('transform')); }; q.addEventListener('change', fit); fit(); } // on a phone the tree moves closer, so both of them stay in the picture
$('#hostel').addEventListener('click', e => e.target.closest('.win')?.classList.toggle('lit'));

/* the partner flower, from the one the boy is holding */
{ const big = 'M0-84C-66-150-92-250-54-312-32-344 32-344 54-312 92-250 66-150 0-84Z', small = 'M0-120C-26-170-34-226 0-262 34-226 26-170 0-120Z';
  const roles = $('#roles'); let o = '';
  C.partners.forEach((p, i) => { o += `<path d="${small}" transform="rotate(${i * 60 + 30})" fill="none" stroke="#fff" stroke-width="3.5"/>`; });
  C.partners.forEach((p, i) => {
    const a = i * 60, r = a * Math.PI / 180, x = Math.sin(r) * 232, y = -Math.cos(r) * 232, w = p[0].split(' ');
    o += `<g class="ptl" data-i="${i}"><path d="${big}" transform="rotate(${a})"/><text class="name" x="${x}" y="${y + (w.length > 1 ? -5 : 9)}">${w.map((s, k) => `<tspan x="${x}" dy="${k ? 28 : 0}">${s}</tspan>`).join('')}</text></g>`;
    const li = el('li'), b = el('button'); b.dataset.i = i; b.append(el('b', '', p[0]), el('span', '', p[1])); li.append(b); roles.append(li);
  });
  $('#flower').innerHTML = `<svg viewBox="-350 -350 700 700" aria-hidden="true">${o}<circle r="62" fill="#fff"/><path d="${window.HEART}" fill="#c71c2c" transform="translate(0 9) scale(5)"/></svg>`;
  const pick = i => $$('.ptl,#roles button').forEach(n => { const on = +n.dataset.i === i; n.classList.toggle('on', on);
    if (n.matches('.ptl')) { const r = n.dataset.i * Math.PI / 3; n.style.transform = on ? `translate(${Math.sin(r) * 16}px,${-Math.cos(r) * 16}px)` : ''; } });
  $$('.ptl,#roles button').forEach(n => { ['pointerenter', 'focus', 'click'].forEach(ev => n.addEventListener(ev, () => pick(+n.dataset.i))); }); pick(0); }

/* ---------- dialogs and buttons ---------- */
const note = (t, p) => { $('#noteT').textContent = t; $('#noteP').textContent = p; if (book.open) book.close(); $('#note').showModal(); };
$$('[data-register]').forEach(b => b.onclick = () => C.registerUrl ? open(C.registerUrl, '_blank', 'noopener') : note('Registrations open soon', 'We’ll post the link on Instagram first. Follow along so you don’t miss it.'));
const mail = (addr, sub, t) => addr ? location.href = `mailto:${addr}?subject=${encodeURIComponent(sub)}` : note(t, 'The contact for this desk is being finalised. Until then, message us on Instagram.');
$('[data-stay]').onclick = () => mail(C.stayEmail, 'Accommodation for Uphoria 2027', 'Room requests open soon');
$('[data-sponsor]').onclick = () => mail(C.sponsorEmail, 'Partnering with Uphoria 2027', 'Let’s talk');
{ const b = $('#brochureBtn'); if (C.brochureUrl) { b.href = C.brochureUrl; b.download = ''; } else { b.textContent = 'Brochure coming soon'; b.classList.add('off'); b.classList.remove('dark'); b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); } }
$$('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); });
document.addEventListener('pointerover', e => { const b = e.target.closest?.('.btn'); if (b) { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px'); } });

/* ---------- nav ---------- */
const nav = $('#nav'), burger = $('#burger'); let lastY = scrollY;
const menu = on => { root.classList.toggle('menu-open', on); burger.setAttribute('aria-expanded', on); };
burger.onclick = () => menu(!root.classList.contains('menu-open'));
$$('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('solid', y > innerHeight * .7); if (Math.abs(y - lastY) > 6) { nav.classList.toggle('away', y > lastY && y > innerHeight && !root.classList.contains('menu-open')); lastY = y; } }, { passive: true });
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$('#menu a').forEach(a => a.classList.toggle('cur', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50% 0px' });
['top', 'about', 'events', 'stay', 'sponsors', 'brochure', 'end'].forEach(i => spy.observe($('#' + i)));

/* ---------- countdown ---------- */
{ const t0 = +new Date(C.opens), t1 = +new Date(C.closes), box = $('#count');
  const tick = () => { const now = Date.now(); let s = Math.max(0, Math.floor((t0 - now) / 1000));
    if (!s) { $('p', box).textContent = now < t1 ? 'The chapter is open. Come over.' : 'Until the next chapter.'; $('.digits').hidden = true; clearInterval(id); return; }
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for (const k in v) $(`[data-c=${k}]`).textContent = String(v[k]).padStart(2, '0'); };
  const id = setInterval(tick, 1000); tick(); }

/* ---------- photo reel: drifts by itself, drag it on a laptop ---------- */
{ const r = $('#reel'); let drag = null, seen = false, busy = 0, pos = 0;
  r.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { drag = [e.clientX, r.scrollLeft]; r.classList.add('drag'); } busy = Infinity; });
  addEventListener('pointermove', e => { if (drag) r.scrollLeft = drag[1] - (e.clientX - drag[0]); });
  const up = () => { if (busy === Infinity) busy = performance.now() + 2500; drag = null; r.classList.remove('drag'); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); r.addEventListener('wheel', () => busy = performance.now() + 2500, { passive: true }); r.addEventListener('focus', () => busy = performance.now() + 8000);
  let dir = 1; const io = new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen && !was && !still) requestAnimationFrame(go); }); io.observe(r);
  let last = 0; function go(t) { if (!seen) { last = 0; return; } const dt = last ? Math.min(50, t - last) : 0; last = t;
    if (t > busy) { if (Math.abs(pos - r.scrollLeft) > 3) pos = r.scrollLeft; pos += dir * dt * .028; const max = r.scrollWidth - r.clientWidth; if (pos >= max) dir = -1; if (pos <= 0) dir = 1; pos = clamp(pos, 0, max); r.scrollLeft = pos; }
    requestAnimationFrame(go); } }

/* ---------- porthole parallax, booklet, reveals ---------- */
{ const p = $('#port'); addEventListener('pointermove', e => { if (still || e.pointerType !== 'mouse') return; p.style.setProperty('--px', (e.clientX / innerWidth * 2 - 1).toFixed(3)); p.style.setProperty('--py', (e.clientY / innerHeight * 2 - 1).toFixed(3)); }, { passive: true });
  const bk = $('#booklet'); new IntersectionObserver(e => bk.classList.toggle('open', e[0].isIntersecting), { threshold: .55 }).observe(bk);
  bk.addEventListener('click', () => bk.classList.toggle('open'));
  if (!still) { root.classList.add('anim'); const t = $$('.about .copy>*,.count>*,.reel-head,.head,.tk,.stay>.copy>*,.key,.sponsors .copy>*,.flower,.booklet,.last,.again,.biglogo,.cols'); t.forEach(n => { if (!n.matches('.key,.tk,.booklet')) n.classList.add('rv'); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(n => io.observe(n)); } }

/* ---------- silk: the folds from the logo artwork, live, in its exact colours ---------- */
{ const cv = $('#silk'), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (gl) {
    const FS = `precision highp float;uniform vec2 r;uniform float t,s;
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
    const sh = (ty, src) => { const o = gl.createShader(ty); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), ur = U('r'), ut = U('t'), us = U('s'); let w = 0, last = 0, sy = -1;
    const size = () => { const k = Math.min(.75, 900 / innerWidth); if (w === innerWidth && cv.height > 1) { if (innerWidth < 860) return; } w = innerWidth; cv.width = Math.round(cv.clientWidth * k); cv.height = Math.round(cv.clientHeight * k); gl.viewport(0, 0, cv.width, cv.height); draw(performance.now()); };
    const draw = now => { gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, still ? 3 : now / 1000 + 3); gl.uniform1f(us, scrollY / innerHeight * .55); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    size(); addEventListener('resize', size);
    const loop = now => { if (now - last > (scrollY !== sy ? 15 : 40)) { last = now; sy = scrollY; draw(now); } requestAnimationFrame(loop); };
    still ? addEventListener('scroll', () => draw(0), { passive: true }) : requestAnimationFrame(loop);
  } else cv.remove(); }

/* ---------- the thread: one line from the hero to the last word, drawn as you scroll ---------- */
{ const cv = $('#thread'), g = cv.getContext('2d'); let P = [], s = 0, goal = 0, top = 0, vh = 0, W = 0, dirty = true;
  cv.style.position = 'absolute'; cv.style.inset = '0 auto auto 0';
  const box = sel => { const r = $(sel).getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, r: r.right, b: r.bottom + scrollY, cx: r.left + r.width / 2, cy: r.top + scrollY + r.height / 2 }; };
  function route() {
    W = root.clientWidth; const m = W < 861, k = [], add = (...a) => { for (let i = 0; i < a.length; i += 2) k.push([a[i], a[i + 1]]); };
    const ring = (cx, cy, rx, ry, a0, a1, n, dx = 0) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; add(cx + Math.cos(a) * rx + (i / n - .5) * dx, cy + Math.sin(a) * ry); } };
    const hero = box('#top'), port = box('.disc'), cnt = box('#count'), reel = box('#reel'), rh = box('.reel-head'), sh = box('#shelf'), v = box('.vol'), nh = box('.nights-head'), tk = box('#tickets'), st = box('#stay'), ks = box('#keys'), sp = box('#sponsors'), s2 = box('.split2'), br = box('#brochure'), ag = box('.again'), lg = box('.biglogo');
    const R = port.w / 2 + (m ? 16 : 30), PI = Math.PI;
    // down from the hero, once and a bit around the porthole, then out along the bottom
    add(W * .5, hero.b + 2, W * .52, hero.b + 40, m ? W * .8 : W * .49, (hero.b + port.y) / 2 + 10);
    ring(port.cx, port.cy, R, R, -PI * .3, -PI * 3.44, 26);
    if (m) add(W + 30, port.b + 40, W + 60, port.b + 160, W + 60, cnt.y - 120, W * .5, cnt.y - 40, -30, cnt.y + 10, -60, cnt.b, -60, rh.y - 60, W * .6, rh.y - 26, W + 50, rh.cy);
    else { add(W * .52, port.b + 66, W * .68, port.b + 86); ring(W * .82, port.b + 36, 54, 46, PI / 2, -PI * 1.5, 12, 64); add(W * .92, port.b + 96, W * .965, cnt.y + 60, W * .97, cnt.cy, W * .95, cnt.b + 10, W * .8, rh.y - 30, W * .66, rh.y + 6, W * .8, rh.b - 6, W + 50, rh.b - 30); }
    add(W + 70, reel.y + 100, W + 70, sh.y - 60);
    const sy = v.y + v.w * 250 / 300;
    add(W + 60, sy - 90, W + 20, sy, W * .75, sy, W * .5, sy, W * .25, sy, -20, sy, -60, sy + 90, -60, sh.b - 30);
    if (m) add(W * .3, nh.y + 6, W * .8, nh.y + 20, W + 40, nh.y + 80); else { add(W * .2, nh.y + 10, W * .58, nh.y + 34, W * .7, nh.b - 50); ring(W * .8, nh.b - 82, 60, 50, PI / 2, -PI * 1.5, 12, 70); add(W * .92, nh.b - 46, W + 50, nh.b - 70); }
    add(W + 60, tk.b - 60, W * .84, tk.b + 44, W * .5, tk.b + 60, W * .16, tk.b + 50, -60, st.y + 60, -60, ks.y - 40);
    add(-40, ks.b - 70, W * .2, ks.b - 34, W * .6, sp.y - 20, W + 50, sp.y + 60, W + 60, s2.b - 60);
    if (m) add(W * .7, br.y - 60, W * .25, br.y - 50, -40, br.y + 40); else { add(W * .86, br.y - 70); add(W * .66, br.y - 66); ring(W * .52, br.y - 120, 66, 52, PI / 2, PI * 2.5, 12, -80); add(W * .3, br.y - 84, W * .1, br.y - 70, -50, br.y + 60); }
    const f = box('#end'); add(-60, br.b - 60, -20, f.y + 20, W * .2, f.y + 56, W * .5, f.y + 50, W * .76, f.y + 84, W * (m ? .93 : .9), (f.y + ag.y) / 2 + 40, W * (m ? .95 : .87), ag.y + 10, W * (m ? .84 : .72), ag.b + 34);
    const ay = (ag.b + lg.y) / 2 + 12, A = m ? W * .24 : 170, B = A * .72; // ends where it began: an infinity sign
    for (let i = 0; i <= 25; i++) { const a = -PI * .2 - i / 24 * PI * 2, d = 1 + Math.sin(a) ** 2; add(W / 2 + A * Math.cos(a) / d, ay + B * Math.sin(a) * Math.cos(a) / d); }
    // centripetal-ish spline
    P = []; let far = 0, len = 0;
    for (let i = 0; i < k.length - 1; i++) { const a = k[i - 1] || k[i], b = k[i], c = k[i + 1], d = k[i + 2] || c, L = Math.hypot(c[0] - b[0], c[1] - b[1]), n = Math.max(2, Math.ceil(L / 9));
      const la = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ld = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1, m1 = [0, 1].map(j => (c[j] - a[j]) * L / (la + L)), m2 = [0, 1].map(j => (d[j] - b[j]) * L / (L + ld));
      for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t, h = q => (2 * t3 - 3 * t2 + 1) * b[q] + (t3 - 2 * t2 + t) * m1[q] + (3 * t2 - 2 * t3) * c[q] + (t3 - t2) * m2[q]; const x = h(0), y = h(1), z = P[P.length - 1]; if (z) len += Math.hypot(x - z.x, y - z.y); far = Math.max(far, y); P.push({ x, y, l: len, f: far }); } }
    const base = m ? 4 : v.w / 300 * 6, th = m ? 3.5 : 7;
    P.forEach((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)], dx = q.x - o.x, dy = q.y - o.y, L = Math.hypot(dx, dy) || 1; p.nx = -dy / L; p.ny = dx / L; p.w0 = base + th * Math.abs(dy / L) ** 1.6; });
    for (let n = 0; n < 3; n++) { let run = P[0].w0; P.forEach(p => p.w0 = run += (p.w0 - run) * .12); run = P[P.length - 1].w0; for (let i = P.length - 1; i >= 0; i--) P[i].w0 = run += (P[i].w0 - run) * .12; }
    vh = innerHeight; const D = Math.min(1.5, DPR); cv.style.width = W + 'px'; cv.style.height = vh * 2 + 'px'; cv.width = W * D; cv.height = vh * 2 * D; g.setTransform(D, 0, 0, D, 0, 0); dirty = true; s = Math.min(s, len); aim(); if (still) s = goal;
  }
  function aim() { const y = scrollY + innerHeight * .74, end = scrollY + innerHeight > root.scrollHeight - 200; goal = 0; if (end || still) { goal = P.length ? P[P.length - 1].l : 0; return; } for (const p of P) { if (p.f > y) break; goal = p.l; } }
  function draw() {
    const t = Math.max(0, Math.floor(scrollY / (vh / 2)) * vh / 2 - vh / 2); if (t !== top || dirty) { top = t; cv.style.transform = `translateY(${top}px)`; }
    g.clearRect(0, 0, W, vh * 2); g.fillStyle = '#fff'; let run = []; const y0 = top - 40, y1 = top + vh * 2 + 40;
    const flush = () => { if (run.length > 1) { g.beginPath(); run.forEach(([p, w], i) => g[i ? 'lineTo' : 'moveTo'](p.x + p.nx * w, p.y - top + p.ny * w)); for (let i = run.length - 1; i >= 0; i--) { const [p, w] = run[i]; g.lineTo(p.x - p.nx * w, p.y - top - p.ny * w); } g.closePath(); g.fill(); } run = []; };
    let tip = null; for (const p of P) { if (p.l > s) break; tip = p; if (p.y < y0 || p.y > y1) { flush(); continue; } run.push([p, p.w0 / 2 * clamp((s - p.l) / 160, .12, 1) * clamp(p.l / 200, .1, 1)]); if (run.length > 60) { const z = run[run.length - 1]; flush(); run = [z]; } } flush();
    if (tip && s < P[P.length - 1].l - 4 && s > 10) { g.save(); g.translate(tip.x, tip.y - top); g.rotate(Math.atan2(-tip.nx, tip.ny) + Math.PI / 2); g.scale(1.3, 1.3); g.fill(new Path2D(PET)); g.restore(); }
    dirty = false; }
  let ls = -1; const loop = () => { aim(); const d = goal - s; if (Math.abs(d) > .6) { s += clamp(d * .07, -260, 260); dirty = true; } const half = Math.floor(scrollY / (vh / 2)); if (half !== ls) { ls = half; dirty = true; } if (dirty && P.length) draw(); requestAnimationFrame(loop); };
  let rt; const again = () => { clearTimeout(rt); rt = setTimeout(route, 120); };
  addEventListener('load', () => { route(); requestAnimationFrame(loop); }); new ResizeObserver(again).observe($('main')); document.fonts?.ready.then(again); }

/* ---------- hero: "The End." breaks, and the same pieces become the logo ---------- */
{ const sec = $('#top'), cv = $('#shards'), g = cv.getContext('2d'), lines = $$('#lines p'), logo = new Image(); let W, H, S = [], L, t0 = 0, on = true, seed = 9, off, ptr = { x: -999, y: -999 }, phase = -1, calm = false;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const T = 24, eio = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
  const say = i => { if (i !== phase) { phase = i; lines.forEach((p, k) => p.classList.toggle('on', k === i)); } };
  function points(c, want) { const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data; let area = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 130) area++; const st = Math.max(2.4, Math.sqrt(area / want)), out = [];
    for (let y = st / 2; y < c.height; y += st) for (let xx = st / 2; xx < c.width; xx += st) { const X = xx | 0, Y = y | 0; if (d[(Y * c.width + X) * 4 + 3] > 130) out.push([xx + (rnd() - .5) * st * .5, y + (rnd() - .5) * st * .5]); } out.st = st; return out.sort((a, b) => a[0] - b[0]); }
  function build() {
    const r = cv.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0); seed = 9;
    const lw = Math.round(Math.min(W * (W < 700 ? .94 : .8), H * .54 * 2.795, 1320)), lh = Math.round(lw / 2.795), lx = (W - lw) / 2, ly = Math.round(H * (W < 700 ? .36 : .4) - lh / 2); L = { x: lx, y: ly, w: lw, h: lh };
    off = document.createElement('canvas'); off.width = lw * DPR; off.height = lh * DPR; const o = off.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(logo, 0, 0, off.width, off.height);
    try {
      const want = W < 700 ? 1700 : 3200, small = document.createElement('canvas'); small.width = lw; small.height = lh; small.getContext('2d', { willReadFrequently: true }).drawImage(logo, 0, 0, lw, lh);
      const B = points(small, want), tx = document.createElement('canvas'), fs = Math.min(W * .27, H * .42); tx.width = W; tx.height = Math.ceil(fs * 1.5); const q = tx.getContext('2d', { willReadFrequently: true }); q.font = `italic 400 ${fs}px "Instrument Serif", Georgia, serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('The End.', W / 2, tx.height / 2);
      const A = points(tx, want), ay = H * .4 - tx.height / 2, N = Math.max(A.length, B.length), floor = H - 150;
      S = Array.from({ length: N }, (_, i) => { const a = A[Math.floor(i * A.length / N)], b = B[Math.floor(i * B.length / N)], big = A.st * (.62 + rnd() * .55);
        return { ax: a[0], ay: a[1] + ay, bx: b[0] + lx, by: b[1] + ly, fx: a[0] + (rnd() - .5) * W * .16, fy: floor - rnd() * rnd() * 90, s1: big, s2: B.st * .85, r: rnd() * 6.3, rs: (rnd() - .5) * 9, c: rnd() < .3 ? (rnd() < .5 ? 1 : 2) : 0, a: [rnd() * 2, 2 + rnd() * 1.6, 4 + rnd() * 1.6], dl: rnd() * .4, ox: 0, oy: 0 }; });
      cv.dataset.n = N;
    } catch (e) { S = []; }
  }
  const COL = ['#fff', '#fba64c', '#f35824'];
  function hearts(now) { const n = W < 700 ? 7 : 13;
    for (let i = 0; i < n; i++) { const r1 = Math.abs(Math.sin(i * 91.7 + 6) * 43758.5 % 1), r2 = Math.abs(Math.sin(i * 12.9 + 18) * 24634.6 % 1), span = H + 80, y = H + 40 - ((now * (10 + r2 * 14) / 1000 + r1 * span) % span), x = ((i + .5) / n * W + r1 * 60) + Math.sin(now / 1500 + i) * 14, z = 9 + r2 * 13;
      g.save(); g.translate(x, y); g.rotate(Math.sin(now / 1800 + i * 2) * .35); g.scale(z / 12, z / 12); g.globalAlpha = clamp((H + 40 - y) / 120) * clamp(y / 160) * .75; g.lineWidth = 14 / z; g.strokeStyle = g.fillStyle = i % 2 ? '#f87826' : '#c71c2c'; i % 3 ? g.stroke(HEART) : g.fill(HEART); g.restore(); } }
  const petP = new Path2D(PET);
  function petals(now, a) { const fx = L.x + L.w * .092, fy = L.y + L.h * .27; for (let i = 0; i < 5; i++) { const u = (now / 9000 + i / 5) % 1; g.save(); g.globalAlpha = a * Math.min(1, u * 8) * (1 - u); g.translate(fx + u * W * .16 + Math.sin(u * 9 + i) * 22, fy + u * u * (H - fy) * .9 + u * 30); g.rotate(u * 7 + i); const k = L.w / 1500; g.scale(k, k); g.fillStyle = '#fff'; g.fill(petP); g.restore(); } }
  function frame(now) {
    if (!t0) t0 = now; const t = still || calm || !S.length ? 8 : ((now - t0) / 1000) % T; g.clearRect(0, 0, W, H); hearts(still ? 9000 : now);
    say(t > 4 && t < T - 1.6 ? 1 : 0);
    const la = clamp((t - 5.5) / .7) * clamp((T - 1.9 - t) / .35), P = COL.map(() => []), holes = [];
    if (la > 0) { g.globalAlpha = la; g.drawImage(off, L.x, L.y, L.w, L.h); g.globalAlpha = 1; petals(still ? 4000 : now, la); }
    const R = Math.max(54, W * .06);
    for (const p of S) {
      let x, y, rot = p.r, sz = p.s1, col = 0; const back = T - 1.6;
      if (t < 2.1 + p.dl) { const q = Math.max(0, t - 1.3) * 1.5; x = p.ax + Math.sin(now / 40 + p.r * 9) * q; y = p.ay + Math.cos(now / 37 + p.r * 5) * q; }
      else if (t < 3.5 + p.dl) { const u = clamp((t - 2.1 - p.dl) / 1.05), e = u * u; x = p.ax + (p.fx - p.ax) * e; y = p.ay + (p.fy - p.ay) * e; rot += p.rs * u; col = u > .3 ? p.c : 0; }
      else if (t < back + p.dl) { const v = clamp((t - 3.5 - p.dl) / 1.8), e = eio(v); x = p.fx + (p.bx - p.fx) * e; y = p.fy + (p.by - p.fy) * e - Math.sin(Math.PI * v) * 110; rot += p.rs * (1 - e); sz = p.s1 + (p.s2 - p.s1) * e; col = v < .97 ? p.c : 0; }
      else { const w = clamp((t - back - p.dl) / 1.15), e = eio(w); x = p.bx + (p.ax - p.bx) * e; y = p.by + (p.ay - p.by) * e - Math.sin(Math.PI * w) * 60; rot += Math.sin(Math.PI * w) * 2; sz = p.s2 + (p.s1 - p.s2) * e; }
      const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy); if (d < R) { const f = (1 - d / R) * 3.2; p.ox += dx / (d || 1) * f; p.oy += dy / (d || 1) * f; }
      p.ox *= .93; p.oy *= .93; const m = Math.abs(p.ox) + Math.abs(p.oy), loose = m > .9;
      if (la === 1) { if (!loose) continue; holes.push(p); if (m > 5) col = p.c; rot += p.ox * .06; }
      x += p.ox; y += p.oy; const Q = P[col]; if (!Q.length || Q[Q.length - 1].n > 40) { Q.push(new Path2D()); Q[Q.length - 1].n = 0; } const q = Q[Q.length - 1]; q.n++; for (let i = 0; i < 3; i++) q[i ? 'lineTo' : 'moveTo'](x + Math.cos(rot + p.a[i]) * sz, y + Math.sin(rot + p.a[i]) * sz); q.closePath();
    }
    if (holes.length) { g.globalCompositeOperation = 'destination-out'; g.beginPath(); for (const p of holes) { const r = p.s2 * 1.05; g.moveTo(p.bx + r, p.by); g.arc(p.bx, p.by, r, 0, 7); } g.fill(); g.globalCompositeOperation = 'source-over'; }
    P.forEach((Q, i) => { g.fillStyle = COL[i]; Q.forEach(q => g.fill(q)); }); // small batches: one huge path is slow on integrated graphics
  }
  sec.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); ptr = { x: e.clientX - r.left, y: e.clientY - r.top }; if (e.pointerType === 'mouse' && t0) { const now = performance.now(), t = ((now - t0) / 1000) % T; if (t > 12 && t < T - 2.2 && Math.abs(ptr.y - L.y - L.h / 2) < L.h / 2) t0 = now - 8000; } });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(k => sec.addEventListener(k, e => { if (k === 'pointerleave' || e.pointerType !== 'mouse') ptr = { x: -999, y: -999 }; }));
  let raf = 0; const loop = now => { if (!on) { raf = 0; return; } frame(now); raf = requestAnimationFrame(loop); };
  const start = () => { build(); if (still) { frame(1); return; } if (!raf) raf = requestAnimationFrame(loop);
    new IntersectionObserver(e => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(sec);
    let bw = W, bh = H, bt; new ResizeObserver(() => { clearTimeout(bt); bt = setTimeout(() => { const r = cv.getBoundingClientRect(); if (Math.abs(r.width - bw) > 1 || Math.abs(r.height - bh) > 1) { bw = r.width; bh = r.height; build(); if (still) frame(1); } }, 120); }).observe(cv); };
  const ready = new Promise(r => { logo.onload = logo.onerror = r; }); logo.src = 'assets/logo-white.webp';
  Promise.all([ready, document.fonts ? document.fonts.load('italic 100px "Instrument Serif"', 'The End.').catch(() => 0) : 0]).then(start); }
arrows();
})();
