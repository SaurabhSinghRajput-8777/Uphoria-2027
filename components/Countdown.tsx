'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/uphoria';

const OPENS = Date.parse(site.opens);
const CLOSES = Date.parse(site.closes);
const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown() {
  // null until the browser takes over, so the server and the browser never disagree about the time
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const left = now === null ? null : Math.max(0, Math.floor((OPENS - now) / 1000));
  if (now !== null && left === 0)
    return (
      <div className="count" id="count">
        <p className="rv in">{now < CLOSES ? 'The chapter is open. Come over.' : 'Until the next chapter.'}</p>
      </div>
    );

  const s = left ?? 0;
  const units = [
    ['days', Math.floor(s / 86400)],
    ['hours', Math.floor(s / 3600) % 24],
    ['minutes', Math.floor(s / 60) % 60],
    ['seconds', s % 60],
  ] as const;
  return (
    <div className="count" id="count" role="timer" aria-label="Time until Uphoria 2027">
      <h3 className="rv loud">The final seconds of ordinary.</h3>
      <p className="rv">The extraordinary is closer than you think.</p>
      <div className="digits rv">
        {units.map(([name, value]) => (
          <span key={name}>
            <b>{pad(value)}</b>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
