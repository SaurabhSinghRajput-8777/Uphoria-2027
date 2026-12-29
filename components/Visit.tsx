import Booklet from './Booklet';
import CampusModel from './CampusModel';
import { TurnLink } from './Turn';

/** The campus model and the brochure. */
export default function Visit() {
  return (
    <section className="visit" id="campus">
      <div className="bg" />
      <div className="campus">
        <CampusModel />
        <div className="wrap">
          <div className="copy">
            <h2 className="rv loud">A sneak peek at your February destination.</h2>
            <p className="rv">Get a glimpse of the place where UPHORIA comes to life.</p>
            <div className="more rv">
              <TurnLink className="btn dark" href="/tour">
                Start the tour
              </TurnLink>
              <TurnLink className="link" href="/brochure">
                Fly over the campus
              </TurnLink>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap brochure" id="brochure">
        <Booklet />
        <div className="copy">
          <h2 className="rv loud">Your guide to all things uphoric.</h2>
          <p className="rv">
            From the events taking over the campus to the experiences waiting around every corner, find everything you
            need to know about UPHORIA 2027 in one place.
          </p>
          <div className="rv">
            <TurnLink className="btn dark" href="/brochure#brochure">
              View the brochure
            </TurnLink>
          </div>
        </div>
      </div>
    </section>
  );
}
