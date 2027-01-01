import type { Metadata } from 'next';
import About from '@/components/About';
import Events from '@/components/Events';
import Hero from '@/components/Hero';
import Stay from '@/components/Stay';
import Visit from '@/components/Visit';
import { festivalJsonLd, safeJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

/** Every section in short. Each one leads to its full page. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(festivalJsonLd) }} />
      <Hero />
      <About />
      <Events />
      <Stay />
      <Visit />
    </main>
  );
}
