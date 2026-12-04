import React from 'react';
import { ABOUT_CONTENT, ABOUT_IMAGE, CLINIC_INFO } from '../config';
import { AnimatedDivider, MotionReveal } from './BrandElements';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-[#6D6B55] text-[#FBF8F2] py-12 md:py-16 rounded-[28px] md:rounded-[40px] mx-2 md:mx-4"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Foto estática */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-[22px] overflow-hidden bg-[#5E5C49]">
              <img
                src={ABOUT_IMAGE}
                alt={`Retrato da profissional responsável pelos atendimentos na ${CLINIC_INFO.name}`}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>

          {/* Texto curto, registro profissional e 3 itens em lista simples */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0}>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.14] text-[#FBF8F2] mb-4">
                {ABOUT_CONTENT.heading}
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-[#FBF8F2] max-w-[54ch] mb-3">
                {ABOUT_CONTENT.description}
              </p>
              <p className="text-[14px] font-medium text-[#FBF8F2]/90 mb-5">
                {ABOUT_CONTENT.credentialLine}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <ul className="space-y-2 text-[14.5px] md:text-[15px] text-[#FBF8F2]">
                {ABOUT_CONTENT.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#FBF8F2]/85" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>
        </div>

        {/* Linha horizontal compacta de 3 passos */}
        <div className="mt-8 md:mt-10">
          <AnimatedDivider light className="mb-6" />
          <MotionReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {ABOUT_CONTENT.compactSteps.map((step) => (
                <div
                  key={step.number}
                  className="flex items-center gap-3 text-[14.5px] md:text-[15px] text-[#FBF8F2]"
                >
                  <span className="w-7 h-7 rounded-full border border-[#FBF8F2]/50 flex items-center justify-center text-[13px] font-medium tabular-nums shrink-0">
                    {step.number}
                  </span>
                  <span className="font-medium">{step.label}</span>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
