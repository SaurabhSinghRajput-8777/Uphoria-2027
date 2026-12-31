import Image from 'next/image';
import { roomRules, rooms, stayFacts } from '@/content/uphoria';
import { HOSTEL } from '@/lib/art/scenes';
import HostelEvening from './HostelEvening';

/** Four doors in the hostel, one for each way to stay. Each opens its booking page on Unstop. */
function Rooms() {
  return (
    <section className="rooms" id="rooms">
      <div className="wrap rooms-head">
        <h2 className="rv loud">Pick your door.</h2>
        <p className="rv lead">
          Choose a day, or take all three in one booking. Each door opens its booking page on Unstop.
        </p>
      </div>
      <ul className="wrap doors">
        {rooms.map((r, i) => (
          <li key={r.date}>
            <a href={r.book} target="_blank" rel="noopener" aria-label={`Book accommodation for ${r.name}, ${r.price}`}>
              <span className="gate">
                <span className="way" aria-hidden="true">
                  <i />
                  {i === rooms.length - 1 && <i />}
                </span>
                <Image
                  src={i === rooms.length - 1 ? '/assets/doors/gate-wide.webp' : '/assets/doors/gate.webp'}
                  fill
                  sizes={i === rooms.length - 1 ? '(max-width: 860px) 60vw, 32vw' : '(max-width: 860px) 32vw, 21vw'}
                  quality={88}
                  alt=""
                />
                <b>{r.date}</b>
              </span>
              <span className="tag">
                <span>
                  {r.day}
                  <strong>{r.price}</strong>
                </span>
                <em>Book</em>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <dl className="wrap house">
        {roomRules.map((r) => (
          <div key={r.title}>
            <dt>{r.title}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function StayPage() {
  return (
    <>
      <section className="stay" id="stay">
        <div className="stay-stage">
          <div className="dusk" aria-hidden="true" />
          <div className="copy">
            <h1 className="rv loud">Be here for every moment.</h1>
            <p className="rv">
              Make the most of UPHORIA 2027 with convenient off-campus accommodation options. Book a single day or all
              three, with a shuttle between the hostel and the campus.
            </p>
            <div className="rv">
              <a className="btn" href="#rooms">
                Request your stay
              </a>
            </div>
          </div>
          <HostelEvening>
            <svg
              viewBox="0 60 1440 740"
              preserveAspectRatio="xMidYMax slice"
              role="img"
              aria-label="A hostel at nightfall. A boy sits on the roof with a flower, a girl writes under a tree, and petals drift between them."
              dangerouslySetInnerHTML={{ __html: HOSTEL }}
            />
          </HostelEvening>
          <div className="ground">
            <div className="wrap keys" id="keys">
              {stayFacts.map((f) => (
                <div className={f.announced ? 'key' : 'key tba'} key={f.title}>
                  <h2>{f.title}</h2>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Rooms />
    </>
  );
}
