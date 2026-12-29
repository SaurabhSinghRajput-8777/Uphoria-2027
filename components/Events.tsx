import Bookshelf from './Bookshelf';
import Nights from './Nights';
import { TurnLink } from './Turn';

export default function Events() {
  return (
    <section className="events" id="events">
      <Bookshelf />
      <div className="wrap more-events">
        <TurnLink className="btn" href="/events">
          View all events
        </TurnLink>
      </div>
      <Nights />
    </section>
  );
}
