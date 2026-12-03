import React from 'react';
import { BEFORE_AFTER_CONTENT } from '../config';
import { ImagePlaceholder, MotionReveal } from './BrandElements';

export function BeforeAfterSection() {
  return (
    <section
      id="resultados"
      className="bg-[#171816] text-[#FBF8F2] py-16 md:py-24 rounded-[36px] md:rounded-[48px] mx-2 md:mx-4"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <MotionReveal className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium tracking-wide text-[#D8D3C4] mb-2">
            {BEFORE_AFTER_CONTENT.kicker}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] text-[#FBF8F2] text-balance mb-3">
            {BEFORE_AFTER_CONTENT.heading}
          </h2>
          <p className="text-[15px] leading-[1.68] text-[#D8D3C4]/85">
            {BEFORE_AFTER_CONTENT.subtitle}
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {BEFORE_AFTER_CONTENT.pairs.map((pair, idx) => (
            <MotionReveal key={pair.id} delay={idx * 0.05}>
              <article className="rounded-[24px] bg-[#20211D] border border-[#FBF8F2]/12 p-5 md:p-6">
                {/* Par de imagens Antes / Depois */}
                <div className="grid grid-cols-2 gap-3.5 mb-5">
                  <div>
                    <div className="text-[11px] font-medium tracking-wider uppercase text-[#D8D3C4]/80 mb-2">
                      Antes
                    </div>
                    {/* Ideal: antes e depois 600x600 */}
                    <ImagePlaceholder
                      ariaLabel={`Espaço para foto Antes — ${pair.title} (600x600)`}
                      tone="dark"
                      className="aspect-square w-full rounded-2xl"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium tracking-wider uppercase text-[#D8D3C4]/80 mb-2">
                      Depois
                    </div>
                    {/* Ideal: antes e depois 600x600 */}
                    <ImagePlaceholder
                      ariaLabel={`Espaço para foto Depois — ${pair.title} (600x600)`}
                      tone="dark"
                      className="aspect-square w-full rounded-2xl"
                    />
                  </div>
                </div>

                <h3 className="font-serif text-[22px] leading-snug text-[#FBF8F2]">
                  {pair.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D8D3C4]/80">
                  {pair.caption}
                </p>
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Aviso discreto obrigatório */}
        <p className="mt-8 text-center text-[12.5px] leading-relaxed text-[#D8D3C4]/70 max-w-2xl mx-auto">
          {BEFORE_AFTER_CONTENT.disclaimer}
        </p>
      </div>
    </section>
  );
}
