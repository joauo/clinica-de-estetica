import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProcedureItem } from '../config';
import { ImagePlaceholder, MotionReveal } from './BrandElements';

interface ProceduresSectionProps {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  items: ProcedureItem[];
  imageCommentLabel: string;
  surface?: 'ivory' | 'cream';
  onSelectProcedure: (procedure: ProcedureItem) => void;
}

export function ProceduresSection({
  id,
  kicker,
  title,
  subtitle,
  items,
  imageCommentLabel,
  surface = 'ivory',
  onSelectProcedure,
}: ProceduresSectionProps) {
  const bgClass =
    surface === 'cream'
      ? 'bg-[#FBF8F2] border-y border-[#DED8CD]/80'
      : 'bg-[#F7F3EC]';

  const cardBg = surface === 'cream' ? 'bg-[#F7F3EC]' : 'bg-[#FBF8F2]';

  return (
    <section id={id} className={`py-16 md:py-24 ${bgClass}`}>
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <MotionReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <p className="text-[13px] font-medium tracking-wide text-[#5F5B53] mb-2">
            {kicker}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#24231F] text-balance mb-3">
            {title}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#5F5B53]">{subtitle}</p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {items.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.04}>
              <article
                className={`h-full flex flex-col justify-between rounded-[26px] ${cardBg} border border-[#DED8CD] p-5 md:p-6 transition-transform duration-200 hover:-translate-y-1`}
              >
                <div>
                  {/* Ideal: procedimentos 800x600 */}
                  <div className="aspect-[4/3] w-full rounded-[18px] overflow-hidden mb-5">
                    <ImagePlaceholder
                      ariaLabel={`${imageCommentLabel} — ${item.title} (800x600)`}
                      tone="light"
                      className="w-full h-full rounded-[18px]"
                    />
                  </div>

                  <h3 className="font-serif text-[24px] leading-snug font-medium text-[#24231F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5F5B53]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DED8CD]/75 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProcedure(item)}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#24231F] hover:text-[#6D6B55] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] rounded-sm"
                  >
                    <span>Agendar este procedimento</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
