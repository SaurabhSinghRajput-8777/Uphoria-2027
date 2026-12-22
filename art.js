/* Custom illustrations, drawn in the language of the logo: solid white shapes, cut-out detail, one ribbon running through. */
(() => {
const F = 'fill="#fff"', N = 'fill="var(--n)"';
const rib = (d, w = 6) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`;
const cut = (d, w = 4) => `<path d="${d}" fill="none" stroke="var(--n)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const petal = (x, y, r, s = 1) => `<path ${F} transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0-11C8-5 8 6 0 11-7 6-7-4 0-11Z"/>`;
const HEART = 'M0 3.2C-1.9.6-6-.6-6-3.4-6-5.4-4.4-6.6-3-6.6-1.6-6.6-.5-5.6 0-4.6.5-5.6 1.6-6.6 3-6.6 4.4-6.6 6-5.4 6-3.4 6-.6 1.9.6 0 3.2Z';
const heart = (x, y, s, f = N, r = 0) => `<path ${f} transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="${HEART}"/>`;
/* every ribbon enters at (0,250) and leaves at (300,250), so the covers join into one line */
const art = {
  music: rib('M-4 250C40 250 40 318 84 306 104 300 108 282 104 266') + rib('M104 266C100 330 176 352 206 312 232 276 250 250 304 250') +
    `<g transform="rotate(32 150 170)"><path ${F} d="M120 150H180L168 268Q150 279 132 268Z"/><circle ${F} cx="150" cy="96" r="43"/><rect ${F} x="112" y="134" width="76" height="17" rx="8"/>${cut('M112 129H188', 4)}${cut('M121 74Q150 90 179 74M112 94Q150 112 188 94M121 115Q150 128 179 115M136 58Q126 94 138 128M164 58Q174 94 162 128', 3)}<rect ${N} x="145" y="172" width="10" height="26" rx="5"/></g>` +
    petal(236, 176, 40) + petal(252, 206, -20, .8) + petal(62, 206, 60, .8),
  dance: rib('M-4 250C20 250 30 268 60 272') + rib('M218 86C262 70 276 108 252 128 226 150 262 250 304 250') + petal(58, 118, 20, .8) + petal(36, 160, -30, .9) +
    `<circle ${F} cx="150" cy="84" r="17"/><circle ${F} cx="167" cy="71" r="9"/>${rib('M139 116C104 118 86 96 104 60', 11)}${rib('M161 116C196 124 218 112 220 84', 11)}
     <path ${F} d="M136 110Q150 102 164 110L159 152H141Z"/><path ${F} d="M141 156H159C176 214 214 246 262 268 232 296 196 300 150 300S68 296 38 268C86 246 124 214 141 156Z"/>
     ${cut('M145 168C138 222 112 258 82 284M150 168V296M155 168C162 222 188 258 218 284', 3)}${cut('M48 276Q150 308 252 276', 3)}<path ${F} d="M128 302h16v16q-10 5-24 2zM156 302h16l8 18q-14 3-24-2z"/>`,
  theatre: rib('M-4 250C30 250 20 180 52 150') + rib('M246 214C290 214 262 250 304 250') + rib('M150 150C170 96 210 80 226 104 236 122 214 132 208 118', 5) +
    `<g transform="translate(38 92) rotate(-12)"><path ${F} d="M0 8Q62-14 124 8 130 96 62 150-6 96 0 8Z"/><path ${N} d="M22 48q14-18 30 0-15 9-30 0zM72 48q14-18 30 0-15 9-30 0zM28 86q34 22 68 0-8 40-34 40T28 86z"/></g>
     <g transform="translate(140 158) rotate(13)"><path fill="#fff" stroke="var(--n)" stroke-width="7" d="M0 8Q58-12 116 8 122 90 58 142-6 90 0 8Z"/><path ${N} d="M20 52q12 14 28 2-10-14-28-2zM68 54q16 12 28-2-18-12-28 2zM30 108q28-32 56 0-28-12-56 0z"/><path ${N} d="M30 68q8 12 0 18-8-6 0-18z"/></g>` +
    petal(250, 150, 30, .9) + petal(48, 290, 70, .8) + petal(84, 310, 20, .7),
  fashion: rib('M-4 250C40 250 60 286 92 290') + rib('M206 296C262 300 244 250 304 250') +
    `<path d="M150 62v-10q0-12 11-12t9 11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M150 62 104 86h92z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
     <path ${F} d="M122 86Q128 108 150 104 172 108 178 86L188 92Q176 128 168 158 178 226 226 292 190 316 150 312 110 316 74 292 122 226 132 158 124 128 112 92Z"/>
     ${cut('M131 158Q150 168 169 158', 5)}${cut('M140 172C136 226 116 266 100 300M150 172V310M160 172C164 226 184 266 200 300', 3)}${heart(150, 134, 1.5)}` +
    petal(228, 150, 20) + petal(244, 188, -30, .8) + petal(66, 176, 40, .8) + petal(52, 214, -10, .7),
  literary: rib('M-4 250C30 250 30 300 62 296 92 292 72 258 92 262 104 264 98 280 112 276') + rib('M250 262C276 262 270 250 304 250') +
    `<path ${F} d="M238 48C168 62 124 124 120 222 184 214 232 142 238 48Z"/>${cut('M226 66C176 110 144 160 122 222M152 158l-22 6M170 134l-30 2M188 110l-32-2M160 170l24 2M180 142l28 0', 3)}<path ${F} d="M120 216l7 6-13 56-6-3z"/>
     <path ${F} d="M184 252h60v16q18 8 18 26v26q0 10-10 10h-76q-10 0-10-10v-26q0-18 18-26z"/>${cut('M178 268H250', 4)}${heart(214, 304, 2.2)}` +
    petal(70, 170, 30) + petal(88, 206, -20, .8) + petal(256, 206, 50, .8),
  art: rib('M-4 250C30 250 36 300 74 304 110 308 126 282 150 290 196 304 236 250 304 250', 9) +
    `<path ${F} d="M146 92C78 90 40 132 46 186 52 240 104 262 138 246 160 236 146 212 166 202 192 190 240 214 248 166 254 118 206 94 146 92Z"/>
     <circle ${N} cx="92" cy="150" r="14"/><circle ${N} cx="138" cy="124" r="13"/><circle ${N} cx="188" cy="132" r="12"/><circle ${N} cx="84" cy="196" r="13"/><circle fill="#fba64c" cx="92" cy="150" r="9"/><circle fill="#f35824" cx="138" cy="124" r="8.5"/><circle fill="#c71c2c" cx="188" cy="132" r="8"/><circle fill="#a40733" cx="84" cy="196" r="8.5"/><ellipse ${N} cx="126" cy="206" rx="13" ry="10"/>
     <g transform="rotate(38 200 170)"><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M193 40Q200 34 207 40L210 186H190Z"/><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M189 186h22v18h-22z"/><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M189 206h22Q216 236 200 262 184 236 189 206Z"/></g>` +
    petal(254, 220, 30, .8),
  media: rib('M-4 250C30 250 20 176 44 160') + rib('M256 160C282 176 266 250 304 250') + rib('M56 146C50 60 116 44 150 70 186 98 244 66 244 146', 5) +
    `<path ${F} d="M58 142h50l12-22h60l12 22h50q16 0 16 16v112q0 16-16 16H58q-16 0-16-16V158q0-16 16-16z"/><circle ${N} cx="150" cy="212" r="52"/><circle cx="150" cy="212" r="41" fill="none" stroke="#fff" stroke-width="5"/>${heart(150, 219, 4.2, F)}<rect ${N} x="60" y="158" width="26" height="12" rx="6"/><circle ${N} cx="232" cy="166" r="8"/>` +
    petal(84, 312, 60, .8) + petal(114, 324, 80, .7) + petal(216, 312, 110, .8),
  gaming: rib('M-4 250C24 250 14 300 50 308 104 320 128 292 150 304 186 324 220 316 238 296 262 268 270 250 304 250') + rib('M150 132C150 92 104 100 108 70 112 46 146 52 140 72', 5) +
    `<path ${F} d="M92 132Q150 122 208 132C250 138 268 206 266 246 264 278 232 280 214 252L196 226H104L86 252C68 280 36 278 34 246 32 206 50 138 92 132Z"/><path ${N} d="M86 158h14v14h14v14h-14v14H86v-14H72v-14h14z"/>${heart(208, 183, 3)}<circle ${N} cx="130" cy="208" r="13"/><circle ${N} cx="170" cy="208" r="13"/><circle ${F} cx="130" cy="208" r="7"/><circle ${F} cx="170" cy="208" r="7"/><rect ${N} x="138" y="154" width="24" height="7" rx="3.5"/>` +
    petal(214, 96, 30) + petal(238, 116, -20, .7) + petal(62, 106, 60, .8),
  comedy: `<path fill="#fff" opacity=".16" d="M112 0H188L268 318H32Z"/><ellipse cx="150" cy="318" rx="118" ry="13" fill="#fff" opacity=".28"/>` + rib('M-4 250C40 250 36 322 88 320 112 319 122 300 118 282') + rib('M118 250C124 306 214 330 236 296 254 268 262 250 304 250', 5) +
    `<path ${F} d="M115 128h7v186h-7z"/><path ${F} d="M92 322q0-12 26-12t27 12z"/><g transform="rotate(-38 118 122)"><path ${F} d="M108 112h22l-4 48h-14z"/><circle ${F} cx="119" cy="96" r="19"/>${cut('M103 108h32M106 90q13 8 26 0', 3)}</g>
     <path ${F} d="M168 208h64q8 0 8 8t-8 8h-64q-8 0-8-8t8-8z"/><path d="M174 224l-10 94M226 224l10 94M169 276h62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path ${F} d="M190 178h22v28h-22z"/><path ${N} d="M194 184h14v5h-14z"/>` +
    petal(222, 128, 30, .8) + petal(196, 104, -30, .7),
};
window.ART = Object.fromEntries(Object.entries(art).map(([k, v]) => [k, `<svg viewBox="0 0 300 340" aria-hidden="true">${v}</svg>`]));
window.HEART = HEART;

/* seeded random so the crowd never changes between visits */
let s = 7; const R = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

/* one panorama, torn into three tickets: the moon fills up as the nights go on */
const W = 1200, crowd = [];
for (let row = 0; row < 3; row++) {
  const y = 300 + row * 30, col = ['#730320', '#51011f', '#25000f'][row]; let d = '';
  for (let x = -20; x < W + 30; x += 25 + R() * 14) {
    const h = y + R() * 14, r = 10 + row * 2.5 + R() * 2;
    d += `M${x - r} ${h}a${r} ${r * 1.15} 0 1 1 ${2 * r} 0a${r} ${r * 1.15} 0 1 1 ${-2 * r} 0M${x - r * 2} ${h + 60}q0-${46} ${r * 2}-46t${r * 2} 46v60h${-4 * r}z`;
    if (R() < .3) { const k = R() < .5 ? -1 : 1, a = 34 + R() * 26, X = x + k * r * 1.5; d += `M${X - 4} ${h + 30}q${k * 9}-${a * .7} ${k * 3}-${a}q4-9 9-1q3 ${a * .5} 3 ${a + 8}z`; }
  }
  crowd.push(`<path fill="${col}" d="${d}"/>`);
}
const beams = i => { const x = i * 400 + 200; return [-150, -60, 60, 150].map((o, k) => `<path fill="#fba64c" opacity="${.13 + (k % 2) * .08}" d="M${x + o * .55 - 5} 196l${o * (i === 1 ? -.9 : .7) - 38}-196h76l${-(o * (i === 1 ? -.9 : .7)) - 28} 196z"/>`).join(''); };
const moon = i => { const x = i * 400 + 200, m = [`M${x + 8} 58a42 42 0 1 0 0 84 34 42 0 0 1 0-84z`, `M${x} 58a42 42 0 1 0 0 84z`, `M${x - 42} 100a42 42 0 1 0 84 0a42 42 0 1 0-84 0z`][i]; return `<path fill="#fff" d="${m}"/>`; };
const stage = i => { const x = i * 400 + 200; return `<path fill="#a40733" d="M${x - 150} 300V214q150-34 300 0v86z"/><path fill="#c71c2c" d="M${x - 126} 300v-72q126-26 252 0v72z"/><path fill="#f35824" d="M${x - 92} 300v-56q92-18 184 0v56z"/><path fill="#25000f" d="M${x - 170} 300h340v14h-340z"/>`
  + [[-46, 0], [0, 1], [48, 0]].map(([o, c]) => `<g fill="#25000f" transform="translate(${x + o} 300)"><circle cy="-${c ? 47 : 40}" r="6.5"/><path d="M-8 0l2-${c ? 38 : 31}q6-5 12 0l2 ${c ? 38 : 31}z"/>${c ? '<path d="M4-34l15-14 3 3-15 18z"/>' : '<path d="M-14-19l28-7 1 5-28 8z"/>'}</g>`).join(''); };
const pano = [0, 1, 2].map(i => beams(i) + moon(i) + stage(i)).join('') + `<path d="M-10 176C120 120 210 210 330 170S560 96 700 168 940 210 1210 120" fill="none" stroke="#fff" stroke-width="4"/>` + crowd.join('');
window.NIGHT = i => `<svg viewBox="${i * 400} 0 400 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${pano}</svg>`;

/* the hostel: the boy from the logo sits on the roof, the girl writes under a tree, petals travel between them */
window.HOSTEL = (() => {
  let o = '';
  const X = 96, Yt = 214, w = 566, h = 520;
  o += `<g class="stars" fill="#fff">` + Array.from({ length: 60 }, () => `<circle cx="${(R() * 1440).toFixed()}" cy="${(R() * 380).toFixed()}" r="${(.7 + R() * 1.4).toFixed(1)}" opacity="${(.25 + R() * .6).toFixed(2)}"/>`).join('') + '</g>';
  o += `<path fill="#5d011e" d="M0 610Q180 520 420 566T900 556 1440 520V800H0Z"/>`;
  o += `<g fill="#4a011f"><path d="M700 640v-96h70v-34h96v70h54v60zM980 640v-64h120v-40h60v104z"/></g>`;
  o += `<path fill="#730320" d="M${X} ${Yt}h${w}v${h}h${-w}z"/><path fill="#8f0b21" d="M${X} ${Yt}h${w}v16h${-w}z"/><path fill="#51011f" d="M${X + w - 74} ${Yt + 16}h74v${h}h-74z"/><path fill="#a40733" d="M${X - 10} ${Yt - 10}h${w + 10}v12h${-w - 10}z"/>`;
  o += `<g fill="#730320"><path d="M150 206v-58h64v58zM178 148v-34h5v34z"/><path d="M250 206v-26h110v26z"/></g>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    if (r === 4 && c === 2) continue;
    const x = X + 34 + c * 78, y = Yt + 50 + r * 92, lit = R() < .5, kind = Math.floor(R() * 5);
    const id = `<path class="glass" d="M${x} ${y + 60}V${y + 20}a22 20 0 0 1 44 0V${y + 60}z"/>`;
    const in_ = [`<path d="M${x + 14} ${y + 60}v-14a8 9 0 0 1 16 0v14zM${x + 16} ${y + 31}a6 6 0 1 0 12 0a6 6 0 1 0-12 0z"/>`, `<path d="M${x} ${y + 24}q14 10 10 36h-10zM${x + 44} ${y + 24}q-14 10-10 36h10z"/>`, `<path d="M${x + 20} ${y}h4v16h-4zM${x + 13} ${y + 26}l5-11h8l5 11z"/>`, `<path d="M${x + 8} ${y + 60}v-10h28v10zM${x + 16} ${y + 50}q-6-16 2-20 2 8 4 8 2-12 8-12-1 14-6 24z"/>`, ''][kind];
    o += `<g class="win${lit ? ' lit' : ''}" style="--w:${(R() * 9).toFixed(1)}s">${id}<g fill="#51011f">${in_}</g><path fill="#51011f" d="M${x + 21} ${y}h2v60h-2z"/><path fill="#a40733" d="M${x - 5} ${y + 60}h54v6h-54z"/></g>`;
  }
  o += `<path fill="#f35824" d="M286 734v-62a24 26 0 0 1 48 0v62z"/><path fill="#fba64c" d="M294 734v-60a16 18 0 0 1 32 0v60z"/>`;
  // ground, tree
  o += `<path fill="#3d011d" d="M0 726Q360 700 720 728T1440 706V800H0Z"/>`;
  o += '<g transform="translate(1300 726) scale(.66) translate(-1300 -726)">';
  o += `<path fill="#25000f" d="M1262 724C1280 640 1262 560 1284 470 1240 430 1230 400 1226 380 1250 416 1276 430 1290 436 1296 390 1290 350 1280 320 1306 350 1314 400 1314 430 1340 420 1360 390 1370 366 1368 410 1340 444 1318 470 1312 570 1322 660 1344 724Z"/>`;
  o += `<g fill="#8f0b21"><circle cx="1230" cy="330" r="76"/><circle cx="1330" cy="280" r="96"/><circle cx="1410" cy="360" r="80"/><circle cx="1250" cy="240" r="62"/></g><g fill="#c71c2c"><circle cx="1212" cy="306" r="52"/><circle cx="1306" cy="246" r="70"/><circle cx="1394" cy="326" r="56"/></g><g fill="#f35824"><circle cx="1284" cy="216" r="32"/><circle cx="1194" cy="284" r="22"/><circle cx="1380" cy="296" r="24"/></g>`;
  return o + '</g>';
})();
})();
