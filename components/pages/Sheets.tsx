'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { clamp, prefersReducedMotion } from '@/lib/motion';

/** The first pages of the event brochure. */
const SHEETS = [
  [1, 'Cover'],
  [2, 'Table of contents'],
  [3, 'About Bennett University'],
  [4, 'About Uphoria'],
] as const;

/** The cover, with the next pages sliding out from behind it while they scroll into view. A click shows one in full. */
export default function Sheets() {
  const row = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState<number>(SHEETS[0][0]); // stays while the view fades out
  useEffect(() => {
    const el = row.current!;
    if (prefersReducedMotion()) return;
    const deal = () => {
      const left = (innerHeight - el.getBoundingClientRect().top) / innerHeight;
      el.style.setProperty('--pile', (1 - clamp((left - 0.08) / 0.62)).toFixed(4));
    };
    deal();
    addEventListener('scroll', deal, { passive: true });
    addEventListener('resize', deal);
    return () => {
      removeEventListener('scroll', deal);
      removeEventListener('resize', deal);
    };
  }, []);
  useEffect(() => {
    if (open) dialog.current!.showModal();
  }, [open]);
  const shown = SHEETS.find(([page]) => page === sheet)!;
  return (
    <>
      <ul className="sheets" ref={row}>
        {SHEETS.map(([page, name], i) => (
          <li key={page} style={{ '--i': i } as CSSProperties}>
            <button
              onClick={() => {
                setSheet(page);
                setOpen(true);
              }}
              aria-label={`${name}. See this page larger`}
            >
              <Image
                src={`/assets/brochure/event-${page}.webp`}
                width={1680}
                height={1120}
                quality={88}
                sizes={i ? '(max-width: 860px) 32vw, 24vw' : '(max-width: 860px) 94vw, 70vw'}
                alt=""
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        className="sheet-view"
        ref={dialog}
        aria-label={shown[1]}
        onClose={() => setOpen(false)}
        onClick={() => dialog.current!.close()}
      >
        <Image
          src={`/assets/brochure/event-${shown[0]}.webp`}
          width={1680}
          height={1120}
          unoptimized
          alt={`Brochure page: ${shown[1]}`}
        />
        <button className="btn small">Close</button>
      </dialog>
    </>
  );
}
