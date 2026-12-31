'use client';

import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { books, days, site } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';
import { eventPath } from '@/lib/slug';
import { dayLabel, timeRange } from '@/lib/schedule';
import DayPlan from './DayPlan';
import { TurnLink } from './Turn';

type Dialogs = {
  openBook: (index: number) => void;
  openDay: (index: number) => void;
  openNote: (title: string, text: string) => void;
};

const DialogsContext = createContext<Dialogs | null>(null);

export function useDialogs() {
  const value = useContext(DialogsContext);
  if (!value) throw new Error('useDialogs needs DialogsProvider above it');
  return value;
}

/** Clicking the dark area around a dialog closes it. */
const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
};

function CloseButton() {
  return (
    <button className="x" aria-label="Close" onClick={(e) => e.currentTarget.closest('dialog')?.close()}>
      ×
    </button>
  );
}

export function DialogsProvider({ children }: { children: React.ReactNode }) {
  const bookRef = useRef<HTMLDialogElement>(null);
  const noteRef = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState<{ kind: 'book' | 'day'; index: number }>({ kind: 'book', index: 0 });
  const [note, setNote] = useState({ title: '', text: '' });

  const dialogs = useMemo<Dialogs>(() => {
    const open = (kind: 'book' | 'day', index: number) => {
      flushSync(() => setPage({ kind, index })); // the new content must be there before it can take the focus
      if (!bookRef.current?.open) bookRef.current?.showModal();
      document.getElementById('book-title')?.focus({ preventScroll: true });
    };
    return {
      openBook: (index) => open('book', index),
      openDay: (index) => open('day', index),
      openNote: (title, text) => {
        setNote({ title, text });
        // an open list stays open below the note, so nobody loses their place in it
        if (!noteRef.current?.open) noteRef.current?.showModal();
      },
    };
  }, []);

  return (
    <DialogsContext value={dialogs}>
      {children}

      <dialog id="book" ref={bookRef} aria-labelledby="book-title" onClick={closeOnBackdrop}>
        <div className={page.kind === 'book' ? 'spread' : 'plan'}>
          {page.kind === 'book' ? (
            <BookPages index={page.index} />
          ) : (
            <DayPlan index={page.index} onPick={(index) => setPage({ kind: 'day', index })} onNext={dialogs.openDay} />
          )}
          <CloseButton />
        </div>
      </dialog>

      <dialog id="note" ref={noteRef} aria-labelledby="note-title" onClick={closeOnBackdrop}>
        <div className="slip">
          <CloseButton />
          <h2 id="note-title">{note.title}</h2>
          <p>{note.text}</p>
          <a className="btn dark" href={site.instagram} target="_blank" rel="noopener">
            Follow on Instagram
          </a>
        </div>
      </dialog>
    </DialogsContext>
  );
}

/** One art: its cover on the left, its competitions on the right. */
function BookPages({ index }: { index: number }) {
  const { openBook } = useDialogs();
  const book = books[index];
  return (
    <>
      <div className="left" style={coverStyle(index)} dangerouslySetInnerHTML={{ __html: coverSvg(book.id) }} />
      <div className="right" key={book.id}>
        <h2 id="book-title" tabIndex={-1}>
          {book.title}
        </h2>
        <p>{book.line}</p>
        <ul>
          {book.events.map((e) => (
            <li key={e.name}>
              <b>{e.name}</b>
              <span>{e.about}</span>
              <em>
                <strong>{dayLabel(e.days)}</strong>
                {timeRange(e.from, e.to)}
              </em>
              <TurnLink
                className="join"
                href={eventPath(e.name)}
                prefetch={false}
                aria-label={`Explore and register: ${e.name}`}
                onClick={(ev) => ev.currentTarget.closest('dialog')?.close()}
              >
                Explore &amp; Register
              </TurnLink>
            </li>
          ))}
        </ul>
        <div className="foot">
          <button className="btn dark" onClick={() => openBook((index + 1) % books.length)}>
            {index + 1 < books.length ? 'Next book' : 'Back to the first book'}
          </button>
        </div>
      </div>
    </>
  );
}

export function DayButton({ day }: { day: number }) {
  const { openDay } = useDialogs();
  return (
    <button
      aria-label={`See the schedule for ${days[day].day} ${days[day].date} February`}
      onClick={() => openDay(day)}
    >
      <span>See the </span>schedule
    </button>
  );
}

/** The way to register: an event's own page, or the whole fest's without an event. Says it is coming while that link is empty. */
export function RegisterButton({
  className = 'btn',
  event,
  url,
}: {
  className?: string;
  event?: string;
  url?: string;
}) {
  const { openNote } = useDialogs();
  const link = event ? url : site.registerUrl;
  const label = event && `Register for ${event}`;
  if (link)
    return (
      <a className={className} href={link} target="_blank" rel="noopener" aria-label={label}>
        Register
      </a>
    );
  const tell = () =>
    openNote(
      event ? `${event} opens soon` : 'Step into the world of uphoric experiences.',
      'Registrations open soon. We’ll post the registration link on Instagram first. Follow along so you don’t miss it.',
    );
  return (
    <button className={className} onClick={tell} aria-label={label}>
      Register
    </button>
  );
}

type MailProps = { to: string; subject: string; pendingTitle: string; className?: string; children: React.ReactNode };

/** Starts an email to a desk, or shows a note while that address is empty. */
export function MailButton({ to, subject, pendingTitle, className = 'btn', children }: MailProps) {
  const { openNote } = useDialogs();
  const write = () => {
    if (to) window.location.assign(`mailto:${to}?subject=${encodeURIComponent(subject)}`);
    else openNote(pendingTitle, 'The contact for this desk is being finalised. Until then, message us on Instagram.');
  };
  return (
    <button className={className} onClick={write}>
      {children}
    </button>
  );
}
