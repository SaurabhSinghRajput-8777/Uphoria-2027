import { site, stayFacts } from '@/content/uphoria';
import { HOSTEL } from '@/lib/art/scenes';
import { MailButton } from './Dialogs';
import HostelScene from './HostelScene';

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
        <h2 className="rv">Stay the night</h2>
        <p className="rv">
          The good parts happen after dark. If you’re coming from another city, ask for a bed on campus and walk back
          from the main stage.
        </p>
        <div className="rv">
          <MailButton
            to={site.stayEmail}
            subject="Accommodation for Uphoria 2027"
            pendingTitle="Room requests open soon"
          >
            Ask for a room
          </MailButton>
        </div>
      </div>
      <div className="wrap keys" id="keys">
        {stayFacts.map((f) => (
          <div className={f.announced ? 'key' : 'key tba'} key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
