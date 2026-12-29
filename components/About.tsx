import Artists from './Artists';
import Countdown from './Countdown';
import PhotoReel from './PhotoReel';
import Porthole from './Porthole';
import { TurnLink } from './Turn';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap split">
        <Porthole />
        <div className="copy">
          <h2 className="rv loud">The world can wait. This moment can’t.</h2>
          <p className="lead rv">
            Three days of music that moves you, art that inspires you, talent that takes your breath away and moments
            that make you forget everything else.
          </p>
          <p className="rv signoff">Uphoria 2027. Some stories never end.</p>
          <dl className="facts rv">
            <div>
              <dt>Days</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Competitions</dt>
              <dd>50+</dd>
            </div>
          </dl>
          <div className="more rv">
            <TurnLink className="btn" href="/about">
              More about Uphoria
            </TurnLink>
          </div>
        </div>
      </div>
      <Countdown />
      <Artists />
      <PhotoReel />
    </section>
  );
}
