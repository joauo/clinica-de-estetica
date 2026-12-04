import React, { useEffect, useRef } from 'react';
import { CLINIC_INFO } from './config';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SocialProofStrip } from './components/SocialProofStrip';
import { AboutSection } from './components/AboutSection';
import { ProceduresSection } from './components/ProceduresSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title = `${CLINIC_INFO.name} | Clínica de Estética em ${CLINIC_INFO.city}`;
  }, []);

  const scrollToSchedule = () => {
    const el = document.getElementById('agendamento');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const scrollToProcedures = () => {
    const el = document.getElementById('procedimentos');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#24231F]">
      <Navbar onScheduleClick={scrollToSchedule} />

      <main>
        <HeroSection onSecondaryClick={scrollToProcedures} />
        <SocialProofStrip />
        <AboutSection />
        <ProceduresSection onScheduleClick={scrollToSchedule} />
        <BeforeAfterSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <ContactAndFooter nameInputRef={nameInputRef} />

      <WhatsAppFloat />
    </div>
  );
}
