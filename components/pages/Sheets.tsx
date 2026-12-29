'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { clamp, prefersReducedMotion } from '@/lib/motion';

/** Real pages of the brochure PDF. */
const SHEETS = [
  [1, 'Cover'],
  [7, 'About the fest'],
  [6, 'Glimpses of past events'],
  [9, 'Artist lineup'],
] as const;

/** Pages of the brochure, dealt out from one pile while they scroll into view. A click shows one in full. */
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
                src={`/assets/brochure/page-${page}.webp`}
                width={1000}
                height={1414}
                quality={88}
                sizes="(max-width: 860px) 46vw, 24vw"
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
          src={`/assets/brochure/page-${shown[0]}.webp`}
          width={1000}
          height={1414}
          unoptimized
          alt={`Brochure page: ${shown[1]}`}
        />
        <button className="btn small">Close</button>
      </dialog>
    </>
  );
}
