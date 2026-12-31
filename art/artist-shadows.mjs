// Draws the five shadows of the artist reveal: node art/artist-shadows.mjs (from the project folder)
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
const people = JSON.parse(readFileSync(new URL('artist-shadows.json', import.meta.url), 'utf8')); // made-up people, 300 by 400, as SVG shapes
const blur = (id, size) =>
  `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${size}"/></filter>`;
people.forEach((shape, i) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 300 400"><defs>${blur('edge', 4)}${blur('glow', 16)}</defs>
<g transform="translate(-18 14) scale(1.12)"><g fill="#fba64c" opacity=".5" filter="url(#glow)">${shape}</g><g fill="#26000f" filter="url(#edge)">${shape}</g></g></svg>`;
  sharp(Buffer.from(svg))
    .webp({ quality: 86 })
    .toFile(`public/assets/artists/shadow-${i + 1}.webp`);
});
