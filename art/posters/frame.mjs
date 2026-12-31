/* The border of an event card, in three pieces that grow with the card's width (300 units): the frame round the poster,
   the edge where the panel with the facts begins, and its foot. Between edge and foot the panel is a plain stripe (pages.css).
   node art/posters/frame.mjs public/assets */
import { writeFileSync } from 'node:fs';

const svg = (h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${h}" viewBox="0 0 300 ${h}">${body}</svg>\n`;
const NIGHT = '#25000f';
const both = (part) => `${part}<g transform="matrix(-1 0 0 1 300 0)">${part}</g>`;
const petal = (y, s) =>
  `<path transform="translate(7 ${y}) rotate(18) scale(${s})" d="M0-11C8-5 8 6 0 11-7 6-7-4 0-11Z"/>`;

const frame = svg(
  358,
  `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdc27c"/><stop offset=".3" stop-color="#fba64c"/><stop offset=".62" stop-color="#f35824"/><stop offset="1" stop-color="#a40733"/></linearGradient></defs>` +
    `<path fill="url(#g)" d="M9 0H38Q41 0 43 2L48 7Q50 9 53 9H247Q250 9 252 7L257 2Q259 0 262 0H291Q300 0 300 9V358H0V9Q0 0 9 0Z"/>` +
    `<g fill="${NIGHT}">` +
    `<path fill="none" stroke="${NIGHT}" stroke-width="1.1" d="M7 62V12Q7 6 13 6H34Q37 6 39 8L43 12Q45 13.6 48 13.6H252Q255 13.6 257 12L261 8Q263 6 266 6H287Q293 6 293 12V62"/>` +
    both(
      `<circle cx="7" cy="64" r="2.4"/>${petal(80, 0.62)}${petal(96, 0.5)}${petal(109, 0.4)}${petal(119.5, 0.3)}${petal(127.5, 0.22)}`,
    ) +
    `</g>`,
);
// the panel is widest at its corners and steps in along the sides
const left = 'V34Q0 38 3 41L5.5 43.5Q8 46 8 50V60';
const right = 'V50Q292 46 294.5 43.5L297 41Q300 38 300 34';
const top = 'M0 3Q0-1 4 1.6L30 21.6Q34 24 39 24H261Q266 24 270 21.6L296 1.6Q300-1 300 3';
const edge = svg(
  60,
  `<path fill="${NIGHT}" d="${top}V34Q300 38 297 41L294.5 43.5Q292 46 292 50V60H8V50Q8 46 5.5 43.5L3 41Q0 38 0 34Z"/>` +
    `<path fill="none" stroke="#c71c2c" stroke-width="1.6" d="M.7 4${left.replace('Q0 38', 'Q.7 38').replace('V34', 'V34')}M292 60${right}V4"/>` +
    `<path fill="none" stroke="#f87826" stroke-width="1.6" stroke-linecap="round" d="M1.4 2 30 22Q34 24.8 39 24.8H261Q266 24.8 270 22L298.6 2"/>`,
);
const base =
  'M8 0V6Q8 10 5.5 12.5L3 15Q.7 17.5 .7 21V26Q.7 36 11 36H50Q53 36 55 34L57 32.4Q59 31 62 31H108Q112 31 115 34L118 36.6Q121 39.2 125 39.2H175Q179 39.2 182 36.6L185 34Q188 31 192 31H238Q241 31 243 32.4L245 34Q247 36 250 36H289Q299.3 36 299.3 26V21Q299.3 17.5 297 15L294.5 12.5Q292 10 292 6V0';
const foot = svg(
  40,
  `<path fill="${NIGHT}" d="${base}Z"/><path fill="none" stroke="#c71c2c" stroke-width="1.6" d="${base}"/>` +
    `<path fill="none" stroke="#f87826" stroke-width="1.8" stroke-linecap="round" d="M112 31.8Q113.6 32.8 115 34L118 36.6Q121 39.1 125 39.1H175Q179 39.1 182 36.6L185 34Q186.400 32.8 188 31.8"/>`,
);
for (const [name, body] of Object.entries({ frame, edge, foot }))
  writeFileSync(`${process.argv[2]}/card-${name}.svg`, body);
