'use client';

import Image from 'next/image';
import { days } from '@/content/uphoria';
import { startsOn, timeRange } from '@/lib/schedule';
import { eventPath, slugOf } from '@/lib/slug';
import { TurnLink } from './Turn';

/** The photo behind each day's name: its file in photos/fest/ and the part that stays in view. */
const PHOTOS = [
  ['hands-up', '50% 45%'],
  ['red-dress', '50% 38%'],
  ['lasers', '50% 40%'],
];

type Props = { index: number; onPick: (index: number) => void; onNext: (index: number) => void };

/** One day of the fest: its competitions under the hour they start, then the night on the main stage. */
export default function DayPlan({ index, onPick, onNext }: Props) {
  const { day, date, artist, night } = days[index];
  const [photo, focus] = PHOTOS[index];
  const next = (index + 1) % days.length;
  return (
    <>
      <header className="plan-head">
        <Image
          key={photo}
          src={`/assets/photos/fest/${photo}.webp`}
          fill
          sizes="1080px"
          alt=""
          style={{ objectPosition: focus }}
        />
        <div>
          <h2 id="book-title" tabIndex={-1}>
            {day}
          </h2>
          <p>
            {date} February, day {index + 1} of {days.length}
          </p>
        </div>
        <div className="plan-days" role="group" aria-label="Choose a day">
          {days.map((d, i) => (
            <button
              key={d.date}
              aria-pressed={i === index}
              aria-label={`${d.day} ${d.date} February`}
              onClick={() => onPick(i)}
            >
              <b>{d.date}</b>
              {d.day.slice(0, 3)}
            </button>
          ))}
        </div>
      </header>

      <div className="plan-list" key={date} role="region" aria-label={`Schedule for ${day}`} tabIndex={0}>
        {startsOn(index).map(({ start, rows }) => {
          const [hour, half] = start ? start.split(' ') : ['All', 'day'];
          return (
            <section key={start} className="hour">
              <h3>
                {hour} <span>{half}</span>
              </h3>
              <ul>
                {rows.map((r) => (
                  <li key={r.name}>
                    <TurnLink
                      href={eventPath(r.name)}
                      prefetch={false}
                      onClick={(e) => e.currentTarget.closest('dialog')?.close()}
                    >
                      <span className="hour-art">
                        <Image
                          src={`/assets/cards/${slugOf(r.name)}.webp`}
                          width={720}
                          height={900}
                          sizes="128px"
                          alt=""
                        />
                      </span>
                      <b>{r.name}</b>
                      <span>{r.about}</span>
                      <em>{r.when}</em>
                      <i>Explore &amp; Register</i>
                    </TurnLink>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="late">
          <h3>The night chapter</h3>
          <ol>
            {night.map((n) => (
              <li key={n.from}>
                <em>{timeRange(n.from, n.to)}</em>
                <b>{n.name === 'Artist' && artist ? artist : n.name}</b>
              </li>
            ))}
          </ol>
        </section>

        <button className="btn" onClick={() => onNext(next)}>
          {next ? 'Next day' : 'Back to day 1'}
        </button>
      </div>
    </>
  );
}
