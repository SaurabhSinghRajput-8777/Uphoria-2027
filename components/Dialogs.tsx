'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { books, site } from '@/content/uphoria';
import { coverStyle, coverSvg } from '@/lib/art/covers';

type Dialogs = {
  openBook: (index: number) => void;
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
  const pageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState({ title: '', text: '' });

  const dialogs = useMemo<Dialogs>(
    () => ({
      openBook: (i) => {
        setIndex(i);
        if (!bookRef.current?.open) bookRef.current?.showModal();
      },
      openNote: (title, text) => {
        setNote({ title, text });
        bookRef.current?.close();
        if (!noteRef.current?.open) noteRef.current?.showModal();
      },
    }),
    [],
  );

  useEffect(() => {
    if (pageRef.current) pageRef.current.scrollTop = 0;
  }, [index]);

  const book = books[index];
  return (
    <DialogsContext value={dialogs}>
      {children}

      <dialog id="book" ref={bookRef} aria-labelledby="book-title" onClick={closeOnBackdrop}>
        <div className="spread">
          <div className="left" style={coverStyle(index)} dangerouslySetInnerHTML={{ __html: coverSvg(book.id) }} />
          <div className="right" ref={pageRef}>
            <h2 id="book-title">{book.title}</h2>
            <p>{book.line}</p>
            <ul>
              {book.events.map((e) => (
                <li key={e.name}>
                  <b>{e.name}</b>
                  <span>{e.about}</span>
                  <em>{e.format}</em>
                </li>
              ))}
            </ul>
            <div className="foot">
              <RegisterButton className="btn dark" />
              <button className="link" onClick={() => dialogs.openBook((index + 1) % books.length)}>
                Next book
              </button>
            </div>
          </div>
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

/** Opens the registration link, or says it is coming while the link is empty. */
export function RegisterButton({ className = 'btn' }: { className?: string }) {
  const { openNote } = useDialogs();
  const register = () => {
    if (site.registerUrl) window.open(site.registerUrl, '_blank', 'noopener');
    else
      openNote('Registrations open soon', 'We’ll post the link on Instagram first. Follow along so you don’t miss it.');
  };
  return (
    <button className={className} onClick={register}>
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
