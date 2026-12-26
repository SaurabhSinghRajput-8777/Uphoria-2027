'use client';

import { useEffect, useRef, useState } from 'react';
import { books } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';
import { mountReel } from '@/lib/effects/reel';
import { prefersReducedMotion } from '@/lib/motion';
import { useDialogs } from './Dialogs';

const count = (n: number) => (n === 1 ? '1 competition' : `${n} competitions`);

export default function Bookshelf() {
  const { openBook } = useDialogs();
  const shelf = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = shelf.current!;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => mountReel(shelf.current!, { buttons: true }), []);

  /** Moves by as many whole books as fit, and always stops with a book at the left edge. */
  const slide = (dir: 1 | -1) => {
    const el = shelf.current!;
    const [first, second] = el.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const count = Math.max(1, Math.floor(el.clientWidth / step) - 1);
    el.dispatchEvent(new Event('hold'));
    el.scrollTo({
      left: (Math.round(el.scrollLeft / step) + dir * count) * step,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div className="wrap head rv">
        <h2>Pick a story to be in</h2>
        <p>Nine books, one for each art. Open a cover to see the competitions inside.</p>
        <div className="arrows">
          <button aria-label="Previous books" disabled={edge.start} onClick={() => slide(-1)}>
            <svg viewBox="0 0 24 24">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button aria-label="More books" disabled={edge.end} onClick={() => slide(1)}>
            <svg viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div className="shelf" id="shelf" ref={shelf}>
        {books.map((book, i) => (
          <button
            key={book.id}
            className="vol"
            style={coverStyle(i)}
            aria-label={`${book.title}, ${count(book.events.length)}. Open the book`}
            onClick={() => openBook(i)}
          >
            <span className="in">
              {book.events.slice(0, 6).map((e) => (
                <b key={e.name}>{e.name}</b>
              ))}
              <i>Open</i>
            </span>
            <span className="cv">
              <span className="art" dangerouslySetInnerHTML={{ __html: coverSvg(book.id) }} />
              <strong>{book.title}</strong>
              <small>{count(book.events.length)}</small>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
