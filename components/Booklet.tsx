'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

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
      <div className="pg p3" />
      <div className="pg p2">
        <b>
          Three
          <br />
          nights
        </b>
      </div>
      <div className="pg p1">
        <b>
          Nine
          <br />
          arts
        </b>
      </div>
      <div className="cov">
        <Image
          src="/assets/brochure-cover.webp"
          width={900}
          height={900}
          quality={88}
          sizes="(max-width: 860px) 78vw, 560px"
          alt=""
        />
      </div>
    </div>
  );
}
