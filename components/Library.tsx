'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { days, site } from '@/content/uphoria';
import { HEART, PETAL } from '@/lib/art/covers';
import { useDialogs } from './Dialogs';

/** One book on the footer shelf: w and h in shelf units, bg and ink from the palette. */
type Spine = { label: string; href: string; w: number; h: number; bg: string; ink: string; mark: ReactNode };

const flower = [0, 60, 120, 180, 240, 300].map((r) => (
  <path key={r} d={PETAL} transform={`rotate(${r}) translate(0 -12) scale(.72)`} />
));

/* small drawings at the head of each spine, on a -24..24 square */
const MARKS = {
  heart: <path d={HEART} transform="scale(3) translate(0 1.6)" />,
  mask: (
    <path
      fillRule="evenodd"
      d="M-18-14Q0-20 18-14 20 10 0 20-20 10-18-14ZM-12-4q5-6 10 0-5 3-10 0ZM2-4q5-6 10 0-5 3-10 0ZM-9 5q9 5 18 0-2 10-9 10T-9 5Z"
    />
  ),
  moon: <path d="M6-20A20 20 0 1 0 19 9 16 16 0 0 1 6-20Z" />,
  flower: (
    <>
      {flower}
      <circle r="4.6" />
    </>
  ),
  page: <path fillRule="evenodd" d="M-14-19H6L15-10V19H-14ZM-8-7H4v3H-8ZM-8 1H9v3H-8ZM-8 9H9v3H-8Z" />,
  gate: <path d="M-20-16Q0-24 20-16V-7H-20ZM-17-4h7V19h-7ZM10-4h7V19h-7ZM-5 5Q0-2 5 5V19H-5Z" />,
  pin: <path fillRule="evenodd" d="M0 21C-10 8-15 2-15-6a15 15 0 0 1 30 0C15 2 10 8 0 21ZM0-12a6 6 0 1 0 .01 0Z" />,
  camera: (
    <path
      fillRule="evenodd"
      d="M-9-19H9A10 10 0 0 1 19-9V9A10 10 0 0 1 9 19H-9A10 10 0 0 1-19 9V-9A10 10 0 0 1-9-19ZM0-10A10 10 0 1 0 .01-10ZM0-5.5A5.5 5.5 0 1 1-.01-5.5ZM11-14a3 3 0 1 0 .01 0Z"
    />
  ),
  linked: (
    <path d="M-17-7h8V18h-8ZM-13-19a4.6 4.6 0 1 0 .01 0ZM-4-7H4v3.5C6-6.500 9-8 12-8c6 0 8 4 8 10V18H12V4c0-3-1-5-3.5-5S4 1 4 4V18H-4Z" />
  ),
};

const EXPLORE: Spine[] = [
  { label: 'About', href: '#about', w: 6.6, h: 24.5, bg: 'var(--ember)', ink: 'var(--night)', mark: MARKS.heart },
  { label: 'Events', href: '#events', w: 8.6, h: 29.5, bg: '#fff', ink: 'var(--rose)', mark: MARKS.mask },
  { label: 'Accommodation', href: '#stay', w: 6, h: 32, bg: 'var(--plum)', ink: 'var(--light)', mark: MARKS.moon },
  { label: 'Sponsors', href: '#sponsors', w: 7.6, h: 26.5, bg: 'var(--red)', ink: '#fff', mark: MARKS.flower },
  { label: 'Brochure', href: '#brochure', w: 5.6, h: 23, bg: 'var(--light)', ink: 'var(--base)', mark: MARKS.page },
  { label: 'Campus tour', href: '/tour', w: 6.8, h: 30, bg: 'var(--rose)', ink: '#fff', mark: MARKS.gate },
];
const FOLLOW: Spine[] = [
  { label: 'Directions', href: site.maps, w: 6.4, h: 27, bg: 'var(--claret)', ink: '#fff', mark: MARKS.pin },
  {
    label: 'Instagram',
    href: site.instagram,
    w: 6,
    h: 30.5,
    bg: 'var(--glow)',
    ink: 'var(--night)',
    mark: MARKS.camera,
  },
  {
    label: 'LinkedIn',
    href: site.linkedin,
    w: 5.4,
    h: 24.5,
    bg: 'var(--soft)',
    ink: 'var(--claret)',
    mark: MARKS.linked,
  },
];

function Book({ book: b, i }: { book: Spine; i: number }) {
  const style = { '--w': b.w, '--h': b.h, '--bg': b.bg, '--ink': b.ink, '--i': i } as CSSProperties;
  const body = (
    <span className="body">
      <svg viewBox="-24 -24 48 48" aria-hidden="true">
        {b.mark}
      </svg>
      <b>{b.label}</b>
    </span>
  );
  if (b.href.startsWith('/'))
    return (
      <Link className="spine" style={style} href={b.href}>
        {body}
      </Link>
    );
  const away = b.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {};
  return (
    <a className="spine" style={style} href={b.href} {...away}>
      {body}
    </a>
  );
}

/** The footer links as a shelf of books. The three days lie in a pile, and the last book is still being written. */
export default function Library() {
  const { openDay, openNote } = useDialogs();
  return (
    <nav className="library rv" aria-label="Footer">
      <div className="board">
        {EXPLORE.map((b, i) => (
          <Book key={b.label} book={b} i={i} />
        ))}
      </div>
      <div className="board">
        <div className="pile">
          <Image className="boy" src="/assets/boy.svg" width={568} height={728} alt="" />
          {days.map((d, i) => (
            <button
              key={d.date}
              style={{ '--i': 8 - i } as CSSProperties}
              onClick={() => openDay(i)}
              aria-label={`${d.day} ${d.date} February 2027. See the schedule`}
            >
              <span className="body">
                <b>{d.date}</b>
                <span>
                  {d.day}
                  <i>February 2027</i>
                </span>
              </span>
            </button>
          ))}
        </div>
        {FOLLOW.map((b, i) => (
          <Book key={b.label} book={b} i={i + 9} />
        ))}
        {site.registerUrl ? (
          <a className="spine blank" style={{ '--i': 12 } as CSSProperties} href={site.registerUrl}>
            <span className="body">
              <b>Your story</b>
            </span>
          </a>
        ) : (
          <button
            className="spine blank"
            style={{ '--i': 12 } as CSSProperties}
            onClick={() => openNote('Your story starts soon', 'Registrations open soon. Follow Uphoria to hear first.')}
          >
            <span className="body">
              <b>Your story</b>
            </span>
          </button>
        )}
        <Image className="girl" src="/assets/girl.svg" width={842} height={560} alt="" />
      </div>
    </nav>
  );
}
