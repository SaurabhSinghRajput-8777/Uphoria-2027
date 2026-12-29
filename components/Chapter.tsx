import Image from 'next/image';
import type { Photo } from '@/content/uphoria';

/** One picture of an earlier edition. An artist's picture carries the name and the year. */
export default function Chapter({ photo, sizes, style }: { photo: Photo; sizes: string; style?: React.CSSProperties }) {
  const { file, caption, width, artist, year } = photo;
  const kind = [artist && 'performer', file.startsWith('artists/') && 'star'].filter(Boolean).join(' ');
  return (
    <figure className={kind || undefined} style={style}>
      <Image
        src={`/assets/photos/${file}.webp`}
        width={width}
        height={700}
        quality={88}
        sizes={sizes}
        draggable={false}
        alt={caption}
      />
      {artist && (
        <figcaption aria-hidden="true">
          <b>{artist}</b>
          Uphoria {year}
        </figcaption>
      )}
    </figure>
  );
}
