'use client';

import Image from 'next/image';
import { artists, site, type Artist } from '@/content/uphoria';

const SIZES = '(max-width: 640px) 50vw, (max-width: 1440px) 20vw, 280px';

/** The artist reveal: a card for each artist, a shadow until there is a photo. The light follows the pointer. */
export default function Artists({ list = artists }: { list?: Artist[] }) {
  const lean = (e: React.PointerEvent<HTMLLIElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', ((e.clientX - box.left) / box.width - 0.5).toFixed(2));
  };
  return (
    <section className="wrap artists" id="artists">
      <h2 className="rv">Multiple artists, one main stage</h2>
      <p className="rv">
        Names coming soon.{' '}
        <a href={site.instagram} target="_blank" rel="noopener">
          Follow the reveal
        </a>
      </p>
      <ol>
        {list.map(({ name, photo, focus = '50% 20%' }, i) => (
          <li
            key={i}
            className={`performer rv${photo ? ' star' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
            onPointerMove={lean}
            onPointerLeave={(e) => e.currentTarget.style.removeProperty('--x')}
          >
            {photo ? (
              <Image src={`/assets/artists/${photo}`} fill sizes={SIZES} style={{ objectPosition: focus }} alt="" />
            ) : (
              <>
                <i />
                <Image src={`/assets/artists/shadow-${(i % 5) + 1}.webp`} fill sizes={SIZES} alt="" />
              </>
            )}
            {name ? <b>{name}</b> : <span className="sr">Artist to be announced</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
