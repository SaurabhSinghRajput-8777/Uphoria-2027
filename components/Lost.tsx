import { TurnLink } from './Turn';

/** What stands where a page should be: a wrong address, or a page that failed. */
export default function Lost({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className="page">
      <section className="wrap lost">
        <h1 className="loud">{title}</h1>
        <p className="lead">{text}</p>
        <div className="more">
          {children}
          <TurnLink className={children ? 'link' : 'btn'} href="/">
            Back to home
          </TurnLink>
          <TurnLink className="link" href="/events">
            View all events
          </TurnLink>
        </div>
      </section>
    </main>
  );
}
