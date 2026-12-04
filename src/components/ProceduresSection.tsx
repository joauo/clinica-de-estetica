import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  buildWhatsAppUrl,
  CORPORAL_PROCEDURES,
  FACIAL_PROCEDURES,
} from '../config';
import {
  AnimatedDivider,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

type ProcedureTab = 'facial' | 'corporal';

export function ProceduresSection({
  onScheduleClick,
}: {
  onScheduleClick: () => void;
}) {
  const [activeTab, setActiveTab] = useState<ProcedureTab>('facial');
  const shouldReduceMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Adapte as listas em src/config.ts aos procedimentos que a clínica realmente oferece.
  const items =
    activeTab === 'facial'
      ? FACIAL_PROCEDURES.slice(0, 6)
      : CORPORAL_PROCEDURES.slice(0, 6);

  const handleTabChange = (tab: ProcedureTab) => {
    setActiveTab(tab);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const scrollMobileCarousel = (direction: 'prev' | 'next') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.82;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="procedimentos" className="py-12 md:py-16 bg-[#F7F3EC]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <MotionReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-7">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#24231F]">
              Procedimentos
            </h2>
          </div>

          {/* Abas Facial / Corporal */}
          <div
            role="tablist"
            aria-label="Categorias de procedimentos"
            className="inline-flex p-1 rounded-full bg-[#EFEAE0] border border-[#DED8CD] self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'facial'}
              onClick={() => handleTabChange('facial')}
              className={`px-5 py-2 rounded-full text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] ${
                activeTab === 'facial'
                  ? 'bg-[#24251B] text-[#FBF8F2]'
                  : 'text-[#4A4740] hover:text-[#24231F]'
              }`}
            >
              Facial
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'corporal'}
              onClick={() => handleTabChange('corporal')}
              className={`px-5 py-2 rounded-full text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] ${
                activeTab === 'corporal'
                  ? 'bg-[#24251B] text-[#FBF8F2]'
                  : 'text-[#4A4740] hover:text-[#24231F]'
              }`}
            >
              Corporal
            </button>
          </div>
        </MotionReveal>

        <AnimatedDivider className="mb-7" />

        {/* Conteúdo da aba com fade suave */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {/* Mobile: carrossel horizontal com scroll-snap | Desktop: grid 3 colunas */}
            <div
              ref={scrollContainerRef}
              className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0"
            >
              {items.map((item) => (
                <a
                  key={item.id}
                  href={buildWhatsAppUrl(
                    `Olá! Quero saber mais sobre ${item.title}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group snap-start shrink-0 w-[82%] sm:w-[48%] md:w-auto rounded-[22px] bg-[#FBF8F2] border border-[#DED8CD] hover:border-[#6D6B55] hover:bg-[#F5F0E6] p-4 md:p-5 flex flex-col transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B]"
                >
                  {/* Ideal: procedimentos 800x600 */}
                  <div className="aspect-[4/3] w-full rounded-[16px] overflow-hidden mb-4">
                    <ImagePlaceholder
                      ariaLabel={`Espaço para imagem de ${item.title} (800x600)`}
                      tone="light"
                      className="w-full h-full rounded-[16px]"
                    />
                  </div>

                  <h3 className="font-serif text-[22px] leading-snug font-medium text-[#24231F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] md:text-[15px] leading-[1.6] text-[#4A4740]">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#24231F] group-hover:text-[#6D6B55] transition-colors">
                    <span>Saber mais no WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controles mobile do carrossel + Único botão de agendamento da seção */}
        <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileCarousel('prev')}
              aria-label="Procedimento anterior"
              className="w-10 h-10 rounded-full border border-[#DED8CD] bg-[#FBF8F2] flex items-center justify-center text-[#24231F] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileCarousel('next')}
              aria-label="Próximo procedimento"
              className="w-10 h-10 rounded-full border border-[#DED8CD] bg-[#FBF8F2] flex items-center justify-center text-[#24231F] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onScheduleClick}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC] md:mx-auto"
          >
            <span>Agendar avaliação</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
