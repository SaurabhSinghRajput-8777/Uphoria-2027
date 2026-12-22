import Image from 'next/image';
import { days, site } from '@/content/uphoria';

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
        <div className="cols rv">
          <div>
            <h3>Visit</h3>
            <p>
              Bennett University
              <br />
              TechZone II, Greater Noida
              <br />
              Uttar Pradesh
            </p>
            <a href={site.maps} target="_blank" rel="noopener">
              Get directions
            </a>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#about">About</a>
            <a href="#events">Events</a>
            <a href="#stay">Accommodation</a>
            <a href="#sponsors">Sponsors</a>
            <a href="#brochure">Brochure</a>
          </div>
          <div>
            <h3>Follow</h3>
            <a href={site.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
          <div>
            <h3>Dates</h3>
            <p>
              {days.map((d) => (
                <span key={d.date}>
                  {d.day} {d.date} February 2027
                </span>
              ))}
            </p>
          </div>
        </div>
        <p className="fine">© 2027 Uphoria, Bennett University</p>
      </div>
    </footer>
  );
}
