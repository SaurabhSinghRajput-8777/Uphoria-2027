import About from '@/components/About';
import Events from '@/components/Events';
import Hero from '@/components/Hero';
import Stay from '@/components/Stay';
import Visit from '@/components/Visit';

/** Every section in short. Each one leads to its full page. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="home">
      <Hero />
      <About />
      <Events />
      <Stay />
      <Visit />
    </main>
  );
}
