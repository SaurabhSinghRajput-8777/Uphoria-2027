import { site } from '@/content/uphoria';
import Booklet from './Booklet';
import CampusModel from './CampusModel';
import PartnerFlower from './PartnerFlower';

export default function Sponsors() {
  return (
    <section className="sponsors" id="sponsors">
      <div className="bg" />
      <PartnerFlower />
      <div className="campus" id="campus">
        <CampusModel />
        <div className="wrap">
          <div className="copy">
            <h2 className="rv">See the campus before you visit</h2>
            <p className="rv">
              Every block, lawn and court, built in 3D by a Bennett student. Drag to turn it, or step inside and walk
              around.
            </p>
            <div className="rv">
              <a className="btn dark" href={site.campusTour} target="_blank" rel="noopener">
                Start the virtual tour
              </a>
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
              <a className="btn dark" href={site.brochureUrl} download>
                Download the brochure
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
