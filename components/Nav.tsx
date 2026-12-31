'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PAGES } from '@/lib/pages';
import { RegisterButton } from './Dialogs';
import { TurnLink, useTurn } from './Turn';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const turn = useTurn();
  // the Back button can change the page while the menu is open
  const [menuOf, setMenuOf] = useState(path);
  if (menuOf !== path) {
    setMenuOf(path);
    setOpen(false);
  }

  // these pages have words and cards right below the menu; the others open with a full picture
  const soon = path.startsWith('/events') || path === '/sponsorship';

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > (soon ? 30 : innerHeight * 0.7));
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > innerHeight);
        last = y;
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('keydown', onKey);
    };
  }, [soon]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    // the page behind the open menu can be neither reached nor read
    const behind = document.querySelectorAll('main, .onward, footer');
    behind.forEach((el) => el.setAttribute('inert', ''));
    // a phone that is turned can leave the size that has this menu
    const wide = matchMedia('(min-width: 861px)');
    const close = () => setOpen(false);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.classList.remove('menu-open');
      behind.forEach((el) => el.removeAttribute('inert'));
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header
      className={['nav', solid && 'solid', away && !open && 'away', path !== '/' && 'named'].filter(Boolean).join(' ')}
    >
      <TurnLink
        className="brand"
        href="/"
        aria-label="Bennett University, Uphoria 2027, home"
        onClick={() => setOpen(false)}
      >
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
      </TurnLink>
      <nav id="menu" aria-label="Main">
        {PAGES.slice(1).map(({ href, label }) => (
          <TurnLink
            key={href}
            href={href}
            className={path.startsWith(href) ? 'cur' : undefined}
            aria-current={path === href ? 'page' : path.startsWith(href) ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </TurnLink>
        ))}
        {/* the contacts stand at the foot of every page */}
        <TurnLink
          href={`${path}#contact`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            setOpen(false);
            // once the phone's menu has let the page go
            setTimeout(() => {
              turn(`${path}#contact`);
              document.getElementById('contact')?.focus({ preventScroll: true });
            }, 60);
          }}
        >
          Contact us
        </TurnLink>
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
