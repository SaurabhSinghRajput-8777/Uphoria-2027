import { books } from '@/content/uphoria';
import Countdown from './Countdown';
import PhotoReel from './PhotoReel';
import Porthole from './Porthole';

export default function About() {
  const competitions = books.reduce((n, b) => n + b.events.length, 0);
  return (
    <section className="about" id="about">
      <div className="wrap split">
        <Porthole />
        <div className="copy">
          <h2 className="rv">A fest is three days. What you take home isn’t.</h2>
          <p className="lead rv">
            Uphoria is Bennett University’s cultural fest. For three days in February, students sing, dance, act, paint,
            play and stay up far too late.
          </p>
          <p className="rv">
            The song you’ll hum in June. The stranger who becomes your best friend. The stage you were scared to walk
            onto. This year’s theme is for all of it: some stories never end.
          </p>
          <dl className="facts rv">
            <div>
              <dt>Days</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Competitions</dt>
              <dd>{competitions}</dd>
            </div>
            <div>
              <dt>Art forms</dt>
              <dd>{books.length}</dd>
            </div>
          </dl>
        </div>
      </div>
      <Countdown />
      <div className="reel-head wrap rv">
        <h3>Earlier chapters</h3>
      </div>
      <PhotoReel />
    </section>
  );
}
