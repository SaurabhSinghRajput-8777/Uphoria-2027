import { site } from '@/content/uphoria';
import { TurnLink } from '../Turn';
import CampusFlight from './CampusFlight';
import Sheets from './Sheets';

/** The campus model and the brochure. */
export default function BrochurePage() {
  return (
    <section className="visit" id="campus">
      <div className="bg" />
      <CampusFlight>
        <div className="copy">
          <h1 className="rv loud">A sneak peek at your February destination.</h1>
          <p className="rv">
            Explore Bennett University’s campus, discover its spaces and picture yourself right here when the
            celebration begins.
          </p>
          <div className="more rv">
            <TurnLink className="btn dark" href="/tour">
              Start the tour
            </TurnLink>
            <TurnLink className="link" href="/brochure#brochure">
              Go to the brochure
            </TurnLink>
          </div>
        </div>
      </CampusFlight>
      <div className="wrap brochure" id="brochure">
        <div className="brochure-head">
          <h2 className="rv loud">Your guide to all things uphoric.</h2>
          <div className="rv">
            <p>
              From the events taking over the campus to the experiences waiting around every corner, find everything you
              need to know about UPHORIA 2027 in one place.
            </p>
            {site.brochureUrl ? (
              <a className="btn dark" href={site.brochureUrl} target="_blank" rel="noopener">
                View the brochure (47 MB)
              </a>
            ) : (
              <span className="btn off">Brochure coming soon</span>
            )}
          </div>
        </div>
        <Sheets />
      </div>
    </section>
  );
}
