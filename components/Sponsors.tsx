import { site } from '@/content/uphoria';
import Booklet from './Booklet';
import PartnerFlower from './PartnerFlower';

export default function Sponsors() {
  return (
    <section className="sponsors" id="sponsors">
      <div className="bg" />
      <PartnerFlower />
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
