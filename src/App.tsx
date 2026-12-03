import React, { useRef, useState } from 'react';
import {
  CORPORAL_PROCEDURES,
  FACIAL_PROCEDURES,
  ProcedureItem,
} from './config';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProceduresSection } from './components/ProceduresSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSchedule = () => {
    const el = document.getElementById('agendamento');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const scrollToFacialProcedures = () => {
    const el = document.getElementById('faciais');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProcedure = (procedure: ProcedureItem) => {
    setSelectedProcedure(`${procedure.category} — ${procedure.title}`);
    scrollToSchedule();
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#24231F]">
      <Navbar onScheduleClick={scrollToSchedule} />

      <main>
        <HeroSection onSecondaryClick={scrollToFacialProcedures} />

        <AboutSection />

        <ProceduresSection
          id="faciais"
          kicker="Procedimentos Faciais"
          title="Cuidados Faciais Sob Medida"
          subtitle="Protocolos planejados para promover saúde cutânea, viço e equilíbrio respeitando a sua expressão natural."
          items={FACIAL_PROCEDURES}
          imageCommentLabel="Procedimento facial"
          surface="ivory"
          onSelectProcedure={handleSelectProcedure}
        />

        <ProceduresSection
          id="corporais"
          kicker="Procedimentos Corporais"
          title="Tratamentos Corporais Integrados"
          subtitle="Tecnologias e técnicas manuais associadas para firmeza, contorno e sensação de bem-estar."
          items={CORPORAL_PROCEDURES}
          imageCommentLabel="Procedimento corporal"
          surface="cream"
          onSelectProcedure={handleSelectProcedure}
        />

        <HowItWorksSection />

        <BeforeAfterSection />

        <TestimonialsSection />

        <FaqSection />
      </main>

      <ContactAndFooter
        selectedProcedure={selectedProcedure}
        onProcedureChange={setSelectedProcedure}
        nameInputRef={nameInputRef}
      />

      <WhatsAppFloat />
    </div>
  );
}
