'use client';

import { useEffect, useRef } from 'react';

/** Makes the hostel drawing live: click a window to switch its light, and reframe the picture on phones. */
export default function HostelScene({ children }: { children: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const svg = scene.current!.querySelector('svg')!;
    const phone = matchMedia('(max-width: 860px)');
    // on a phone the tree moves closer, so the boy and the girl both stay in the picture
    const fit = () => {
      svg.setAttribute('viewBox', phone.matches ? '470 0 560 800' : '0 0 1440 800');
      svg.querySelectorAll('.tree').forEach((n) => {
        if (phone.matches) n.setAttribute('transform', 'translate(-330 0)');
        else n.removeAttribute('transform');
      });
    };
    fit();
    phone.addEventListener('change', fit);
    return () => phone.removeEventListener('change', fit);
  }, []);
  return (
    <div className="scene" ref={scene} onClick={(e) => (e.target as Element).closest('.win')?.classList.toggle('lit')}>
      {children}
    </div>
  );
}
