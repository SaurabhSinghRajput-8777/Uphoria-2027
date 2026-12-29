'use client';

import { useEffect, useRef } from 'react';
import { books } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';
import { mountReel } from '@/lib/effects/reel';
import Arrows from './Arrows';
import { useDialogs } from './Dialogs';

const count = (n: number) => (n === 1 ? '1 competition' : `${n} competitions`);

export default function Bookshelf() {
  const { openBook } = useDialogs();
  const shelf = useRef<HTMLDivElement>(null);

  useEffect(() => mountReel(shelf.current!, { buttons: true }), []);

  /** Moves by as many whole books as fit, and always stops with a book at the left edge. */
  const place = (el: HTMLElement, dir: 1 | -1) => {
    const [first, second] = el.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const count = Math.max(1, Math.floor(el.clientWidth / step) - 1);
    return (Math.round(el.scrollLeft / step) + dir * count) * step;
  };

  return (
    <>
      <div className="wrap head rv">
        <h2 className="loud">Plot twist: you’re the main character.</h2>
        <p>
          Nine art forms. Nine worlds to get lost in. Pick your genre, find your stage, and give us a performance worth
          writing about.
        </p>
        <Arrows row={shelf} what="books" to={place} />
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
