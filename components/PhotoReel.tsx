'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { photos } from '@/content/uphoria';
import { mountReel } from '@/lib/effects/reel';

export default function PhotoReel() {
  const reel = useRef<HTMLDivElement>(null);
  useEffect(() => mountReel(reel.current!), []);
  return (
    <div className="reel" id="reel" ref={reel} tabIndex={0} role="region" aria-label="Photos from earlier editions">
      {photos.map((p) => (
        <figure key={p.file}>
          <Image
            src={`/assets/photos/${p.file}.webp`}
            width={p.width}
            height={700}
            quality={88}
            sizes="(max-width: 860px) 330px, 570px"
            alt={p.caption}
          />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
