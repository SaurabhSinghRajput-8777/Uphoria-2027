import About from '@/components/About';
import { DialogsProvider } from '@/components/Dialogs';
import Events from '@/components/Events';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import PageEffects from '@/components/PageEffects';
import Silk from '@/components/Silk';
import Sponsors from '@/components/Sponsors';
import Stay from '@/components/Stay';
import Team from '@/components/Team';
import Thread from '@/components/Thread';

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
        <Sponsors />
        <Team />
      </main>
      <Footer />
      <PageEffects />
    </DialogsProvider>
  );
}
