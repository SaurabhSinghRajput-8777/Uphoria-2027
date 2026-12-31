'use client';

import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { books, days, site } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';
import { eventPath } from '@/lib/slug';
import { dayLabel, eventsOn, timeRange, type Row } from '@/lib/schedule';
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
        <div className="spread">
          {page.kind === 'book' ? <BookPages index={page.index} /> : <DayPages index={page.index} />}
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

/** A list of events. With `open`, each one gets its own Register button. */
function Rows({ rows, open }: { rows: (Row & { date?: string })[]; open?: boolean }) {
  return (
    <ul>
      {rows.map((r) => (
        <li key={`${r.name} ${r.when}`}>
          <b>{r.name}</b>
          {r.about && <span>{r.about}</span>}
          <em>
            {r.date && <strong>{r.date}</strong>}
            {r.when}
          </em>
          {open && (
            <TurnLink
              className="join"
              href={eventPath(r.name)}
              prefetch={false}
              aria-label={`Explore and register: ${r.name}`}
              onClick={(e) => e.currentTarget.closest('dialog')?.close()}
            >
              Explore &amp; Register
            </TurnLink>
          )}
        </li>
      ))}
    </ul>
  );
}

/** One art: its cover on the left, its competitions on the right. */
function BookPages({ index }: { index: number }) {
  const { openBook } = useDialogs();
  const book = books[index];
  const rows = book.events.map((e) => ({ ...e, when: timeRange(e.from, e.to), date: dayLabel(e.days) }));
  return (
    <>
      <div className="left" style={coverStyle(index)} dangerouslySetInnerHTML={{ __html: coverSvg(book.id) }} />
      <div className="right" key={book.id}>
        <h2 id="book-title" tabIndex={-1}>
          {book.title}
        </h2>
        <p>{book.line}</p>
        <Rows rows={rows} open />
        <div className="foot">
          <button className="btn dark" onClick={() => openBook((index + 1) % books.length)}>
            {index + 1 < books.length ? 'Next book' : 'Back to the first book'}
          </button>
        </div>
      </div>
    </>
  );
}

/** One day: every competition by start time, then the main stage at night. */
function DayPages({ index }: { index: number }) {
  const { openDay } = useDialogs();
  const { day, date, artist, night } = days[index];
  const nightRows = night.map((n) => ({
    name: n.name === 'Artist' && artist ? artist : n.name,
    about: n.about === 'Main stage' ? '' : n.about,
    when: timeRange(n.from, n.to),
  }));
  return (
    <>
      <div className="left day" style={coverStyle([2, 4, 1][index])}>
        <p>
          <b>{date}</b>
          February
        </p>
      </div>
      <div className="right" key={date}>
        <h2 id="book-title" tabIndex={-1}>
          {day}
        </h2>
        <p>
          Day {index + 1} of {days.length}
        </p>
        <Rows rows={eventsOn(index)} open />
        <h3>The night chapter</h3>
        <Rows rows={nightRows} />
        <div className="foot">
          <button className="btn dark" onClick={() => openDay((index + 1) % days.length)}>
            {index + 1 < days.length ? 'Next day' : 'Back to day 1'}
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
