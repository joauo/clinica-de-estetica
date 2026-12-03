import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  CORPORAL_PROCEDURES,
  FACIAL_PROCEDURES,
} from '../config';
import {
  CircularSeal,
  ClinicWordmark,
  ImagePlaceholder,
  MotionReveal,
} from './BrandElements';

interface ContactAndFooterProps {
  selectedProcedure: string;
  onProcedureChange: (proc: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const ALL_PROCEDURE_OPTIONS = [
  'Avaliação Personalizada',
  ...FACIAL_PROCEDURES.map((p) => `Facial — ${p.title}`),
  ...CORPORAL_PROCEDURES.map((p) => `Corporal — ${p.title}`),
];

export function ContactAndFooter({
  selectedProcedure,
  onProcedureChange,
  nameInputRef,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [procedure, setProcedure] = useState(
    selectedProcedure || ALL_PROCEDURE_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedWaUrl, setGeneratedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProcedure) {
      setProcedure(selectedProcedure);
      setGeneratedWaUrl(null);
    }
  }, [selectedProcedure]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Por favor, informe seu nome completo.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Por favor, informe um número de telefone ou WhatsApp válido.');
      return;
    }

    const composedMessage = [
      `Olá! Gostaria de agendar uma avaliação na ${CLINIC_INFO.name}.`,
      `Nome: ${trimmedName}`,
      `Telefone: ${trimmedPhone}`,
      `Procedimento de interesse: ${procedure}`,
      trimmedMessage ? `Mensagem: ${trimmedMessage}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(composedMessage);
    setGeneratedWaUrl(waUrl);

    // Abre o WhatsApp de forma segura via link âncora sem usar window.open
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Seção Agendamento */}
      <section
        id="agendamento"
        className="relative overflow-hidden bg-[#6D6B55] text-[#FBF8F2] py-16 md:py-24 rounded-t-[36px] md:rounded-t-[48px] mx-2 md:mx-4"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <MotionReveal className="max-w-2xl mb-10 md:mb-12">
            <p className="text-[13px] font-medium tracking-wide text-[#FBF8F2]/85 mb-2">
              Agendamento
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] text-[#FBF8F2] text-balance mb-3">
              Agende Sua Avaliação Personalizada.
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#FBF8F2]/90">
              Preencha seus dados para iniciar o atendimento direto pelo{' '}
              {CLINIC_INFO.whatsappDisplay} com sua solicitação já preenchida.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Coluna Esquerda: Formulário WhatsApp */}
            <MotionReveal className="lg:col-span-6">
              {generatedWaUrl ? (
                <div className="rounded-[24px] bg-[#FBF8F2] text-[#24231F] p-7 md:p-8 border border-[#DED8CD]">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-[#6D6B55] shrink-0" />
                    <h3 className="font-serif text-2xl font-medium">
                      Mensagem Pronta para Envio
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5F5B53] mb-6">
                    Caso o WhatsApp não tenha aberto automaticamente, clique no
                    botão abaixo para enviar seu agendamento para{' '}
                    <span className="font-medium text-[#24231F]">
                      {CLINIC_INFO.name}
                    </span>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={generatedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir WhatsApp Agora</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setGeneratedWaUrl(null)}
                      className="text-sm font-medium text-[#5F5B53] hover:text-[#24231F] cursor-pointer"
                    >
                      Editar dados
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 rounded-[26px] bg-[#5E5C49]/80 border border-[#FBF8F2]/20 p-6 md:p-8"
                >
                  <div>
                    <label
                      htmlFor="agendamento-nome"
                      className="block text-xs font-medium text-[#FBF8F2]/90 mb-1.5"
                    >
                      Nome
                    </label>
                    <input
                      ref={nameInputRef}
                      id="agendamento-nome"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome completo"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#52503F]/85 border border-[#FBF8F2]/28 text-sm text-[#FBF8F2] placeholder:text-[#FBF8F2]/65 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="agendamento-telefone"
                      className="block text-xs font-medium text-[#FBF8F2]/90 mb-1.5"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="agendamento-telefone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(00) 00000-0000"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#52503F]/85 border border-[#FBF8F2]/28 text-sm text-[#FBF8F2] placeholder:text-[#FBF8F2]/65 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="agendamento-procedimento"
                      className="block text-xs font-medium text-[#FBF8F2]/90 mb-1.5"
                    >
                      Procedimento de interesse
                    </label>
                    <select
                      id="agendamento-procedimento"
                      value={procedure}
                      onChange={(e) => {
                        setProcedure(e.target.value);
                        onProcedureChange(e.target.value);
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#52503F] border border-[#FBF8F2]/28 text-sm text-[#FBF8F2] focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors"
                    >
                      {ALL_PROCEDURE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#24251B] text-[#FBF8F2]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="agendamento-mensagem"
                      className="block text-xs font-medium text-[#FBF8F2]/90 mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="agendamento-mensagem"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte rapidamente o que você gostaria de cuidar ou melhor horário..."
                      className="w-full px-4 py-3 rounded-xl bg-[#52503F]/85 border border-[#FBF8F2]/28 text-sm text-[#FBF8F2] placeholder:text-[#FBF8F2]/65 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl bg-[#24251B]/90 border border-[#FBF8F2]/25 px-4 py-2.5 text-xs text-[#FBF8F2]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-[#F5D0A9]" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#FBF8F2] text-[#24251B] text-sm font-medium hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D6B55]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar pelo WhatsApp</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </MotionReveal>

            {/* Coluna Direita: Endereço, Horário e Espaço vazio para Mapa */}
            <MotionReveal delay={0.08} className="lg:col-span-6 space-y-6">
              <div className="rounded-[26px] bg-[#FBF8F2] text-[#24231F] p-6 md:p-8 border border-[#DED8CD]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5F5B53] mb-2">
                      <MapPin className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>Localização</span>
                    </div>
                    <p className="text-[15px] font-medium text-[#24231F]">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="text-sm text-[#5F5B53] mt-1">{CLINIC_INFO.city}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5F5B53] mb-2">
                      <Clock className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>Horário de Atendimento</span>
                    </div>
                    <ul className="space-y-1 text-sm text-[#24231F]">
                      {CLINIC_INFO.businessHours.map((hour) => (
                        <li key={hour}>{hour}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DED8CD] flex flex-wrap items-center gap-6 text-sm text-[#24231F]">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium hover:text-[#6D6B55] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                    <span>{CLINIC_INFO.whatsappDisplay}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    className="inline-flex items-center gap-2 font-medium hover:text-[#6D6B55] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                    <span>{CLINIC_INFO.instagramDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Ideal: mapa 800x500 */}
              <div className="aspect-[16/10] w-full rounded-[26px] overflow-hidden">
                <ImagePlaceholder
                  ariaLabel="Espaço reservado para mapa da localização da clínica (800x500)"
                  tone="olive"
                  className="w-full h-full rounded-[26px]"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Rodapé Carvão */}
      <footer className="bg-[#171816] text-[#FBF8F2] pt-14 pb-10 mx-2 md:mx-4 rounded-b-[28px] mb-2 md:mb-4">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FBF8F2]/12 items-start">
            {/* Logo em texto + Redes Sociais */}
            <div className="lg:col-span-4">
              <a href="#inicio" aria-label="Voltar ao topo" className="inline-block">
                <ClinicWordmark light />
              </a>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#D8D3C4]/85 max-w-[30ch]">
                {CLINIC_INFO.tagline}. Protocolos faciais e corporais com cuidado
                individualizado.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  aria-label={`Instagram ${CLINIC_INFO.instagramDisplay}`}
                  className="w-9 h-9 rounded-lg border border-[#FBF8F2]/20 flex items-center justify-center text-[#D8D3C4] hover:text-[#FBF8F2] hover:border-[#FBF8F2]/50 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${CLINIC_INFO.whatsappDisplay}`}
                  className="w-9 h-9 rounded-lg border border-[#FBF8F2]/20 flex items-center justify-center text-[#D8D3C4] hover:text-[#FBF8F2] hover:border-[#FBF8F2]/50 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links Rápidos */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-semibold tracking-wide text-[#FBF8F2] mb-4">
                Links Rápidos
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#D8D3C4]/80">
                <li>
                  <a href="#sobre" className="hover:text-[#FBF8F2] transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#faciais" className="hover:text-[#FBF8F2] transition-colors">
                    Faciais
                  </a>
                </li>
                <li>
                  <a href="#corporais" className="hover:text-[#FBF8F2] transition-colors">
                    Corporais
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-[#FBF8F2] transition-colors">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#resultados" className="hover:text-[#FBF8F2] transition-colors">
                    Antes e depois
                  </a>
                </li>
              </ul>
            </div>

            {/* Atendimento */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-semibold tracking-wide text-[#FBF8F2] mb-4">
                Atendimento
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#D8D3C4]/80">
                <li>
                  <a href="#depoimentos" className="hover:text-[#FBF8F2] transition-colors">
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FBF8F2] transition-colors">
                    Perguntas frequentes
                  </a>
                </li>
                <li>
                  <a href="#agendamento" className="hover:text-[#FBF8F2] transition-colors">
                    Agendamento
                  </a>
                </li>
              </ul>
            </div>

            {/* Contato + Selo */}
            <div className="lg:col-span-4 flex items-start justify-between gap-6">
              <div>
                <h3 className="text-[13px] font-semibold tracking-wide text-[#FBF8F2] mb-4">
                  Contato
                </h3>
                <ul className="space-y-2.5 text-[13px] text-[#D8D3C4]/85">
                  <li>{CLINIC_INFO.address}</li>
                  <li>{CLINIC_INFO.city}</li>
                  <li>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#FBF8F2] transition-colors"
                    >
                      {CLINIC_INFO.whatsappDisplay}
                    </a>
                  </li>
                  <li>{CLINIC_INFO.instagramDisplay}</li>
                </ul>
              </div>

              <div className="hidden sm:block w-24 h-24 shrink-0 opacity-85">
                <CircularSeal variant="light" className="w-full h-full" />
              </div>
            </div>
          </div>

          <div className="pt-7 text-center text-[12px] text-[#D8D3C4]/65">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Todos os direitos
            reservados.
          </div>
        </div>
      </footer>
    </>
  );
}
