'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Page-wide behaviour: sections rise in as they arrive, buttons fill from where the pointer enters. */
export default function PageEffects() {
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
    if (!prefersReducedMotion()) {
      reveal = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            reveal?.unobserve(e.target);
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      document.documentElement.classList.add('anim');
      document.querySelectorAll('.rv').forEach((n) => reveal!.observe(n));
    }
    return () => {
      document.removeEventListener('pointerover', onOver);
      reveal?.disconnect();
      document.documentElement.classList.remove('anim');
    };
  }, []);
  return null;
}
