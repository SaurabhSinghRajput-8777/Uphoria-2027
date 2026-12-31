import Image from 'next/image';
import type { Card } from '@/lib/lineup';
import { TurnLink } from '../Turn';

/** One competition: its poster, which has the name on it, over the facts. */
export default function EventCard({ card, hidden }: { card: Card; hidden?: boolean }) {
  const { slug, name, about, date, team, fee, pool } = card;
  const href = `/events/${slug}`;
  return (
    <li className="act" hidden={hidden}>
      <h3 className="act-art">
        <TurnLink href={href} prefetch={false}>
          <Image
            src={`/assets/cards/${slug}.webp`}
            width={720}
            height={900}
            sizes="(max-width: 560px) 46vw, (max-width: 1100px) 31vw, 340px"
            alt={name}
          />
        </TurnLink>
      </h3>
      <div className="act-pocket">
        <p>{about}</p>
        <ul>
          <li>{date}</li>
          <li>{team}</li>
          <li>{fee}</li>
        </ul>
        <p className="act-prize">
          <span>Total prize pool</span> <b>{pool}</b>
        </p>
        {/* the same link as the poster, so the keyboard stops only once; Unstop opens from the event's own page */}
        <TurnLink className="act-go" href={href} prefetch={false} tabIndex={-1} aria-hidden="true">
          Explore &amp; Register
        </TurnLink>
      </div>
    </li>
  );
}
