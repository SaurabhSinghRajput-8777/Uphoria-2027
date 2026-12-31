import Image from 'next/image';
import { partners, pastSponsors, site } from '@/content/uphoria';
import { MailButton } from '../Dialogs';
import { TurnLink } from '../Turn';
import LogoSlot from './LogoSlot';
import PartnerKinds from './PartnerKinds';

/** The page for partners: the main stage, every kind of partner, and who was there before. */
export default function SponsorshipPage() {
  const [title] = partners;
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

      <div className="mainstage">
        <Image
          src="/assets/partners/main-stage.webp"
          width={2880}
          height={1324}
          sizes="(max-width: 860px) 230vw, 100vw"
          alt="The main stage of UPHORIA 2027 at night, with the crowd in front of it"
          quality={88}
          priority
        />
        <div className="wrap title-partner">
          <h2>{title.role}</h2>
          <LogoSlot role={title.role} />
          <p>{title.about}</p>
        </div>
      </div>

      <PartnerKinds />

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
