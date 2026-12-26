import About from '@/components/About';
import { DialogsProvider } from '@/components/Dialogs';
import Events from '@/components/Events';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import PageEffects from '@/components/PageEffects';
import Silk from '@/components/Silk';
import Stay from '@/components/Stay';
import Thread from '@/components/Thread';
import Visit from '@/components/Visit';

export default function Home() {
  return (
    <DialogsProvider>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Silk />
      <Thread />
      <Nav />
      <main>
        <Hero />
        <About />
        <Events />
        <Stay />
        <Visit />
      </main>
      <Footer />
      <PageEffects />
    </DialogsProvider>
  );
}
