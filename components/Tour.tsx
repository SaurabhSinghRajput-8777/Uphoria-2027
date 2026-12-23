'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Tour as Engine } from '@/lib/tour/engine';
import { STOPS } from '@/lib/tour/stops';

type Mode = 'loading' | 'intro' | 'guided' | 'failed';

export default function Tour() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine>(null);
  const [mode, setMode] = useState<Mode>('loading');
  const [share, setShare] = useState(0);
  const [stop, setStop] = useState(0);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const leave = new AbortController();
    import('@/lib/tour/engine')
      .then(({ startTour }) =>
        startTour(canvas.current!, leave.signal, { onProgress: setShare, onArrive: () => setMoving(false) }),
      )
      .then((tour) => {
        engine.current = tour;
        setMode('intro');
      })
      .catch((e) => {
        if (leave.signal.aborted) return;
        console.warn('The tour did not start.', e);
        setMode('failed');
      });
    return () => leave.abort();
  }, []);

  const go = (to: number) => {
    const next = (to + STOPS.length) % STOPS.length;
    setStop(next);
    setMode('guided');
    setMoving(true);
    engine.current?.go(next);
  };

  useEffect(() => {
    if (mode !== 'guided') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(stop + 1);
      if (e.key === 'ArrowLeft') go(stop - 1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const here = STOPS[stop];
  return (
    <main className={`tour ${mode}`}>
      <canvas ref={canvas} aria-label="Bennett University campus in 3D, dressed for Uphoria" role="img" />

      <header>
        <Link href="/#campus" className="back">
          <Image src="/assets/wordmark.svg" width={118} height={40} alt="Uphoria 2027" loading="eager" />
          <span>Back to site</span>
        </Link>
        <Image
          className="uni"
          src="/assets/bennett.webp"
          width={566}
          height={190}
          sizes="150px"
          alt="Bennett University"
          loading="eager"
        />
      </header>

      {(mode === 'loading' || mode === 'intro') && (
        <div className="open">
          <div>
            <h1>Walk through Uphoria before it begins</h1>
            <p>
              The real Bennett campus, dressed for the fest. {STOPS.length} stops, about two minutes. Drag to look
              around at any time.
            </p>
            {mode === 'loading' ? (
              <div
                className="load"
                role="progressbar"
                aria-label="Loading the campus"
                aria-valuenow={Math.round(share * 100)}
              >
                <i style={{ transform: `scaleX(${share})` }} />
                <span>Putting up the lights</span>
              </div>
            ) : (
              <div className="choose">
                <button
                  className="btn"
                  onClick={() => {
                    setMode('guided');
                  }}
                >
                  Start the tour
                </button>
              </div>
            )}
            <small>The decor is a concept. The final setup may change.</small>
          </div>
        </div>
      )}

      {mode === 'failed' && (
        <div className="open">
          <div>
            <h1>The tour could not open here</h1>
            <p>It needs a browser with 3D graphics turned on. Please try again, or open this page on another device.</p>
            <div className="choose">
              <button className="btn" onClick={() => location.reload()}>
                Try again
              </button>
              <Link className="link" href="/#sponsors">
                Back to site
              </Link>
            </div>
          </div>
        </div>
      )}

      {mode === 'guided' && (
        <section className={moving ? 'stop moving' : 'stop'} aria-live="polite">
          <h2>{here.title}</h2>
          <p>{here.text}</p>
          {here.events.length > 0 && (
            <ul aria-label="Events here">
              {[...new Set(here.events)].map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}
        </section>
      )}
      {mode === 'guided' && (
        <nav className="steps" aria-label="Tour stops">
          <button className="turn" aria-label="Previous stop" onClick={() => go(stop - 1)} disabled={stop === 0}>
            <Arrow back />
          </button>
          <ol>
            {STOPS.map((s, i) => (
              <li key={s.id}>
                <button
                  aria-label={s.title}
                  aria-current={i === stop ? 'step' : undefined}
                  onClick={() => i !== stop && go(i)}
                >
                  <i />
                </button>
              </li>
            ))}
          </ol>
          {stop < STOPS.length - 1 ? (
            <button className="btn" onClick={() => go(stop + 1)}>
              Next: {STOPS[stop + 1].title}
            </button>
          ) : (
            <Link className="btn" href="/#sponsors">
              Partner with us
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d={back ? 'M12 4 6 10l6 6' : 'm8 4 6 6-6 6'} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
