import React from 'react';
import { ArrowRight, Award, Sparkles, Users } from 'lucide-react';
import { buildWhatsAppUrl, HERO_CONTENT, TrustIndicator } from '../config';
import { FourPointStar, ImagePlaceholder, MotionReveal } from './BrandElements';

function TrustIcon({ type }: { type: TrustIndicator['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#5F5B53] shrink-0';
  switch (type) {
    case 'award':
      return <Award className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function HeroSection({
  onSecondaryClick,
}: {
  onSecondaryClick: () => void;
}) {
  return (
    <section id="inicio" className="pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Composição Hero em 2 colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Esquerda: Copy & CTAs */}
          <MotionReveal className="lg:col-span-5 flex flex-col items-start">
            <p className="text-[13px] font-medium tracking-wide text-[#5F5B53] mb-4">
              {HERO_CONTENT.kicker}
            </p>

            <h1 className="font-serif text-[clamp(2.75rem,4.6vw,4.35rem)] leading-[1.04] tracking-[-0.015em] text-[#24231F] text-balance mb-6">
              {HERO_CONTENT.headlineLine1}{' '}
              <span className="block italic font-normal mt-1">
                {HERO_CONTENT.headlineLine2Italic}
              </span>
            </h1>

            <p className="text-[15.5px] leading-[1.68] text-[#5F5B53] max-w-[44ch] mb-8">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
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

          {/* Coluna Direita: Espaço vazio elegante para imagem do Hero */}
          <MotionReveal delay={0.08} className="lg:col-span-7 relative">
            {/* Ideal: hero 1920x1080 */}
            <div className="relative overflow-hidden rounded-tl-[120px] rounded-tr-[44px] rounded-br-[44px] rounded-bl-[32px] aspect-[4/3] lg:aspect-[16/11]">
              <ImagePlaceholder
                ariaLabel="Espaço reservado para foto principal da clínica (1920x1080)"
                tone="light"
                className="w-full h-full rounded-tl-[120px] rounded-tr-[44px] rounded-br-[44px] rounded-bl-[32px]"
              />
              {/* Overlay suave para manter leitura do card sobreposto */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171816]/12 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Card Flutuante Editorial */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:right-5 bg-[#24251B] text-[#FBF8F2] rounded-2xl p-6 sm:max-w-[270px] border border-[#FBF8F2]/10 shadow-sm">
              <div className="flex justify-end mb-2">
                <FourPointStar className="w-5 h-5 text-[#D8D3C4]" />
              </div>
              <p className="font-serif text-[23px] leading-[1.2] tracking-tight">
                {HERO_CONTENT.overlayQuote}
              </p>
            </div>
          </MotionReveal>
        </div>

        {/* Faixa com 3 Indicadores de Confiança */}
        <MotionReveal
          delay={0.12}
          className="mt-10 md:mt-12 rounded-2xl bg-[#FBF8F2] border border-[#DED8CD] px-6 py-6 md:px-10 md:py-7"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {HERO_CONTENT.trustIndicators.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex items-center gap-4 ${
                  idx > 0 ? 'sm:border-l sm:border-[#DED8CD] sm:pl-8' : ''
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#F7F3EC] border border-[#DED8CD] flex items-center justify-center shrink-0">
                  <TrustIcon type={stat.icon} />
                </div>
                <div>
                  <div className="font-serif text-2xl md:text-[28px] leading-none font-medium text-[#24231F] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#5F5B53]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
