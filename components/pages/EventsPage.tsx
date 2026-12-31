import Nights from '../Nights';
import { mixed } from '@/lib/lineup';
import Lineup from './Lineup';

export default function EventsPage() {
  return (
    <section className="events" id="events">
      <div className="wrap events-head" id="events-head">
        <h1 className="rv loud">Plot twist: you’re the main character.</h1>
        <p className="lead rv">
          Nine art forms. Nine worlds to get lost in. Pick your genre, find your stage, and give us a performance worth
          writing about.
        </p>
      </div>
      <Lineup cards={mixed} />
      <Nights />
    </section>
  );
}
