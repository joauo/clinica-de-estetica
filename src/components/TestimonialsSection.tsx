import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../config';
import { ImagePlaceholder, MotionReveal } from './BrandElements';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-16 md:py-24 bg-[#F7F3EC]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <MotionReveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[13px] font-medium tracking-wide text-[#5F5B53] mb-2">
            Depoimentos
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,2.85rem)] leading-[1.15] text-[#24231F] text-balance">
            O Que Nossas Pacientes Dizem
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.05}>
              <article className="h-full rounded-[24px] bg-[#FBF8F2] border border-[#DED8CD] p-6 flex flex-col justify-between">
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

                  <p className="text-[14px] leading-[1.68] text-[#24231F]/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DED8CD]/75 flex items-center gap-3.5">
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
                    <div className="text-[12px] text-[#5F5B53]">{item.procedure}</div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
