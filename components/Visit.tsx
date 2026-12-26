import Link from 'next/link';
import { site } from '@/content/uphoria';
import Booklet from './Booklet';
import CampusModel from './CampusModel';

/** The campus model and the brochure. */
export default function Visit() {
  return (
    <section className="visit" id="campus">
      <div className="bg" />
      <div className="campus">
        <CampusModel />
        <div className="wrap">
          <div className="copy">
            <h2 className="rv">See the campus before you visit</h2>
            <p className="rv">
              Every block, lawn and court, in 3D. Drag to turn it, or take the tour and see it dressed for the fest.
            </p>
            <div className="rv">
              <Link className="btn dark" href="/tour">
                Start the virtual tour
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap brochure" id="brochure">
        <Booklet />
        <div className="copy">
          <h2 className="rv">The whole fest, in one brochure</h2>
          <p className="rv">Audience, stages, partner packages and how your brand shows up across the three days.</p>
          <div className="rv">
            {site.brochureUrl ? (
              <a className="btn dark" href={site.brochureUrl} download="Uphoria 2027 Brochure.pdf">
                Download the brochure (47 MB)
              </a>
            ) : (
              <span className="btn off">Brochure coming soon</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
