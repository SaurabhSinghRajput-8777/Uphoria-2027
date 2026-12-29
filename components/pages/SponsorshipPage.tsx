import Image from 'next/image';
import { partners, pastSponsors, site, type Partner } from '@/content/uphoria';
import { MailButton } from '../Dialogs';
import { TurnLink } from '../Turn';

/** The brands of one kind, or the place that waits for them. */
function Names({ names }: { names: Partner[] }) {
  if (!names.length) return <p className="slot empty">To be announced</p>;
  return (
    <ul className="slot">
      {names.map(({ name, logo, url }) => {
        const mark = logo ? <Image src={logo} width={320} height={140} alt={name} /> : name;
        return (
          <li key={name}>
            {url ? (
              <a href={url} target="_blank" rel="noopener sponsored">
                {mark}
              </a>
            ) : (
              mark
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The title partner's name stands over the main stage; the others hang as banners from the thread. */
export default function SponsorshipPage() {
  const [title, ...others] = partners;
  return (
    <section className="partners" id="sponsorship">
      <div className="wrap partners-head">
        <h1 className="rv loud">Three nights. One legacy. Make your mark.</h1>
        <div className="rv">
          <p className="lead">
            Three days. Thousands of stories. Countless opportunities to connect with a vibrant community of young
            minds, creators and changemakers. Make your brand part of the UPHORIA experience.
          </p>
          <div className="more">
            <MailButton
              to={site.sponsorEmail}
              subject="Sponsoring Uphoria 2027"
              pendingTitle="Partner with Uphoria 2027"
            >
              Partner with us
            </MailButton>
            <TurnLink className="link" href="/brochure#brochure">
              See the brochure
            </TurnLink>
          </div>
        </div>
      </div>

      <div className="wrap marquee">
        <div className="beams" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="board">
          <h2>{title.role}</h2>
          <Names names={title.names} />
          <p>{title.about}</p>
        </div>
        <div className="deck" aria-hidden="true" />
      </div>

      <ul className="wrap banners" id="banners">
        {others.map((p) => (
          <li key={p.role}>
            <div>
              <Names names={p.names} />
              <h2>{p.role}</h2>
              <p>{p.about}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="wrap past-brands" id="past-sponsors">
        <h2 className="rv loud">Past sponsors.</h2>
        <p className="rv lead">These brands were part of earlier editions of UPHORIA, along with many more.</p>
        <ul className="rv backdrop">
          {pastSponsors.map((b) => (
            <li key={b.file}>
              <Image src={`/assets/partners/past/${b.file}.webp`} width={360} height={192} alt={b.name} unoptimized />
            </li>
          ))}
        </ul>
        <div className="carpet" aria-hidden="true" />
      </div>
    </section>
  );
}
