import { PETAL } from './covers';

/* The hostel scene. Only server components import this file, so the seeded drawing never reaches the browser bundle. */

/* seeded random so the windows and stars never change between visits */
let s = 2790506169;
const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/* the hostel: the boy from the logo sits on the roof, the girl writes under a tree, petals travel between them */
export const HOSTEL = (() => {
  let o = '';
  const X = 96,
    Yt = 214,
    w = 566,
    h = 520;
  // the sun goes down behind the hills while the page scrolls
  o += `<g class="sun"><circle cx="790" cy="548" r="142" fill="#f35824" opacity=".28"/><circle cx="790" cy="548" r="98" fill="#fba64c"/></g>`;
  o +=
    `<g class="stars" fill="#fff">` +
    Array.from(
      { length: 60 },
      () =>
        `<circle cx="${(R() * 1440).toFixed()}" cy="${(R() * 380).toFixed()}" r="${(0.7 + R() * 1.4).toFixed(1)}" opacity="${(0.25 + R() * 0.6).toFixed(2)}"/>`,
    ).join('') +
    '</g>';
  // the land runs on to both sides, for wide windows
  o += `<path fill="#5d011e" d="M1 610Q-160 690-400 640V800H1ZM1439 520Q1640 533 1840 570V800H1439Z"/>`;
  o += `<path fill="#5d011e" d="M0 610Q180 520 420 566T900 556 1440 520V800H0Z"/>`;
  o += `<g fill="#4a011f"><path d="M700 640v-96h70v-34h96v70h54v60zM980 640v-64h120v-40h60v104z"/></g>`;
  o += `<path fill="#730320" d="M${X} ${Yt}h${w}v${h}h${-w}z"/><path fill="#8f0b21" d="M${X} ${Yt}h${w}v16h${-w}z"/><path fill="#51011f" d="M${X + w - 74} ${Yt + 16}h74v${h}h-74z"/><path fill="#a40733" d="M${X - 10} ${Yt - 10}h${w + 10}v12h${-w - 10}z"/>`;
  o += `<g fill="#730320"><path d="M150 206v-58h64v58zM178 148v-34h5v34z"/><path d="M250 206v-26h110v26z"/></g>`;
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 6; c++) {
      if (r === 4 && c === 2) continue;
      const x = X + 34 + c * 78,
        y = Yt + 50 + r * 92,
        lit = R() < 0.5,
        kind = Math.floor(R() * 5);
      const id = `<path class="glass" d="M${x} ${y + 60}V${y + 20}a22 20 0 0 1 44 0V${y + 60}z"/>`;
      const in_ = [
        `<path d="M${x + 14} ${y + 60}v-14a8 9 0 0 1 16 0v14zM${x + 16} ${y + 31}a6 6 0 1 0 12 0a6 6 0 1 0-12 0z"/>`,
        `<path d="M${x} ${y + 24}q14 10 10 36h-10zM${x + 44} ${y + 24}q-14 10-10 36h10z"/>`,
        `<path d="M${x + 20} ${y}h4v16h-4zM${x + 13} ${y + 26}l5-11h8l5 11z"/>`,
        `<path d="M${x + 8} ${y + 60}v-10h28v10zM${x + 16} ${y + 50}q-6-16 2-20 2 8 4 8 2-12 8-12-1 14-6 24z"/>`,
        '',
      ][kind];
      o += `<g class="win${lit ? ' lit' : ''}" style="--w:${(R() * 9).toFixed(1)}s">${id}<g fill="#51011f">${in_}</g><path fill="#51011f" d="M${x + 21} ${y}h2v60h-2z"/><path fill="#a40733" d="M${x - 5} ${y + 60}h54v6h-54z"/></g>`;
    }
  o += `<path fill="#f35824" d="M286 734v-62a24 26 0 0 1 48 0v62z"/><path fill="#fba64c" d="M294 734v-60a16 18 0 0 1 32 0v60z"/>`;
  // ground, tree
  o += `<path fill="#3d011d" d="M1 726Q-200 742-400 730V800H1ZM1439 706Q1640 678 1840 690V800H1439Z"/>`;
  o += `<path fill="#3d011d" d="M0 726Q360 700 720 728T1440 706V800H0Z"/>`;
  o += '<g class="tree"><g transform="translate(1300 726) scale(.66) translate(-1300 -726)">';
  o += `<path fill="#25000f" d="M1262 724C1280 640 1262 560 1284 470 1240 430 1230 400 1226 380 1250 416 1276 430 1290 436 1296 390 1290 350 1280 320 1306 350 1314 400 1314 430 1340 420 1360 390 1370 366 1368 410 1340 444 1318 470 1312 570 1322 660 1344 724Z"/>`;
  o += `<g fill="#8f0b21"><circle cx="1230" cy="330" r="76"/><circle cx="1330" cy="280" r="96"/><circle cx="1410" cy="360" r="80"/><circle cx="1250" cy="240" r="62"/></g><g fill="#c71c2c"><circle cx="1212" cy="306" r="52"/><circle cx="1306" cy="246" r="70"/><circle cx="1394" cy="326" r="56"/></g><g fill="#f35824"><circle cx="1284" cy="216" r="32"/><circle cx="1194" cy="284" r="22"/><circle cx="1380" cy="296" r="24"/></g>`;
  o += '</g></g>';
  o +=
    '<image href="/assets/boy.svg" x="595" y="100" width="148" height="189"/><image class="tree" href="/assets/girl.svg" x="1018" y="562" width="253" height="168"/>';
  return (
    o + [0, 1, 2, 3, 4].map((i) => `<path class="pet" style="animation-delay:-${i * 2.2}s" d="${PETAL}"/>`).join('')
  );
})();
