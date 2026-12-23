'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { RegisterButton } from './Dialogs';

const LINKS = [
  ['about', 'About'],
  ['events', 'Events'],
  ['stay', 'Accommodation'],
  ['sponsors', 'Sponsors'],
  ['brochure', 'Brochure'],
  ['team', 'Contact'],
];
const WATCHED = ['top', ...LINKS.map(([id]) => id), 'end'];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('top');

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > innerHeight * 0.7);
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > innerHeight);
        last = y;
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    WATCHED.forEach((id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('keydown', onKey);
      spy.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    return () => document.documentElement.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={['nav', solid && 'solid', away && !open && 'away'].filter(Boolean).join(' ')}>
      <a className="brand" href="#top" aria-label="Bennett University, Uphoria 2027, back to top">
        <Image
          className="uni"
          src="/assets/bennett.webp"
          width={566}
          height={190}
          sizes="150px"
          alt=""
          loading="eager"
        />
        <Image className="fest" src="/assets/wordmark.svg" width={118} height={40} alt="" loading="eager" />
      </a>
      <nav id="menu" aria-label="Main">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={current === id ? 'cur' : undefined} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <RegisterButton className="btn small" />
      <button
        className="burger"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
