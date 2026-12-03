import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../config';

export function FourPointStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
    </svg>
  );
}

/**
 * Logo em texto estilizado substituindo qualquer marca em imagem.
 */
export function ClinicWordmark({
  light = false,
}: {
  light?: boolean;
}) {
  const textColor = light ? 'text-[#FBF8F2]' : 'text-[#24231F]';
  return (
    <span className={`inline-flex items-center gap-2 ${textColor}`}>
      <FourPointStar className="w-4 h-4 opacity-85 shrink-0" />
      <span className="font-serif text-[22px] font-medium tracking-[0.04em] leading-none whitespace-nowrap">
        {CLINIC_INFO.name}
      </span>
    </span>
  );
}

export function CircularSeal({
  className = 'w-24 h-24',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  const pathId = React.useId();
  const bg = variant === 'dark' ? '#24251B' : 'transparent';
  const stroke = variant === 'dark' ? '#FBF8F2' : '#DED8CD';
  const textFill = variant === 'dark' ? '#FBF8F2' : '#DED8CD';

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {variant === 'dark' && (
        <circle
          cx="60"
          cy="60"
          r="58"
          fill={bg}
          stroke="rgba(251,248,242,0.18)"
          strokeWidth="1"
        />
      )}
      {variant === 'light' && (
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke="rgba(251,248,242,0.22)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      )}
      <defs>
        <path
          id={pathId}
          d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
        />
      </defs>
      <text
        fill={textFill}
        fontSize="7.2"
        fontWeight="500"
        letterSpacing="2.6"
        opacity="0.88"
      >
        <textPath href={`#${pathId}`} startOffset="0%">
          SUA CLÍNICA • ESTÉTICA &amp; BEM-ESTAR •
        </textPath>
      </text>
      <g transform="translate(60, 60)" stroke={stroke} fill="none" strokeWidth="1.4">
        <path
          d="M0 -13 L2.6 -2.6 L13 0 L2.6 2.6 L0 13 L-2.6 2.6 L-13 0 L-2.6 -2.6 Z"
          fill={stroke}
          fillOpacity="0.9"
        />
        <path d="M-7 -7 L7 7 M7 -7 L-7 7" strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  );
}

/**
 * Espaço vazio elegante para substituição por imagem real.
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
        className={compact ? 'w-4 h-4 opacity-60 mb-1' : 'w-6 h-6 opacity-55 mb-2'}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      <span
        className={
          compact
            ? 'text-[10px] leading-tight font-medium tracking-wide px-2'
            : 'text-[13px] font-medium tracking-wide px-4'
        }
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Wrapper para animação suave ao rolar a página.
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
