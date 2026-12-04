import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView, useReducedMotion } from 'motion/react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  HERO_CONTENT,
  HERO_IMAGE,
} from '../config';
import { ImagePlaceholder, MotionReveal } from './BrandElements';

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
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(HERO_IMAGE) && !imgError;

  return (
    <section
      id="inicio"
      className="hero-section-desktop relative w-full min-h-[100svh] flex flex-col justify-end md:justify-center overflow-hidden bg-[var(--hero-bg)] pt-16 pb-6 md:pt-20 md:pb-8"
    >
      {/* Fundo do Hero em tela cheia (estático, sem animações) */}
      <div className="hero-image-wrapper absolute inset-0 w-full h-full pointer-events-none select-none">
        {showImage ? (
          <img
            src={HERO_IMAGE}
            alt={`Ambiente de atendimento estético em ${CLINIC_INFO.name} com profissional e paciente`}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="hero-img-desktop w-full h-full object-cover object-[72%_center] block"
          />
        ) : (
          /* Ideal: hero 1920x1080 (personagens à direita, esquerda limpa) */
          <ImagePlaceholder
            ariaLabel="Espaço reservado para foto principal da clínica (1920x1080)"
            tone="light"
            className="w-full h-full border-0 rounded-none"
          />
        )}

        {/* Degradê vertical no mobile */}
        <div
          className="md:hidden absolute inset-0 hero-gradient-mobile"
          aria-hidden="true"
        />
      </div>

      {/* Conteúdo à esquerda acima do degradê, alinhado ao container principal */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="w-full max-w-[560px]">
          <MotionReveal delay={0}>
            <p className="text-[13px] md:text-[14px] font-medium text-[#4A4740] mb-2 md:mb-3">
              {HERO_CONTENT.kicker}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.06}>
            <h1 className="font-serif text-[32px] sm:text-[36px] md:text-[clamp(2.75rem,3.6vw,3.75rem)] leading-[1.06] tracking-[-0.015em] text-[#24231F] mb-3 md:mb-4">
              {HERO_CONTENT.headlineLine1}{' '}
              <span className="italic font-normal">
                {HERO_CONTENT.headlineLine2Italic}
              </span>
            </h1>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <p className="text-[15px] md:text-[15.5px] leading-[1.55] text-[#24231F]/90 md:text-[#4A4740] max-w-[46ch] mb-5 md:mb-6">
              {HERO_CONTENT.subtitle}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.18}>
            <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onSecondaryClick}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 md:px-0 md:py-2.5 rounded-full md:rounded-none border border-[#24231F]/25 md:border-0 bg-[#F7F3EC]/70 md:bg-transparent text-sm font-medium text-[#24231F] hover:text-[#6D6B55] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </MotionReveal>

          {/* 3 números em linha com linha fina acima, alinhados à esquerda com o texto */}
          <MotionReveal delay={0.22}>
            <div className="mt-5 md:mt-7 pt-3.5 md:pt-4 border-t border-[#24231F]/18 grid grid-cols-3 gap-3 md:gap-6">
              {HERO_CONTENT.metrics.map((metric) => (
                <div key={metric.id}>
                  <div className="font-serif text-[22px] md:text-[28px] lg:text-[32px] leading-none font-medium text-[#24231F] tabular-nums">
                    {metric.display ? (
                      metric.display
                    ) : (
                      <CountUpValue
                        target={metric.target ?? 0}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    )}
                  </div>
                  <div className="mt-1 text-[12px] md:text-[13.5px] leading-tight text-[#4A4740]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
