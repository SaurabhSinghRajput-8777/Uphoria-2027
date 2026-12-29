'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Page-wide behaviour: sections rise in as they arrive, buttons fill from where the pointer enters. */
export default function PageEffects() {
  const path = usePathname(); // every page brings its own sections
  useEffect(() => {
    const onOver = (e: PointerEvent) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${e.clientX - r.left}px`);
      btn.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointerover', onOver);

    let reveal: IntersectionObserver | undefined;
    let lastY = scrollY;
    let lastAt = performance.now();
    let fast = false;
    // a quick scroll or a jump: show the content at once, or the screen sits empty while it fades in
    const onScroll = () => {
      const now = performance.now();
      fast = Math.abs(scrollY - lastY) / Math.max(8, now - lastAt) > 1.6;
      lastY = scrollY;
      lastAt = now;
    };
    addEventListener('scroll', onScroll, { passive: true });
    if (!prefersReducedMotion()) {
      reveal = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const turning = 'turn' in document.documentElement.dataset; // the jump to the top is not a quick scroll
            if (fast && !turning && performance.now() - lastAt < 200) e.target.classList.add('now');
            e.target.classList.add('in');
            reveal?.unobserve(e.target);
          }),
        { rootMargin: '0px 0px -2% 0px' },
      );
      const root = document.documentElement;
      const items = document.querySelectorAll('.rv');
      // on the first load the words on the screen are already being read: they stay as they are
      if (!root.classList.contains('anim'))
        items.forEach((n) => n.getBoundingClientRect().top < innerHeight && n.classList.add('in'));
      root.classList.add('anim');
      items.forEach((n) => reveal!.observe(n));
    }
    return () => {
      document.removeEventListener('pointerover', onOver);
      removeEventListener('scroll', onScroll);
      reveal?.disconnect();
    };
  }, [path]);
  return null;
}
