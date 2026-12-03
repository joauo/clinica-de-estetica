import React from 'react';
import {
  ArrowRight,
  ClipboardList,
  HeartHandshake,
  Search,
  Sparkles,
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from '../config';
import { MotionReveal } from './BrandElements';

function StepIcon({ type }: { type: HowItWorksStep['icon'] }) {
  const cls = 'w-5 h-5 text-[#24231F]';
  switch (type) {
    case 'search':
      return <Search className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardList className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'heartHandshake':
      return <HeartHandshake className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-[#F7F3EC]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <MotionReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <p className="text-[13px] font-medium tracking-wide text-[#5F5B53] mb-2">
            Como funciona
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] text-[#24231F] text-balance">
            Um Processo Pensado para o Seu Bem-Estar.
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <MotionReveal
              key={step.number}
              delay={index * 0.05}
              className="relative flex flex-col items-start lg:items-center lg:text-center"
            >
              <div className="flex items-center w-full lg:justify-center mb-5">
                <div className="w-14 h-14 rounded-full bg-[#B5B096]/60 border border-[#85836A]/45 flex items-center justify-center shrink-0">
                  <StepIcon type={step.icon} />
                </div>
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div
                    className="hidden lg:flex items-center flex-1 ml-3 text-[#85836A]"
                    aria-hidden="true"
                  >
                    <div className="h-[1px] flex-1 bg-[#DED8CD]" />
                    <ArrowRight className="w-3.5 h-3.5 -ml-1 shrink-0" />
                  </div>
                )}
              </div>

              <div className="font-serif text-lg font-medium text-[#5F5B53] tabular-nums">
                {step.number}
              </div>
              <h3 className="font-serif text-[24px] leading-snug text-[#24231F] mt-0.5">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5F5B53]">
                {step.description}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
