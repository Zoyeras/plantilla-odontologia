import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Location } from './components/Location';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { TrustBar } from './components/TrustBar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyUs } from './components/WhyUs';
import { useClinicTheme } from './hooks/useClinicTheme';
import { useSeo } from './hooks/useSeo';

export default function App() {
  useClinicTheme();
  useSeo();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Testimonials />
        <Location />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
