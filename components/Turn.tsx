'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type ComponentProps } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { wayTo } from '@/lib/pages';

const TurnContext = createContext<(href: string) => void>(() => {});
export const useTurn = () => useContext(TurnContext);

/** Where a page should open: at the top, or at the place named after the # of its link. */
const placeOf = (hash: string) => {
  const at = hash && document.getElementById(hash.slice(1));
  return at ? Math.max(0, Math.round(at.getBoundingClientRect().top + scrollY - 70)) : 0;
};

const GIVE_UP = 900; // milliseconds until the screen is let go, even if the next page has not come
const FREE = 480; // milliseconds into the turn when enough of the new page is seen to scroll it

/** For changes without a page turn: the main part fades. */
const fade = (from: number, to: number, duration: number) =>
  document
    .querySelector('main')
    ?.animate([{ opacity: from }, { opacity: to }], { duration, easing: 'ease-out', fill: to ? 'none' : 'forwards' });

/**
 * Keeps the page where it is while it turns: the last push of the wheel, or a swipe that still glides, must not carry on
 * into the new page. After `free`, the first new gesture gets through.
 */
function holdStill(place: () => number) {
  const holds = new AbortController();
  const { signal } = holds;
  let open = false;
  let pushed = performance.now();
  const hold = (e: Event) => {
    const now = performance.now();
    const fresh = now - pushed > 120;
    if (e.type === 'wheel') pushed = now;
    if (open && fresh && e.type === 'wheel') return holds.abort();
    if (e.cancelable) e.preventDefault();
  };
  const pin = () => {
    const top = place();
    if (Math.abs(scrollY - top) > 1) scrollTo({ top, behavior: 'instant' });
  };
  addEventListener('wheel', hold, { passive: false, signal });
  addEventListener('touchmove', hold, { passive: false, signal });
  addEventListener('scroll', pin, { signal });
  for (const type of ['touchstart', 'pointerdown', 'keydown'])
    addEventListener(type, () => open && holds.abort(), { signal });
  return () => {
    open = true;
    setTimeout(() => holds.abort(), 600); // whatever is still gliding has stopped by now
  };
}

/** Opens another page of the site: the one on screen turns away like the page of a book, or an earlier one turns in again. */
export function TurnProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const arrived = useRef<(() => void) | null>(null);
  const turning = useRef(false);
  const goal = useRef(''); // the # of the link that was followed
  const popped = useRef(false); // the browser's own back or forward was used

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const { hasUAVisualTransition: own } = e as PopStateEvent & { hasUAVisualTransition?: boolean };
      popped.current = !own && !prefersReducedMotion();
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  // the page came with the browser's own back or forward: it fades in, from its first frame
  useLayoutEffect(() => {
    if (popped.current) fade(0, 1, 320);
    popped.current = false;
  }, [path]);

  // runs after the effects of everything on the new page
  useEffect(() => {
    if (!arrived.current) return;
    scrollTo({ top: placeOf(goal.current), behavior: 'instant' });
    document.querySelector('main')?.focus({ preventScroll: true }); // the keyboard starts on the new page too
    arrived.current();
    arrived.current = null;
  }, [path]);

  const turn = useCallback(
    (href: string) => {
      if (turning.current) return;
      const [to, hash] = href.split('#');
      if (to === location.pathname) {
        scrollTo({ top: placeOf(hash ? `#${hash}` : '') });
        return;
      }
      const root = document.documentElement;
      turning.current = true;
      popped.current = false;
      goal.current = hash ? `#${hash}` : '';
      let here = false;
      const release = holdStill(() => (here ? placeOf(goal.current) : scrollY));

      /** Goes to the new page. `late` runs if it takes too long to come. */
      const change = (late?: () => void) =>
        new Promise<void>((resolve) => {
          const waited = setTimeout(() => {
            late?.();
            resolve();
          }, GIVE_UP);
          arrived.current = () => {
            here = true;
            clearTimeout(waited);
            resolve();
          };
          router.push(href);
        });
      const done = () => {
        turning.current = false;
        delete root.dataset.turn;
      };

      if (prefersReducedMotion()) {
        change().then(release).then(done, done);
        return;
      }
      root.dataset.turn = wayTo(location.pathname, to);
      if ('startViewTransition' in document) {
        const page = document.startViewTransition(() => change(() => page.skipTransition()));
        // the browser may skip the animation, for example when a phone is turned
        page.ready.then(() => setTimeout(release, FREE), release);
        page.finished.then(done, done);
        return;
      }
      (async () => {
        const out = fade(1, 0, 160);
        await out?.finished;
        await change();
        out?.cancel();
        release();
        await fade(0, 1, 320)?.finished;
      })().then(done, done);
    },
    [router],
  );
  return <TurnContext value={turn}>{children}</TurnContext>;
}

/** A link to another page of the site. Opening it in a new tab still works. */
export function TurnLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const turn = useTurn();
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        turn(href);
      }}
      {...rest}
    />
  );
}
