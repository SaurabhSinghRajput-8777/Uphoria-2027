import type { Book } from '@/content/uphoria';

/* Book covers, drawn in the language of the logo: solid white shapes, cut-out detail, one ribbon running through. */
const F = 'fill="#fff"',
  N = 'fill="var(--n)"';
const rib = (d: string, w = 6) =>
  `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`;
const cut = (d: string, w = 4) =>
  `<path d="${d}" fill="none" stroke="var(--n)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const petal = (x: number, y: number, r: number, s = 1) =>
  `<path ${F} transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0-11C8-5 8 6 0 11-7 6-7-4 0-11Z"/>`;
export const HEART =
  'M0 3.2C-1.9.6-6-.6-6-3.4-6-5.4-4.4-6.6-3-6.6-1.6-6.6-.5-5.6 0-4.6.5-5.6 1.6-6.6 3-6.6 4.4-6.6 6-5.4 6-3.4 6-.6 1.9.6 0 3.2Z';
const heart = (x: number, y: number, s: number, f = N, r = 0) =>
  `<path ${f} transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="${HEART}"/>`;
/* every ribbon enters at (0,250) and leaves at (300,250), so the covers join into one line */
/** A single falling petal, used by the thread, the hero and the hostel scene. */
export const PETAL = 'M0-11C8-5 8 6 0 11-7 6-7-4 0-11Z';

