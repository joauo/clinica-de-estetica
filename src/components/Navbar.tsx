import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../config';
import { ClinicWordmark } from './BrandElements';

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export function Navbar({ onScheduleClick }: { onScheduleClick: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F7F3EC] border-b border-[#DED8CD]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 h-16 md:h-18 flex items-center justify-between gap-3 lg:gap-6">
        <a
          href="#inicio"
          aria-label={`${CLINIC_INFO.name} Início`}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F3EC] rounded-sm"
        >
          <ClinicWordmark />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center md:gap-4 lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] lg:text-[14px] font-medium text-[#24231F]/90 hover:text-[#24231F] py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onScheduleClick}
            className="hidden md:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-[#24251B] text-[#FBF8F2] text-[13px] lg:text-[13.5px] font-medium hover:bg-[#38392B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EC]"
          >
            <span>Agendar avaliação</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-transparent text-[#24231F] hover:opacity-75 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24251B] rounded-md"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DED8CD] bg-[#F7F3EC] px-5 py-4">
          <nav aria-label="Navegação mobile" className="max-w-[1200px] mx-auto flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNavClick(link.href)}
                className="text-left py-2.5 px-2 text-[15px] font-medium text-[#24231F] hover:bg-[#EFEAE0] rounded-lg transition-colors cursor-pointer"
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
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors cursor-pointer"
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
