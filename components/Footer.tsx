import Image from 'next/image';
import { site, university } from '@/content/uphoria';
import Library from './Library';

export default function Footer() {
  return (
    <footer id="end">
      <div className="wrap">
        <p className="last rv">The end?</p>
        <a className="again rv" href="#top">
          Never. Start again
        </a>
        <Image
          className="biglogo rv"
          src="/assets/logo-white.webp"
          width={1800}
          height={644}
          quality={88}
          sizes="(max-width: 1100px) 92vw, 1060px"
          alt="Bennett University’s Uphoria 2027. Some Stories Never End."
        />
      </div>
      <Library />
      <div className="imprint">
        <a className="uni" href={university.url} target="_blank" rel="noopener">
          <Image
            src="/assets/bennett-naac.webp"
            width={1058}
            height={190}
            sizes="400px"
            alt="Bennett University, The Times Group. NAAC grade A+ accredited university."
          />
        </a>
        <address>
          {university.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <a href={site.maps} target="_blank" rel="noopener">
            Get directions
          </a>
        </address>
        <div>
          <a href={`tel:${university.phones[0].replace(/-/g, '')}`}>{university.phones[0]}</a>
          <a href={`tel:${university.phones[1].replace(/-/g, '')}`}>{university.phones[1]} (toll free)</a>
          <a href={`mailto:${university.email}`}>{university.email}</a>
        </div>
        <p>© 2027 Uphoria, Bennett University</p>
      </div>
    </footer>
  );
}