const art: Record<Book['id'], string> = {
  music:
    rib('M-4 250C40 250 40 318 84 306 104 300 108 282 104 266') +
    rib('M104 266C100 330 176 352 206 312 232 276 250 250 304 250') +
    `<g transform="rotate(32 150 170)"><path ${F} d="M120 150H180L168 268Q150 279 132 268Z"/><circle ${F} cx="150" cy="96" r="43"/><rect ${F} x="112" y="134" width="76" height="17" rx="8"/>${cut('M112 129H188', 4)}${cut('M121 74Q150 90 179 74M112 94Q150 112 188 94M121 115Q150 128 179 115M136 58Q126 94 138 128M164 58Q174 94 162 128', 3)}<rect ${N} x="145" y="172" width="10" height="26" rx="5"/></g>` +
    petal(236, 176, 40) +
    petal(252, 206, -20, 0.8) +
    petal(62, 206, 60, 0.8),
  dance:
    rib('M-4 250C20 250 30 268 60 272') +
    rib('M218 86C262 70 276 108 252 128 226 150 262 250 304 250') +
    petal(58, 118, 20, 0.8) +
    petal(36, 160, -30, 0.9) +
    `<circle ${F} cx="150" cy="84" r="17"/><circle ${F} cx="167" cy="71" r="9"/>${rib('M139 116C104 118 86 96 104 60', 11)}${rib('M161 116C196 124 218 112 220 84', 11)}
     <path ${F} d="M136 110Q150 102 164 110L159 152H141Z"/><path ${F} d="M141 156H159C176 214 214 246 262 268 232 296 196 300 150 300S68 296 38 268C86 246 124 214 141 156Z"/>
     ${cut('M145 168C138 222 112 258 82 284M150 168V296M155 168C162 222 188 258 218 284', 3)}${cut('M48 276Q150 308 252 276', 3)}<path ${F} d="M128 302h16v16q-10 5-24 2zM156 302h16l8 18q-14 3-24-2z"/>`,
  theatre:
    rib('M-4 250C30 250 20 180 52 150') +
    rib('M246 214C290 214 262 250 304 250') +
    rib('M150 150C170 96 210 80 226 104 236 122 214 132 208 118', 5) +
    `<g transform="translate(38 92) rotate(-12)"><path ${F} d="M0 8Q62-14 124 8 130 96 62 150-6 96 0 8Z"/><path ${N} d="M22 48q14-18 30 0-15 9-30 0zM72 48q14-18 30 0-15 9-30 0zM28 86q34 22 68 0-8 40-34 40T28 86z"/></g>
     <g transform="translate(140 158) rotate(13)"><path fill="#fff" stroke="var(--n)" stroke-width="7" d="M0 8Q58-12 116 8 122 90 58 142-6 90 0 8Z"/><path ${N} d="M20 52q12 14 28 2-10-14-28-2zM68 54q16 12 28-2-18-12-28 2zM30 108q28-32 56 0-28-12-56 0z"/><path ${N} d="M30 68q8 12 0 18-8-6 0-18z"/></g>` +
    petal(250, 150, 30, 0.9) +
    petal(48, 290, 70, 0.8) +
    petal(84, 310, 20, 0.7),
  fashion:
    rib('M-4 250C40 250 60 286 92 290') +
    rib('M206 296C262 300 244 250 304 250') +
    `<path d="M150 62v-10q0-12 11-12t9 11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M150 62 104 86h92z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
     <path ${F} d="M122 86Q128 108 150 104 172 108 178 86L188 92Q176 128 168 158 178 226 226 292 190 316 150 312 110 316 74 292 122 226 132 158 124 128 112 92Z"/>
     ${cut('M131 158Q150 168 169 158', 5)}${cut('M140 172C136 226 116 266 100 300M150 172V310M160 172C164 226 184 266 200 300', 3)}${heart(150, 134, 1.5)}` +
    petal(228, 150, 20) +
    petal(244, 188, -30, 0.8) +
    petal(66, 176, 40, 0.8) +
    petal(52, 214, -10, 0.7),
  literary:
    rib('M-4 250C30 250 30 300 62 296 92 292 72 258 92 262 104 264 98 280 112 276') +
    rib('M250 262C276 262 270 250 304 250') +
    `<path ${F} d="M238 48C168 62 124 124 120 222 184 214 232 142 238 48Z"/>${cut('M226 66C176 110 144 160 122 222M152 158l-22 6M170 134l-30 2M188 110l-32-2M160 170l24 2M180 142l28 0', 3)}<path ${F} d="M120 216l7 6-13 56-6-3z"/>
     <path ${F} d="M184 252h60v16q18 8 18 26v26q0 10-10 10h-76q-10 0-10-10v-26q0-18 18-26z"/>${cut('M178 268H250', 4)}${heart(214, 304, 2.2)}` +
    petal(70, 170, 30) +
    petal(88, 206, -20, 0.8) +
    petal(256, 206, 50, 0.8),
  art:
    rib('M-4 250C30 250 36 300 74 304 110 308 126 282 150 290 196 304 236 250 304 250', 9) +
    `<path ${F} d="M146 92C78 90 40 132 46 186 52 240 104 262 138 246 160 236 146 212 166 202 192 190 240 214 248 166 254 118 206 94 146 92Z"/>
     <circle ${N} cx="92" cy="150" r="14"/><circle ${N} cx="138" cy="124" r="13"/><circle ${N} cx="188" cy="132" r="12"/><circle ${N} cx="84" cy="196" r="13"/><circle fill="#fba64c" cx="92" cy="150" r="9"/><circle fill="#f35824" cx="138" cy="124" r="8.5"/><circle fill="#c71c2c" cx="188" cy="132" r="8"/><circle fill="#a40733" cx="84" cy="196" r="8.5"/><ellipse ${N} cx="126" cy="206" rx="13" ry="10"/>
     <g transform="rotate(38 200 170)"><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M193 40Q200 34 207 40L210 186H190Z"/><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M189 186h22v18h-22z"/><path fill="#fff" stroke="var(--n)" stroke-width="6" d="M189 206h22Q216 236 200 262 184 236 189 206Z"/></g>` +
    petal(254, 220, 30, 0.8),
  media:
    rib('M-4 250C30 250 20 176 44 160') +
    rib('M256 160C282 176 266 250 304 250') +
    rib('M56 146C50 60 116 44 150 70 186 98 244 66 244 146', 5) +
    `<path ${F} d="M58 142h50l12-22h60l12 22h50q16 0 16 16v112q0 16-16 16H58q-16 0-16-16V158q0-16 16-16z"/><circle ${N} cx="150" cy="212" r="52"/><circle cx="150" cy="212" r="41" fill="none" stroke="#fff" stroke-width="5"/>${heart(150, 219, 4.2, F)}<rect ${N} x="60" y="158" width="26" height="12" rx="6"/><circle ${N} cx="232" cy="166" r="8"/>` +
    petal(84, 312, 60, 0.8) +
    petal(114, 324, 80, 0.7) +
    petal(216, 312, 110, 0.8),
  gaming:
    rib('M-4 250C24 250 14 300 50 308 104 320 128 292 150 304 186 324 220 316 238 296 262 268 270 250 304 250') +
    rib('M150 132C150 92 104 100 108 70 112 46 146 52 140 72', 5) +
    `<path ${F} d="M92 132Q150 122 208 132C250 138 268 206 266 246 264 278 232 280 214 252L196 226H104L86 252C68 280 36 278 34 246 32 206 50 138 92 132Z"/><path ${N} d="M86 158h14v14h14v14h-14v14H86v-14H72v-14h14z"/>${heart(208, 183, 3)}<circle ${N} cx="130" cy="208" r="13"/><circle ${N} cx="170" cy="208" r="13"/><circle ${F} cx="130" cy="208" r="7"/><circle ${F} cx="170" cy="208" r="7"/><rect ${N} x="138" y="154" width="24" height="7" rx="3.5"/>` +
    petal(214, 96, 30) +
    petal(238, 116, -20, 0.7) +
    petal(62, 106, 60, 0.8),
  comedy:
    `<path fill="#fff" opacity=".16" d="M112 0H188L268 318H32Z"/><ellipse cx="150" cy="318" rx="118" ry="13" fill="#fff" opacity=".28"/>` +
    rib('M-4 250C40 250 36 322 88 320 112 319 122 300 118 282') +
    rib('M118 250C124 306 214 330 236 296 254 268 262 250 304 250', 5) +
    `<path ${F} d="M115 128h7v186h-7z"/><path ${F} d="M92 322q0-12 26-12t27 12z"/><g transform="rotate(-38 118 122)"><path ${F} d="M108 112h22l-4 48h-14z"/><circle ${F} cx="119" cy="96" r="19"/>${cut('M103 108h32M106 90q13 8 26 0', 3)}</g>
     <path ${F} d="M168 208h64q8 0 8 8t-8 8h-64q-8 0-8-8t8-8z"/><path d="M174 224l-10 94M226 224l10 94M169 276h62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path ${F} d="M190 178h22v28h-22z"/><path ${N} d="M194 184h14v5h-14z"/>` +
    petal(222, 128, 30, 0.8) +
    petal(196, 104, -30, 0.7),
};
export const coverSvg = (id: Book['id']) => `<svg viewBox="0 0 300 340" aria-hidden="true">${art[id]}</svg>`;

/* one slice of the logo's silk for each cover: [solid colour, gradient] */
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
export const coverStyle = (i: number) =>
  ({ '--n': COVERS[i % COVERS.length][0], '--g': COVERS[i % COVERS.length][1] }) as React.CSSProperties;
