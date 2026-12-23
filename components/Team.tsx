'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import { team, type Person } from '@/content/uphoria';

const LOOKS = [
  { '--bg': 'var(--rose)', '--ink': '#fff', '--disc': 'var(--plum)' },
  { '--bg': '#fff', '--ink': 'var(--base)', '--disc': 'var(--red)' },
  { '--bg': 'var(--ember)', '--ink': 'var(--night)', '--disc': 'var(--claret)' },
].map((look) => look as CSSProperties);

/** One person as a book: the photo is on the cover, the contact details are on the first page. */
function PersonBook({
  person: p,
  look,
  open,
  onToggle,
}: {
  person: Person;
  look: CSSProperties;
  open: boolean;
  onToggle: () => void;
}) {
  const known = p.name || p.phone || p.email;
  const id = `who-${p.role.toLowerCase()}`;
  return (
    <li className={open ? 'who open' : 'who'} style={look}>
      <div className="page" id={id} inert={!open}>
        <small>{p.role}</small>
        {known ? (
          <>
            <h3>{p.name}</h3>
            {p.about && <p>{p.about}</p>}
            {p.phone && <a href={`tel:${p.phone.replace(/[^+\d]/g, '')}`}>{p.phone}</a>}
            {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
          </>
        ) : (
          <>
            <h3>Name</h3>
            <p>Phone number and email will be added here.</p>
          </>
        )}
      </div>
      <button className="cover" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="front">
          <b>{p.role}</b>
          <span className="face">
            {p.photo ? (
              <Image src={p.photo} fill sizes="260px" alt={p.name} />
            ) : (
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="40" r="17" />
                <path d="M14 104C14 76 30 64 50 64s36 12 36 40Z" />
              </svg>
            )}
          </span>
          <i>{p.name || 'Photo and name to be added'}</i>
        </span>
        <span className="back" aria-hidden="true">
          <Image src="/assets/wordmark.svg" width={118} height={40} alt="" />
        </span>
      </button>
    </li>
  );
}

export default function Team() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="team" id="team">
      <div className="wrap head rv">
        <h2>The people behind the story</h2>
        <p>Open a book to reach them.</p>
      </div>
      <ul className="wrap people rv">
        {team.map((p, i) => (
          <PersonBook
            key={p.role}
            person={p}
            look={LOOKS[i % LOOKS.length]}
            open={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}
      </ul>
    </section>
  );
}
