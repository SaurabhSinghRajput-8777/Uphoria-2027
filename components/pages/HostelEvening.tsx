'use client';

import { useEffect, useRef } from 'react';
import { ease, mountPin } from '@/lib/effects/pin';
import { prefersReducedMotion } from '@/lib/motion';

const LIT = 0.66; // share of the windows with a light on, once it is night

/** Evening comes over the hostel as the page scrolls: the sun sets, and windows light up. Click one to switch it. */
export default function HostelEvening({ children }: { children: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = scene.current!;
    const run = box.closest<HTMLElement>('.stay')!;
    const svg = box.querySelector('svg')!;
    const windows = [...svg.querySelectorAll<SVGElement>('.win')];
    // a fixed but mixed order, so the lights do not come on row by row
    const order = windows.map((_, i) => ((i * 17 + 5) % windows.length) / windows.length);

    // always the whole house, from the roof to the ground, and as much land as fits beside it
    const fit = () => {
      const phone = innerWidth < 861;
      const high = phone ? 760 : innerHeight < 700 ? 830 : innerWidth < 1200 ? 815 : 740; // more sky where the menu is close
      const wide = Math.min(2240, (high * box.clientWidth) / Math.max(1, box.clientHeight));
      const middle = phone ? Math.max(wide / 2 + 60, 600) : 720;
      svg.setAttribute('viewBox', `${middle - wide / 2} ${800 - high} ${wide} ${high}`);
      svg.querySelectorAll('.tree').forEach((n) => {
        // wide, low windows: the tree stands further out, clear of the words
        const out = phone ? -250 : Math.max(0, (wide - 1440) * 0.42);
        n.setAttribute('transform', `translate(${out} 0)`);
      });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    fit();
    const sky = run.querySelectorAll<HTMLElement | SVGElement>('.dusk, .sun, .stars');
    const still = prefersReducedMotion();
    const stop = mountPin(run, (p) => {
      const night = still ? 1 : ease(p, 0, 0.8);
      sky.forEach((el) => el.style.setProperty('--night-in', night.toFixed(4)));
      windows.forEach((w, i) => {
        if (!w.dataset.mine) w.classList.toggle('lit', order[i] < 0.08 + night * (LIT - 0.08));
      });
    });
    return () => {
      ro.disconnect();
      stop();
    };
  }, []);
  return (
    <div
      className="scene"
      ref={scene}
      onClick={(e) => {
        const win = (e.target as Element).closest<SVGElement>('.win');
        if (!win) return;
        win.classList.toggle('lit');
        win.dataset.mine = 'yes';
      }}
    >
      {children}
    </div>
  );
}
