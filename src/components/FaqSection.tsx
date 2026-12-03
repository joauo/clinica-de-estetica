import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../config';
import { MotionReveal } from './BrandElements';

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-[#F7F3EC] border-t border-[#DED8CD]/70"
    >
      <div className="max-w-[920px] mx-auto px-6 md:px-10">
        <MotionReveal className="text-center max-w-xl mx-auto mb-10 md:mb-12">
          <p className="text-[13px] font-medium tracking-wide text-[#5F5B53] mb-2">
            Perguntas frequentes
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] text-[#24231F] text-balance">
            Dúvidas Comuns Antes da Sua Avaliação
          </h2>
        </MotionReveal>

        <MotionReveal delay={0.05} className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#FBF8F2] border border-[#DED8CD] overflow-hidden transition-colors"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left text-[15px] font-medium text-[#24231F] hover:bg-[#F5F0E6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#24251B]"
                >
                  <span>{item.question}</span>
                  <span className="w-7 h-7 rounded-full border border-[#DED8CD] bg-[#F7F3EC] flex items-center justify-center shrink-0 text-[#24231F]">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pt-2 text-[14.5px] leading-[1.68] text-[#5F5B53] border-t border-[#DED8CD]/50"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </MotionReveal>
      </div>
    </section>
  );
}
