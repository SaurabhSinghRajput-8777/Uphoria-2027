import { nights } from '@/content/uphoria';
import { nightSvg } from '@/lib/art/scenes';
import Bookshelf from './Bookshelf';

export default function Events() {
  return (
    <section className="events" id="events">
      <Bookshelf />
      <div className="wrap head nights-head rv" id="nights">
        <h2>Three nights on the main stage</h2>
        <p>The moon fills up. So does the ground. Artists are announced soon.</p>
      </div>
      <div className="wrap tickets" id="tickets">
        {nights.map((n, i) => (
          <article className="tk" key={n.day}>
            <div className="pic" dangerouslySetInnerHTML={{ __html: nightSvg(i) }} />
            <div className="stub">
              <b>{n.date}</b>
              <h3>{n.day}</h3>
              <p>{n.artist || 'Artist to be announced'}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
