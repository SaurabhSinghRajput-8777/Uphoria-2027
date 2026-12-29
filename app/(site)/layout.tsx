import { DialogsProvider } from '@/components/Dialogs';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import NextPage from '@/components/NextPage';
import PageEffects from '@/components/PageEffects';
import Silk from '@/components/Silk';
import Thread from '@/components/Thread';

/** What stays while the pages turn: the silk, the thread, the menu and the footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <DialogsProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Silk />
      <Thread />
      <Nav />
      {children}
      <NextPage />
      <Footer />
      <PageEffects />
    </DialogsProvider>
  );
}
