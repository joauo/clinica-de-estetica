import React from 'react';
import { ClipboardCheck, HeartHandshake, ShieldCheck } from 'lucide-react';
import { ABOUT_CONTENT } from '../config';
import {
  CircularSeal,
  FourPointStar,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

function DifferentialIcon({
  type,
}: {
  type: 'clipboard' | 'shield' | 'heart';
}) {
  const cls = 'w-4 h-4 text-[#FBF8F2]/85 shrink-0';
  switch (type) {
    case 'clipboard':
      return <ClipboardCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-[#6D6B55] text-[#FBF8F2] py-16 md:py-24 rounded-[36px] md:rounded-[48px] mx-2 md:mx-4"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Esquerda: Espaço vazio para foto da profissional + Selo Circular */}
          <div className="lg:col-span-4 relative pb-6 pl-4 sm:pl-6">
            {/* Ideal: sobre 800x600 */}
            <div className="overflow-hidden rounded-[28px] border-4 border-[#FBF8F2]/85 aspect-[4/3] lg:aspect-[5/4]">
              <ImagePlaceholder
                ariaLabel="Espaço reservado para foto da profissional (800x600)"
                tone="olive"
                className="w-full h-full rounded-[24px]"
              />
            </div>

            <div className="absolute -bottom-2 left-0 w-24 h-24 md:w-28 md:h-28 drop-shadow-sm">
              <CircularSeal variant="dark" className="w-full h-full" />
            </div>
          </div>

          {/* Centro: Apresentação e 3 diferenciais */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium tracking-wide text-[#FBF8F2]/85 mb-2">
              {ABOUT_CONTENT.kicker}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] text-[#FBF8F2] text-balance mb-5">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#FBF8F2]/90 mb-7">
              {ABOUT_CONTENT.bio}
            </p>

            <ul className="space-y-3 border-t border-[#FBF8F2]/20 pt-5">
              {ABOUT_CONTENT.differentials.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 text-[14.5px] font-medium text-[#FBF8F2]"
                >
                  <DifferentialIcon type={item.icon} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direita: Cartão de Missão */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-[28px] bg-[#FBF8F2] text-[#24231F] p-8 min-h-[250px] flex flex-col justify-between border border-[#DED8CD]/60">
              <div className="flex justify-end">
                <FourPointStar className="w-5 h-5 text-[#6D6B55]" />
              </div>
              <p className="font-serif text-[23px] leading-[1.32] text-[#24231F] mt-4">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
