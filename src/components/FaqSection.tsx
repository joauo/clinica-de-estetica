import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../config';
import { AnimatedDivider, MotionReveal } from './BrandElements';

export function FaqSection() {
  // Todas fechadas por padrão
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="py-12 md:py-16 bg-[#F7F3EC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <MotionReveal className="mb-6">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#24231F]">
            Dúvidas
          </h2>
        </MotionReveal>

        <AnimatedDivider className="mb-7" />

        <MotionReveal delay={0.05} className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#FBF8F2] border border-[#DED8CD] overflow-hidden"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-5 md:px-6 py-4 flex items-center justify-between gap-4 text-left text-[15px] md:text-[15.5px] font-medium text-[#24231F] hover:bg-[#F5F0E6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#24251B]"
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
                    className="px-5 md:px-6 pb-5 pt-2.5 text-[14.5px] md:text-[15px] leading-[1.65] text-[#4A4740] border-t border-[#DED8CD]/50"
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
