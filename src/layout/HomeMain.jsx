import { Hero } from '../components/Hero';
import { Header } from '../components/Header';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const HomeMain = () => {
  return (
    <>
      <Header />
      <main className="px-4 min-h-screen bg-zinc-950 text-white selection:bg-red-500">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
