import { motion, useReducedMotion, useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Segments from '@/components/Segments';
import Portfolio from '@/components/Portfolio';
import AboutUs from '@/components/AboutUs';
import Services from '@/components/Services';
import WorkProcess from '@/components/WorkProcess';
import UseCases from '@/components/UseCases';
import FAQ from '@/components/FAQ';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const Index = () => {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {!reduced && <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-j2fx-accent" style={{ scaleX: scrollYProgress }} />}
      <Hero />
      <Segments />
      <Services />
      <Portfolio />
      <WorkProcess />
      <AboutUs />
      <UseCases />
      <FAQ />
      <CallToAction />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
