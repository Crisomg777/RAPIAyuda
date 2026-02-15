
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import BenefitsSection from '@/components/BenefitsSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>RAPIAyuda - Tu préstamo en 5 minutos | Firma digital 100% online</title>
        <meta 
          name="description" 
          content="Obtén tu préstamo personal de manera rápida y segura con RAPIAyuda. Proceso 100% digital con aprobación inmediata. Sin papeleo, sin filas. ¡Solicita ahora!" 
        />
      </Helmet>
      
      <div className="scroll-smooth">
        <Header />
        <main>
          <HeroSection />
          <BenefitsSection />
          <HowItWorksSection />
          <TestimonialsCarousel />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
