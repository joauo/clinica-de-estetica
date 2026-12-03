import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../config';
import {
  AnimatedDivider,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

export function TestimonialsSection() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const total = TESTIMONIALS.length;
  const activeTestimonial = TESTIMONIALS[mobileIndex];

  const goPrev = () => setMobileIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setMobileIndex((prev) => (prev + 1) % total);

  return (
    <section id="depoimentos" className="py-12 md:py-16 bg-[#F7F3EC]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <MotionReveal className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#24231F]">
            Depoimentos
          </h2>

          {/* Controles de carrossel visíveis no mobile */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-full border border-[#DED8CD] bg-[#FBF8F2] text-[#24231F] flex items-center justify-center hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-full border border-[#DED8CD] bg-[#FBF8F2] text-[#24231F] flex items-center justify-center hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </MotionReveal>

        <AnimatedDivider className="mb-7" />

        {/* Mobile: 1 depoimento por vez */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeTestimonial.id}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="rounded-[22px] bg-[#FBF8F2] border border-[#DED8CD] p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-4 text-[#6D6B55]"
                  aria-label={`Avaliação de ${activeTestimonial.rating} de 5 estrelas`}
                >
                  {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#6D6B55] text-[#6D6B55]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[14.5px] leading-[1.65] text-[#24231F]/90">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DED8CD]/75 flex items-center gap-3.5">
                {/* Ideal: depoimento 200x200 */}
                <ImagePlaceholder
                  ariaLabel={`Espaço circular para foto de ${activeTestimonial.author} (200x200)`}
                  tone="light"
                  compact
                  label="Sua imagem aqui"
                  className="w-14 h-14 rounded-full shrink-0"
                />
                <div>
                  <div className="text-[14px] font-semibold text-[#24231F]">
                    {activeTestimonial.author}
                  </div>
                  <div className="text-[12.5px] text-[#5F5B53]">
                    {activeTestimonial.procedure}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Ver depoimento ${idx + 1}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 rounded-full transition-colors duration-150 cursor-pointer ${
                  mobileIndex === idx
                    ? 'w-6 bg-[#24251B]'
                    : 'w-2 bg-[#DED8CD] hover:bg-[#85836A]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: 3 depoimentos em grid */}
        <MotionReveal className="hidden md:grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-[22px] bg-[#FBF8F2] border border-[#DED8CD] p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-4 text-[#6D6B55]"
                  aria-label={`Avaliação de ${item.rating} de 5 estrelas`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#6D6B55] text-[#6D6B55]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[14.5px] leading-[1.65] text-[#24231F]/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DED8CD]/75 flex items-center gap-3.5">
                {/* Ideal: depoimento 200x200 */}
                <ImagePlaceholder
                  ariaLabel={`Espaço circular para foto de ${item.author} (200x200)`}
                  tone="light"
                  compact
                  label="Sua imagem aqui"
                  className="w-14 h-14 rounded-full shrink-0"
                />
                <div>
                  <div className="text-[14px] font-semibold text-[#24231F]">
                    {item.author}
                  </div>
                  <div className="text-[12.5px] text-[#5F5B53]">
                    {item.procedure}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
