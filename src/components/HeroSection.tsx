import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView, useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl, HERO_CONTENT } from '../config';
import {
  AnimatedDivider,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

function CountUpValue({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? target : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    let animationFrameId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, target, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString('pt-BR')}
      {suffix}
    </span>
  );
}

export function HeroSection({
  onSecondaryClick,
}: {
  onSecondaryClick: () => void;
}) {
  return (
    <section id="inicio" className="pt-6 pb-12 md:pt-10 md:pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Coluna Esquerda: Título, linha de apoio e CTA */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <MotionReveal delay={0}>
              <p className="text-[13px] font-medium text-[#5F5B53] mb-3">
                {HERO_CONTENT.kicker}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <h1 className="font-serif text-[clamp(2.35rem,4.4vw,4rem)] leading-[1.06] tracking-[-0.015em] text-[#24231F] text-balance mb-4">
                {HERO_CONTENT.headlineLine1}{' '}
                <span className="block italic font-normal mt-0.5">
                  {HERO_CONTENT.headlineLine2Italic}
                </span>
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.12}>
              <p className="text-[15.5px] leading-[1.65] text-[#5F5B53] max-w-[44ch] mb-7">
                {HERO_CONTENT.subtitle}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onSecondaryClick}
                  className="inline-flex items-center gap-2 py-2.5 text-sm font-medium text-[#24231F] hover:text-[#6D6B55] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] rounded-sm"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </MotionReveal>
          </div>

          {/* Coluna Direita: Espaço vazio estático para imagem do Hero */}
          <div className="lg:col-span-6">
            {/* Ideal: hero 1920x1080 */}
            <div className="aspect-[4/3] lg:aspect-[16/11] w-full rounded-[28px] md:rounded-[36px] overflow-hidden">
              <ImagePlaceholder
                ariaLabel="Espaço reservado para foto principal da clínica (1920x1080)"
                tone="light"
                className="w-full h-full rounded-[28px] md:rounded-[36px]"
              />
            </div>
          </div>
        </div>

        {/* Números da clínica com contagem animada */}
        <MotionReveal delay={0.1} className="mt-10 md:mt-12">
          <AnimatedDivider className="mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {HERO_CONTENT.metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={
                  idx > 0 ? 'sm:border-l sm:border-[#DED8CD] sm:pl-8' : ''
                }
              >
                <div className="font-serif text-[32px] md:text-[36px] leading-none font-medium text-[#24231F]">
                  <CountUpValue
                    target={metric.target}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="mt-1.5 text-[13.5px] text-[#5F5B53]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
