'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/** Real pages of the brochure PDF, from the back of the stack to the cover. */
const PAGES = [
  ['pg p3', 7],
  ['pg p2', 9],
  ['pg p1', 6],
  ['cov', 1],
] as const;

/** The brochure opens its pages when it comes into view. */
export default function Booklet() {
  const booklet = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((e) => setOpen(e[0].isIntersecting), { threshold: 0.55 });
    io.observe(booklet.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className={open ? 'booklet open' : 'booklet'} ref={booklet} aria-hidden="true" onClick={() => setOpen(!open)}>
      {PAGES.map(([className, page]) => (
        <div className={className} key={page}>
          <Image
            src={`/assets/brochure/page-${page}.webp`}
            width={1000}
            height={1414}
            quality={88}
            sizes="(max-width: 860px) 62vw, 440px"
            alt=""
          />
        </div>
      ))}
    </div>
  );
}
