import Image from 'next/image';
import { coverStyle } from '@/lib/art/covers';
import type { eventAt } from '@/lib/lineup';
import { RegisterButton } from '../Dialogs';
import { TurnLink } from '../Turn';
import EventCard from './EventCard';
import EventTabs from './EventTabs';

/* The banner of Cosplay Couture is printed "Cosplay Coutore". Take it out of this list once there is a corrected one. */
const NO_BANNER = ['cosplay-couture'];

/** The page of one competition: its banner, the facts beside it, and everything else behind tabs. */
export default function EventPage({ card, book, detail, time, others }: NonNullable<ReturnType<typeof eventAt>>) {
  const { slug, name, about, date, register } = card;
  const { fee, team, mode, duration, rounds, rules, judging, prizes, close } = detail;
  const banner = !NO_BANNER.includes(slug);

  const parts = [
    {
      title: 'About',
      body: (
        <>
          {detail.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {close && <p className="close">{close}</p>}
        </>
      ),
    },
    {
      title: 'Rounds',
      body: (
        <ol className="steps">
          {rounds.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              {r.text && <p>{r.text}</p>}
              {r.points.length > 0 && (
                <ul>
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      ),
    },
    {
      title: 'Rules',
      body: rules.map((r) => (
        <section key={r.title}>
          <h3>{r.title}</h3>
          <ul>
            {r.items.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      )),
    },
    {
      title: 'Judging',
      body: (
        <ul className="marks">
          {judging.map((j, i) => (
            <li key={`${j.name}${i}`} className={j.head ? 'head' : undefined}>
              {j.name && <b>{j.name}</b>}
              {j.marks && <span>{j.marks} marks</span>}
              {j.percent && <span>{j.percent}%</span>}
              {j.text && <p>{j.text}</p>}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Prizes',
      body: (
        <>
          <p className="pool">
            <span>Total prize pool</span> <b>{card.pool}</b>
          </p>
          <ul className="purse">
            {prizes.map((p) => (
              <li key={p.place}>
                <span>{p.place}</span>
                {p.prize && <b>{p.prize}</b>}
                <small>{p.prize ? `and ${p.also}` : p.also}</small>
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ].filter((p) => p.title !== 'Judging' || judging.length);

  return (
    <section className="event" id="event" style={coverStyle(card.hue)}>
      <div className="wrap">
        <TurnLink className="link back" href="/events">
          All events
        </TurnLink>
        {banner ? (
          <>
            <Image
              className="banner"
              src={`/assets/events/${slug}.webp`}
              width={1920}
              height={560}
              quality={88}
              sizes="(max-width: 1520px) 94vw, 1400px"
              alt=""
              preload
            />
            {/* the banner says it on a laptop, but is too small to read on a phone */}
            <div className="title">
              <h1>{name}</h1>
              <p>{about}</p>
            </div>
          </>
        ) : (
          <div className="banner plain">
            <h1>{name}</h1>
            <p>{about}</p>
          </div>
        )}
        <div className="event-body">
          <aside className="pass" aria-label="At a glance">
            <dl>
              <div className="pool">
                <dt>Total prize pool</dt>
                <dd>{card.pool}</dd>
              </div>
              <div>
                <dt>When</dt>
                <dd>
                  {date}, {time}
                </dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{team}</dd>
              </div>
              <div>
                <dt>How</dt>
                <dd>{mode}</dd>
              </div>
              {duration && (
                <div>
                  <dt>Duration</dt>
                  <dd>{duration}</dd>
                </div>
              )}
              <div>
                <dt>Registration fee</dt>
                <dd>{fee}</dd>
              </div>
            </dl>
            <RegisterButton event={name} url={register} />
            <p>You register and pay on Unstop. The fee can’t be refunded.</p>
          </aside>
          <EventTabs parts={parts} />
        </div>
      </div>
      {others.length > 0 && (
        <div className="wrap event-more" id="event-more">
          <h2>More in {book.title.toLowerCase()}</h2>
          <ul className="acts">
            {others.map((c) => (
              <EventCard key={c.slug} card={c} />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
