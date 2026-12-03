import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../config';
import { ClinicWordmark } from './BrandElements';

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Faciais', href: '#faciais' },
  { label: 'Corporais', href: '#corporais' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onScheduleClick }: { onScheduleClick: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F3EC]/92 backdrop-blur-md border-b border-[#DED8CD]/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-8">
        {/* Marca em texto estilizado */}
        <a
          href="#inicio"
          aria-label={`${CLINIC_INFO.name} — Início`}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EC] rounded-sm"
        >
          <ClinicWordmark />
        </a>

        {/* Links de âncora em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#24231F]/80 hover:text-[#24231F] relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#24231F] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botão Agendar avaliação + Hambúrguer mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onScheduleClick}
            className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#24251B] text-[#FBF8F2] text-[13px] font-medium hover:bg-[#38392B] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
          >
            <span>Agendar avaliação</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DED8CD] bg-[#FBF8F2] text-[#24231F] hover:bg-[#EFEAE0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DED8CD] bg-[#FBF8F2] px-6 py-5">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNavClick(link.href)}
                className="text-left py-2.5 px-2 text-base font-medium text-[#24231F] hover:bg-[#F7F3EC] rounded-lg transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onScheduleClick();
              }}
              className="mt-3 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium cursor-pointer"
            >
              <span>Agendar avaliação</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
