import { HOSTEL } from '@/lib/art/scenes';
import HostelScene from './HostelScene';
import { TurnLink } from './Turn';

export default function Stay() {
  return (
    <section className="stay" id="stay">
      <div className="bg" />
      <HostelScene>
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="A hostel at night. A boy sits on the roof with a flower, a girl writes under a tree, and petals drift between them."
          dangerouslySetInnerHTML={{ __html: HOSTEL }}
        />
      </HostelScene>
      <div className="copy">
        <h2 className="rv loud">Be here for every moment.</h2>
        <p className="rv">
          Make the most of UPHORIA 2027 with convenient off-campus accommodation options. Stay for a day or for all
          three, from ₹1,200 per day, with a shuttle to campus.
        </p>
        <div className="rv">
          <TurnLink className="btn" href="/stay">
            View accommodation
          </TurnLink>
        </div>
      </div>
    </section>
  );
}
