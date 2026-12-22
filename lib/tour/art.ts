import * as THREE from 'three';
import { books } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';

const texture = (canvas: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const sheet = (w: number, h: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')!] as const;
};
const image = (src: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const im = new Image();
    im.onload = () => done(im);
    im.onerror = () => fail(new Error(`could not draw ${src.slice(0, 60)}`));
    im.src = src;
  });
const font = (name: '--font-serif' | '--font-sans') =>
  getComputedStyle(document.documentElement).getPropertyValue(name) || 'serif';

/** The nine book covers from the events section, as tall cloth banners. */
export const coverBanners = () =>
  Promise.all(
    books.map(async (book, i) => {
      const [canvas, c] = sheet(512, 1024);
      const solid = (coverStyle(i) as Record<string, string>)['--n'];
      const g = c.createLinearGradient(0, 0, 300, 1024);
      g.addColorStop(0, solid);
      g.addColorStop(0.55, solid);
      g.addColorStop(1, ['#c71c2c', '#f35824', '#a40733', '#f87826'][i % 4]);
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 1024);
      const svg = coverSvg(book.id)
        .replaceAll('var(--n)', solid)
        .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="680" ');
      c.drawImage(await image(`data:image/svg+xml,${encodeURIComponent(svg)}`), -44, 130, 600, 680);
      c.fillStyle = '#fff';
      c.textAlign = 'center';
      c.font = `92px ${font('--font-serif')}`;
      c.fillText(book.title, 256, 926, 450);
      return texture(canvas);
    }),
  );

export async function logo() {
  const im = await image('/assets/logo-white.webp');
  const [canvas, c] = sheet(1800, 644);
  c.drawImage(im, 0, 0);
  return texture(canvas);
}

export async function couple() {
  const im = await image('/assets/couple.svg');
  const [canvas, c] = sheet(1024, 1024);
  c.drawImage(im, 0, 0, 1024, 1024);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#40011e';
  c.fillRect(0, 0, 1024, 1024);
  return texture(canvas);
}

export function words(text: string, w: number, h: number, ink: string, paper: string, italic = false) {
  const [canvas, c] = sheet(w, h);
  c.fillStyle = paper;
  c.fillRect(0, 0, w, h);
  c.fillStyle = ink;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = `${italic ? 'italic ' : ''}${Math.round(h * 0.62)}px ${font('--font-serif')}`;
  c.fillText(text, w / 2, h * 0.52, w * 0.92);
  return texture(canvas);
}

/** An open page: ruled lines and one heart, like a story half written. */
export function page(flip: boolean) {
  const [canvas, c] = sheet(512, 700);
  c.fillStyle = '#fff';
  c.fillRect(0, 0, 512, 700);
  const shade = c.createLinearGradient(flip ? 0 : 512, 0, flip ? 130 : 382, 0);
  shade.addColorStop(0, '#a4073366');
  shade.addColorStop(1, '#a4073300');
  c.fillStyle = shade;
  c.fillRect(0, 0, 512, 700);
  c.fillStyle = '#730320';
  c.font = `italic 92px ${font('--font-serif')}`;
  c.fillText(flip ? 'never end' : 'Some stories', 56, 136, 410);
  c.strokeStyle = '#a4073355';
  c.lineWidth = 5;
  for (let y = 200; y < 630; y += 44) {
    c.beginPath();
    c.moveTo(64, y);
    c.lineTo(y > 580 ? 260 : 448 - ((y * 7) % 60), y);
    c.stroke();
  }
  return texture(canvas);
}
