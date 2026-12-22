'use client';

import { useState } from 'react';
import { partners, site } from '@/content/uphoria';
import { HEART } from '@/lib/art/covers';
import { MailButton } from './Dialogs';

const OUTER = 'M0-84C-66-150-92-250-54-312-32-344 32-344 54-312 92-250 66-150 0-84Z';
const INNER = 'M0-120C-26-170-34-226 0-262 34-226 26-170 0-120Z';
const TURN = 360 / partners.length;
const round = (n: number) => Math.round(n * 100) / 100; // the same digits on the server and in every browser

/** The flower the boy in the logo is holding: every petal is a kind of partner, tied to the list beside it. */
export default function PartnerFlower() {
  const [active, setActive] = useState(0);
  return (
    <div className="wrap split2">
      <div className="copy">
        <h2 className="rv">Put your name in the story</h2>
        <p className="lead rv">
          Three days, one campus, and a crowd that stays till the lights go out. Every petal is a place for a partner.
        </p>
        <ul className="roles rv">
          {partners.map((p, i) => (
            <li key={p.name}>
              <button
                className={active === i ? 'on' : undefined}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <b>{p.name}</b>
                <span>{p.about}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="rv">
          <MailButton
            className="btn dark"
            to={site.sponsorEmail}
            subject="Partnering with Uphoria 2027"
            pendingTitle="Let’s talk"
          >
            Become a partner
          </MailButton>
        </div>
      </div>
      <div className="flower rv">
        <svg viewBox="-350 -350 700 700" aria-hidden="true">
          {partners.map((p, i) => (
            <path
              key={p.name}
              d={INNER}
              transform={`rotate(${(i + 0.5) * TURN})`}
              fill="none"
              stroke="#fff"
              strokeWidth="3.5"
            />
          ))}
          {partners.map((p, i) => {
            const a = (i * TURN * Math.PI) / 180;
            const [dx, dy] = [Math.sin(a), -Math.cos(a)];
            const x = round(dx * 232);
            const words = p.name.split(' ');
            return (
              <g
                key={p.name}
                className={active === i ? 'ptl on' : 'ptl'}
                style={{ transform: active === i ? `translate(${round(dx * 16)}px, ${round(dy * 16)}px)` : undefined }}
                onPointerEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <path d={OUTER} transform={`rotate(${i * TURN})`} />
                <text className="name" x={x} y={round(dy * 232 + (words.length > 1 ? -5 : 9))}>
                  {words.map((word, k) => (
                    <tspan key={word} x={x} dy={k ? 28 : 0}>
                      {word}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
          <circle r="62" fill="#fff" />
          <path d={HEART} fill="#c71c2c" transform="translate(0 9) scale(5)" />
        </svg>
      </div>
    </div>
  );
}
