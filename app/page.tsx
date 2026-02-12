import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Services from './components/Services';
import Process from './components/Process';
import Experience from './components/Experience';
import PortfolioGrid from './components/PortfolioGrid';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CallToAction from './components/CallToAction';
import Socials from './components/Socials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import GridParallax from './components/GridParallax';
import RocketToTop from './components/RocketToTop';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gani Gustio | Creative Developer',
  description: 'Portfolio of Gani Gustio, a creative developer crafting digital experiences.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans antialiased selection:bg-indigo-500 selection:text-white cursor-none relative">
      <GridParallax />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      {/* <RocketToTop /> */}

      <div id="hero"><Hero /></div>
      <div id="about"><About /></div>
      <Stats />
      <Skills />
      <div id="portfolio"><Services /></div> {/* Services acts as part of portfolio works context sometimes, but keeping structure */}
      <Process />
      <Experience />
      <div id="portfolio-grid"><PortfolioGrid /></div>
      <Testimonials />
      <Clients />
      <Pricing />
      <FAQ />
      <CallToAction />
      <div id="socials"><Socials /></div>
      <div id="contact"><Contact /></div>
      <Footer />
    </main>
  );
}
