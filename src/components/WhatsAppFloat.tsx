import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../config';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar com ${CLINIC_INFO.name} pelo WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3 rounded-full bg-[#24251B] text-[#FBF8F2] border border-[#FBF8F2]/20 shadow-md hover:bg-[#38392B] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-[13px] font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
