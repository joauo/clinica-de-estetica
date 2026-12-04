import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
  CLINIC_INFO,
  CORPORAL_PROCEDURES,
  FACIAL_PROCEDURES,
  MAPS_QUERY,
} from '../config';
import {
  AnimatedDivider,
  ClinicWordmark,
  MotionReveal,
} from './BrandElements';

const ALL_PROCEDURE_OPTIONS = [
  'Avaliação inicial',
  ...FACIAL_PROCEDURES.map((p) => `Facial: ${p.title}`),
  ...CORPORAL_PROCEDURES.map((p) => `Corporal: ${p.title}`),
];

export function ContactAndFooter({
  nameInputRef,
}: {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [procedure, setProcedure] = useState(ALL_PROCEDURE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedWaUrl, setGeneratedWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Informe seu nome para continuar.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Informe um número de telefone válido.');
      return;
    }

    const composedMessage = [
      `Olá! Gostaria de agendar um horário na ${CLINIC_INFO.name}.`,
      `Nome: ${trimmedName}`,
      `Telefone: ${trimmedPhone}`,
      `Procedimento de interesse: ${procedure}`,
      trimmedMessage ? `Mensagem: ${trimmedMessage}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(composedMessage);
    setGeneratedWaUrl(waUrl);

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
      {/* Agendamento + Localização em uma seção */}
      <section
        id="agendamento"
        className="bg-[#6D6B55] text-[#FBF8F2] py-12 md:py-16 rounded-t-[28px] md:rounded-t-[40px] mx-2 md:mx-4"
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <MotionReveal className="mb-6">
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#FBF8F2]">
              Agendamento
            </h2>
            <p className="mt-2 text-[15.5px] text-[#FBF8F2] max-w-xl">
              Envie sua solicitação diretamente para o nosso WhatsApp ou confira
              onde estamos localizados.
            </p>
          </MotionReveal>

          <AnimatedDivider light className="mb-7" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Formulário WhatsApp */}
            <MotionReveal className="lg:col-span-6 flex flex-col">
              {generatedWaUrl ? (
                <div className="flex-1 flex flex-col justify-center rounded-[22px] bg-[#FBF8F2] text-[#24231F] p-6 md:p-7 border border-[#DED8CD]">
                  <div className="flex items-center gap-2.5 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-[#6D6B55] shrink-0" />
                    <h3 className="font-serif text-2xl font-medium">
                      Solicitação pronta
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#4A4740] mb-5">
                    Se o WhatsApp não abriu automaticamente, clique no botão abaixo
                    para enviar sua mensagem para {CLINIC_INFO.name}.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={generatedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24251B] text-[#FBF8F2] text-sm font-medium hover:bg-[#38392B] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setGeneratedWaUrl(null)}
                      className="text-sm font-medium text-[#4A4740] hover:text-[#24231F] cursor-pointer"
                    >
                      Editar dados
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex-1 flex flex-col gap-4 rounded-[22px] bg-[#5E5C49] border border-[#FBF8F2]/25 p-5 md:p-7"
                >
                  <div>
                    <label
                      htmlFor="agendamento-nome"
                      className="block text-[14px] font-medium text-[#FBF8F2] mb-1.5"
                    >
                      Nome
                    </label>
                    <input
                      ref={nameInputRef}
                      id="agendamento-nome"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-[#52503F] border border-[#FBF8F2]/35 text-[14.5px] text-[#FBF8F2] placeholder:text-[#FBF8F2]/75 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="agendamento-telefone"
                      className="block text-[14px] font-medium text-[#FBF8F2] mb-1.5"
                    >
                      Telefone
                    </label>
                    <input
                      id="agendamento-telefone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(00) 00000-0000"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-[#52503F] border border-[#FBF8F2]/35 text-[14.5px] text-[#FBF8F2] placeholder:text-[#FBF8F2]/75 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="agendamento-procedimento"
                      className="block text-[14px] font-medium text-[#FBF8F2] mb-1.5"
                    >
                      Procedimento de interesse
                    </label>
                    <select
                      id="agendamento-procedimento"
                      value={procedure}
                      onChange={(e) => setProcedure(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#52503F] border border-[#FBF8F2]/35 text-[14.5px] text-[#FBF8F2] focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors"
                    >
                      {ALL_PROCEDURE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#24251B] text-[#FBF8F2]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <label
                      htmlFor="agendamento-mensagem"
                      className="block text-[14px] font-medium text-[#FBF8F2] mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="agendamento-mensagem"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Informe preferência de dia ou turno"
                      className="w-full flex-1 min-h-[100px] px-4 py-2.5 rounded-xl bg-[#52503F] border border-[#FBF8F2]/35 text-[14.5px] text-[#FBF8F2] placeholder:text-[#FBF8F2]/75 focus:outline-none focus:border-[#FBF8F2] focus:ring-1 focus:ring-[#FBF8F2] transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl bg-[#24251B] border border-[#FBF8F2]/25 px-4 py-2.5 text-[14px] text-[#FBF8F2]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-[#F5D0A9]" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#FBF8F2] text-[#24251B] text-sm font-medium hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D6B55]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Agendar pelo WhatsApp</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </MotionReveal>

            {/* Bloco de Localização + Google Maps Iframe */}
            <MotionReveal delay={0.08} className="lg:col-span-6 space-y-5">
              <div className="rounded-[22px] bg-[#FBF8F2] text-[#24231F] p-5 md:p-6 border border-[#DED8CD]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wider text-[#4A4740] mb-1.5">
                      <MapPin className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>Endereço</span>
                    </div>
                    <p className="text-[14.5px] font-medium text-[#24231F]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wider text-[#4A4740] mb-1.5">
                      <Clock className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>Horário de atendimento</span>
                    </div>
                    <ul className="space-y-1 text-[14.5px] text-[#24231F]">
                      {CLINIC_INFO.businessHours.map((hour) => (
                        <li key={hour}>{hour}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DED8CD] flex flex-wrap items-center justify-between gap-4 text-[14.5px] text-[#24231F]">
                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#6D6B55] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>{CLINIC_INFO.whatsappDisplay}</span>
                    </a>
                    <a
                      href={CLINIC_INFO.instagramUrl}
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#6D6B55] transition-colors"
                    >
                      <Instagram className="w-4 h-4 text-[#6D6B55]" aria-hidden="true" />
                      <span>{CLINIC_INFO.instagramDisplay}</span>
                    </a>
                  </div>

                  <a
                    href={buildGoogleMapsDirectionsUrl(MAPS_QUERY)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#24251B] text-[#FBF8F2] text-[13px] font-medium hover:bg-[#38392B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Como chegar</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* MAPA GOOGLE MAPS: para alterar para o endereço da clínica, edite a constante MAPS_QUERY em src/config.ts */}
              <div className="rounded-[22px] overflow-hidden border border-[#FBF8F2]/25 bg-[#5E5C49] h-[260px] md:h-[320px]">
                <iframe
                  title={`Mapa de localização de ${CLINIC_INFO.name}`}
                  src={buildGoogleMapsEmbedUrl(MAPS_QUERY)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[calc(100%+236px)] -mt-[128px] border-0 block"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Rodapé Enxuto */}
      <footer className="bg-[#171816] text-[#FBF8F2] py-10 mx-2 md:mx-4 rounded-b-[28px] mb-2 md:mb-4">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-[#FBF8F2]/12">
            <div>
              <a href="#inicio" aria-label="Voltar ao início" className="inline-block">
                <ClinicWordmark light />
              </a>
              <p className="mt-2 text-[13.5px] text-[#D8D3C4]/90">
                {CLINIC_INFO.address}
              </p>
              <p className="mt-1 text-[13px] text-[#D8D3C4]/80">
                {CLINIC_INFO.cnpj}
              </p>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#D8D3C4]/90"
            >
              <a href="#sobre" className="hover:text-[#FBF8F2] transition-colors">
                Sobre
              </a>
              <a href="#procedimentos" className="hover:text-[#FBF8F2] transition-colors">
                Procedimentos
              </a>
              <a href="#resultados" className="hover:text-[#FBF8F2] transition-colors">
                Resultados
              </a>
              <a href="#depoimentos" className="hover:text-[#FBF8F2] transition-colors">
                Depoimentos
              </a>
              <a href="#duvidas" className="hover:text-[#FBF8F2] transition-colors">
                Dúvidas
              </a>
            </nav>

            <div className="flex items-center gap-3 text-[13.5px] text-[#D8D3C4]/90">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FBF8F2] transition-colors"
              >
                {CLINIC_INFO.whatsappDisplay}
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={CLINIC_INFO.instagramUrl}
                className="hover:text-[#FBF8F2] transition-colors"
              >
                {CLINIC_INFO.instagramDisplay}
              </a>
            </div>
          </div>

          <div className="pt-6 text-center text-[13px] text-[#D8D3C4]/75">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Todos os direitos
            reservados.
          </div>
        </div>
      </footer>
    </>
  );
}
