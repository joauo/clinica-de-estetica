import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RESULTS_CONTENT } from '../config';
import {
  AnimatedDivider,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

export function BeforeAfterSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setIsDesktop(mq.matches);
      setSlideIndex(0);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const perPage = isDesktop ? 2 : 1;
  const totalSlides = Math.ceil(RESULTS_CONTENT.pairs.length / perPage);
  const currentPairs = RESULTS_CONTENT.pairs.slice(
    slideIndex * perPage,
    slideIndex * perPage + perPage
  );

  const goPrev = () =>
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNext = () => setSlideIndex((prev) => (prev + 1) % totalSlides);

  return (
    <section
      id="resultados"
      className="bg-[#171816] text-[#FBF8F2] py-12 md:py-16 rounded-[28px] md:rounded-[40px] mx-2 md:mx-4"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <MotionReveal className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#FBF8F2]">
            {RESULTS_CONTENT.heading}
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Resultado anterior"
              className="w-10 h-10 rounded-full border border-[#FBF8F2]/25 bg-[#20211D] text-[#FBF8F2] flex items-center justify-center hover:bg-[#2F302A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F2]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo resultado"
              className="w-10 h-10 rounded-full border border-[#FBF8F2]/25 bg-[#20211D] text-[#FBF8F2] flex items-center justify-center hover:bg-[#2F302A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F2]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </MotionReveal>

        <AnimatedDivider light className="mb-7" />

        {/* Slider horizontal (1 par por vez no mobile, 2 pares no desktop) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${perPage}-${slideIndex}`}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {currentPairs.map((pair) => (
              <article
                key={pair.id}
                className="rounded-[22px] bg-[#20211D] border border-[#FBF8F2]/12 p-4 md:p-5"
              >
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#D8D3C4]/80 mb-1.5">
                      Antes
                    </div>
                    {/* Ideal: antes e depois 600x600 */}
                    <ImagePlaceholder
                      ariaLabel={`Espaço para foto Antes de ${pair.title} (600x600)`}
                      tone="dark"
                      className="aspect-square w-full rounded-xl"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#D8D3C4]/80 mb-1.5">
                      Depois
                    </div>
                    {/* Ideal: antes e depois 600x600 */}
                    <ImagePlaceholder
                      ariaLabel={`Espaço para foto Depois de ${pair.title} (600x600)`}
                      tone="dark"
                      className="aspect-square w-full rounded-xl"
                    />
                  </div>
                </div>

                <h3 className="font-serif text-[21px] leading-snug text-[#FBF8F2]">
                  {pair.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#D8D3C4]/80">
                  {pair.caption}
                </p>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Indicadores do slider + aviso curto */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Páginas de resultados">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={slideIndex === idx}
                aria-label={`Mostrar resultado ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2 rounded-full transition-colors duration-150 cursor-pointer ${
                  slideIndex === idx
                    ? 'w-6 bg-[#FBF8F2]'
                    : 'w-2 bg-[#FBF8F2]/30 hover:bg-[#FBF8F2]/55'
                }`}
              />
            ))}
          </div>

          <p className="text-[12.5px] text-[#D8D3C4]/75 text-center sm:text-right">
            {RESULTS_CONTENT.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
