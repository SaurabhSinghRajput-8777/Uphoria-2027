import Image from 'next/image';
import { conveners, enquiries, university } from '@/content/uphoria';
import Flag from './Flag';
import { FestDays, FooterLinks } from './FooterLinks';
import { TurnLink } from './Turn';

const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

/** The Mentor, Convener or Co-Convener. Without a photo it shows a quiet silhouette. */
function Person({ role, name, photo }: (typeof conveners)[number]) {
  return (
    <li>
      <span className="endphoto">
        {photo ? (
          <Image src={photo} fill sizes="160px" alt={name || role} />
        ) : (
          <svg viewBox="-12 4 114 116" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M45 22c12 0 18.500 8.500 18.500 21 0 9-3.200 16.500-8 21.300 0 6 .8 9.200 5 11.300C70 80 93 83 100 120H-10c7-37 30-40 39.500-44.400 4.200-2.100 5-5.300 5-11.300-4.800-4.800-8-12.300-8-21.300C26.500 30.500 33 22 45 22Z" />
          </svg>
        )}
      </span>
      <div>
        <h3>{role}</h3>
        <b>{name || 'To be announced'}</b>
      </div>
    </li>
  );
}

export default function Footer() {
  return (
    <footer id="end">
      <div className="sheets" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="finale">
        <Flag />
        <div className="wrap">
          <div className="endhead" id="contact" tabIndex={-1}>
            <h2 className="loud">Every story has its own storytellers.</h2>
            <div>
              <b>The People Behind the Story</b>
              <p>
                Meet the people behind UPHORIA 2027. For general queries or registration assistance, find the right
                contact information.
              </p>
            </div>
          </div>
          <div className="endasks">
            {enquiries.map(({ id, title, people }) => (
              <address className="endask" key={id} id={id} tabIndex={-1}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.200 3.500 5 4.400c-1 .3-1.600 1.200-1.500 2.200C4.300 14 10 19.700 17.400 20.500c1 .1 1.900-.5 2.200-1.500l.9-3.200-4.800-2.300-2 2.200c-2.300-1.100-4.300-3.100-5.400-5.400l2.200-2Z" />
                </svg>
                <h3>{title}</h3>
                {people.length === 0 && <p>To be announced</p>}
                <div>
                  {people.map((e) => (
                    <a key={e.name} href={tel(e.phone)}>
                      <span>{e.name}</span> {e.phone}
                    </a>
                  ))}
                </div>
              </address>
            ))}
          </div>
          <div className="endbrand">
            <div
              className="endlogo"
              role="img"
              aria-label="Bennett University’s Uphoria 2027. Some Stories Never End."
            />
            <FestDays />
          </div>
          <div>
            <ul className="endpeople">
              {conveners.map((p) => (
                <Person key={p.role} {...p} />
              ))}
            </ul>
            <address className="enduni">
              <h3>Bennett University</h3>
              <a href={tel(university.phones[0])}>{university.phones[0]}</a>
              <a href={tel(university.phones[1])}>{university.phones[1]} (toll free)</a>
              <a href={`mailto:${university.email}`}>{university.email}</a>
            </address>
          </div>
        </div>
      </div>
      <div className="endbase">
        <a href={university.url} target="_blank" rel="noopener">
          <Image
            src="/assets/bennett-naac.webp"
            width={1058}
            height={190}
            sizes="260px"
            alt="Bennett University, The Times Group. NAAC grade A+ accredited university."
          />
        </a>
        <FooterLinks />
        <p>
          {university.address.join(', ').replace('Bennett University, ', '')}
          <br />© 2027 Uphoria, Bennett University
        </p>
        <TurnLink className="endtop" href="/" aria-label="Back to the beginning">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20V4M5 11l7-7 7 7" />
          </svg>
        </TurnLink>
      </div>
    </footer>
  );
}
