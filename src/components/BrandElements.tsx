import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_INFO } from '../config';

/**
 * Logo em texto estilizado.
 */
export function ClinicWordmark({ light = false }: { light?: boolean }) {
  const textColor = light ? 'text-[#FBF8F2]' : 'text-[#24231F]';
  return (
    <span
      className={`font-serif text-[21px] md:text-[22px] font-medium tracking-[0.03em] leading-none whitespace-nowrap ${textColor}`}
    >
      {CLINIC_INFO.name}
    </span>
  );
}

/**
 * Espaço vazio estático para substituição por imagem real.
 * Sem transformações, zoom, parallax ou hover animado.
 */
export function ImagePlaceholder({
  ariaLabel,
  className = '',
  tone = 'light',
  compact = false,
  label = 'Sua imagem aqui',
}: {
  ariaLabel: string;
  className?: string;
  tone?: 'light' | 'olive' | 'dark';
  compact?: boolean;
  label?: string;
}) {
  const toneClasses =
    tone === 'dark'
      ? 'bg-[#22231E] border-[#FBF8F2]/20 text-[#D8D3C4]'
      : tone === 'olive'
        ? 'bg-[#5E5C49] border-[#FBF8F2]/30 text-[#FBF8F2]/90'
        : 'bg-[#EFEAE0] border-[#CEC6B8] text-[#5F5B53]';

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`flex flex-col items-center justify-center text-center border border-dashed select-none ${toneClasses} ${className}`}
    >
      <ImageIcon
        className={compact ? 'w-4 h-4 opacity-60 mb-1' : 'w-5 h-5 opacity-55 mb-1.5'}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      <span
        className={
          compact
            ? 'text-[10px] leading-tight font-medium tracking-wide px-1.5'
            : 'text-[13px] font-medium tracking-wide px-3'
        }
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Entrada de seção/elemento com fade e leve subida, disparada uma única vez.
 */
export function MotionReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Linha divisória que se desenha horizontalmente ao entrar na tela.
 */
export function AnimatedDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const bg = light ? 'bg-[#FBF8F2]/22' : 'bg-[#DED8CD]';

  if (shouldReduceMotion) {
    return <div className={`h-[1px] w-full ${bg} ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: 'left' }}
      className={`h-[1px] w-full ${bg} ${className}`}
      aria-hidden="true"
    />
  );
}
