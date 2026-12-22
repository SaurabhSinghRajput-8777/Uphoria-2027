import Image from 'next/image';
import { site } from '@/content/uphoria';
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
        <a href={site.maps} target="_blank" rel="noopener">
          Bennett University, TechZone II, Greater Noida, Uttar Pradesh
        </a>
        <p>© 2027 Uphoria, Bennett University</p>
      </div>
    </footer>
  );
}
