import { useState } from 'react';
import { ChevronDown, Clock, Home, Instagram, MapPin, Phone, Shield } from 'lucide-react';
import { CONTACT, FAQ_ITEMS, SERVICES, getWhatsAppUrl } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';
import { ClinicLocationMap } from './ClinicLocationMap';

interface ConversionFaqFooterProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function ConversionFaqFooter({ onOpenBooking }: ConversionFaqFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [patientName, setPatientName] = useState('');
  const [careMode, setCareMode] = useState<'clinica' | 'domicilio'>('clinica');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);

  const namePart = patientName.trim() ? `Meu nome é ${patientName.trim()}. ` : '';
  const modeLabel =
    careMode === 'clinica'
      ? 'atendimento na clínica (Centro Médico Life)'
      : 'atendimento a domicílio em Arapiraca/AL';
  const quickWhatsappHref = getWhatsAppUrl(
    `Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar ${modeLabel}. ${namePart}Tenho interesse em: ${selectedService}.`
  );

  return (
    <>
      {/* Location, Hours, Clinic + Home Care Overview */}
      <section className="bg-white text-[#4A3228] pt-12 pb-18 lg:pt-16 lg:pb-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-[#FFF8F1] border border-[#C97B5A]/18 rounded-[24px] p-7 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="text-center lg:text-left">
                  <p className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                    <Shield className="w-4 h-4" aria-hidden="true" />
                    <span>Localização, horários e atendimento domiciliar</span>
                  </p>
                  <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.45rem] lg:text-[2.85rem] leading-[1.1] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
                    Atendimento no Centro Médico Life e{' '}
                    <span className="text-[#C97B5A] italic font-medium">
                      a domicílio em Arapiraca/AL.
                    </span>
                  </h2>
                  <div
                    className="w-10 h-[2px] bg-[#D9A679] mx-auto lg:mx-0 mt-4 rounded-full"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-sm sm:text-base text-[#6C4F43] leading-relaxed text-left">
                  Você pode agendar sua consulta em nosso consultório no Centro Médico Life ou
                  solicitar o atendimento a domicílio em Arapiraca/AL, com todo o material e o
                  suporte necessários para a sua comodidade e segurança.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4 text-left">
                <div className="bg-white border border-[#C97B5A]/15 rounded-[16px] p-5">
                  <h3 className="text-sm font-semibold text-[#4A3228] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C97B5A] shrink-0" aria-hidden="true" />
                    <span>{CONTACT.addressLine1}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6C4F43] mt-1.5 leading-relaxed">
                    {CONTACT.addressLine2}, {CONTACT.addressDistrict}.
                  </p>
                  <p className="text-xs font-semibold text-[#4A3228] mt-2 flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#D9A679] shrink-0" aria-hidden="true" />
                    <span>
                      {CONTACT.hoursWeek} · {CONTACT.hoursWeekend}
                    </span>
                  </p>
                </div>
                <div className="bg-white border border-[#C97B5A]/15 rounded-[16px] p-5">
                  <h3 className="text-sm font-semibold text-[#4A3228] flex items-center gap-2">
                    <Home className="w-4 h-4 text-[#C97B5A] shrink-0" aria-hidden="true" />
                    <span>Atendimento a domicílio completo</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6C4F43] mt-1.5 leading-relaxed">
                    Ideal para os primeiros dias do pós-operatório ou pós-parto: levamos todos os
                    materiais e cuidados necessários até a sua casa em Arapiraca/AL.
                  </p>
                </div>
              </div>
            </div>

            <ClinicLocationMap />
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#4A3228"
        strokeColor="rgba(217, 166, 121, 0.25)"
      />

      {/* Final Conversion CTA Band (clean buttons without phone/address clutter) */}
      <section className="bg-[#4A3228] text-[#FFF8F1] pt-14 pb-18 lg:pt-16 lg:pb-22">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.8rem] lg:text-[3.3rem] leading-[1.08] tracking-[-0.02em] text-[#FFF8F1] [text-wrap:balance]">
            Pronta para viver sua recuperação{' '}
            <span className="text-[#F3C6A5] italic font-medium">com segurança e leveza</span>
          </h2>
          <div
            className="w-12 h-[2px] bg-[#D9A679]/85 mx-auto mt-5 rounded-full"
            aria-hidden="true"
          />
          <p className="mt-5 text-base sm:text-lg text-[#F1E2D0]/90 max-w-2xl mx-auto leading-relaxed">
            Escolha o procedimento desejado e converse diretamente pelo WhatsApp para agendar na
            clínica ou solicitar atendimento a domicílio.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="w-full max-w-[300px] sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#F3C6A5] text-[#4A3228] text-sm font-semibold hover:bg-[#FFF8F1] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Agendar consulta</span>
            </button>

            <a
              href={CONTACT.whatsappHomeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[300px] sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-[#F3C6A5]/40 bg-white/10 text-[#FFF8F1] text-sm font-semibold hover:border-[#F3C6A5] hover:text-[#F3C6A5] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C6A5]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Atendimento domiciliar</span>
            </a>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#4A3228"
        bottomBg="#FFF8F1"
        flip
        strokeColor="rgba(201, 123, 90, 0.16)"
      />

      {/* FAQ Section + Quick WhatsApp Scheduler */}
      <section id="duvidas" className="bg-[#FFF8F1] text-[#4A3228] pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                  Dúvidas frequentes
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
                  Perguntas comuns{' '}
                  <span className="text-[#C97B5A] italic font-medium">antes de agendar</span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#D9A679] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-base text-[#6C4F43] leading-relaxed text-left">
                Preencha os detalhes abaixo e envie sua mensagem pronta diretamente para o WhatsApp
                da Dra. Jhulia Malta.
              </p>

              {/* Quick Interactive WhatsApp Scheduler Card */}
              <div className="mt-8 bg-white border border-[#C97B5A]/18 rounded-[22px] p-6 space-y-4 shadow-[0_14px_38px_-16px_rgba(74,50,40,0.09)] text-left">
                <h3 className="font-serif text-2xl text-[#4A3228] text-center lg:text-left">
                  Agendamento rápido
                </h3>

                <div>
                  <label
                    htmlFor="care-mode"
                    className="block text-xs font-semibold text-[#4A3228] mb-1.5"
                  >
                    Onde deseja ser atendida(o)?
                  </label>
                  <select
                    id="care-mode"
                    value={careMode}
                    onChange={(e) => setCareMode(e.target.value as 'clinica' | 'domicilio')}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FFF8F1] border border-[#C97B5A]/22 text-sm text-[#4A3228] focus:outline-none focus:border-[#C97B5A]"
                  >
                    <option value="clinica">Agendar na clínica</option>
                    <option value="domicilio">Atendimento domiciliar (Arapiraca/AL)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-semibold text-[#4A3228] mb-1.5"
                  >
                    Seu nome
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ex.: Mariana Souza"
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FFF8F1] border border-[#C97B5A]/22 text-sm text-[#4A3228] placeholder:text-[#6C4F43]/60 focus:outline-none focus:border-[#C97B5A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient-service"
                    className="block text-xs font-semibold text-[#4A3228] mb-1.5"
                  >
                    Qual tratamento você procura?
                  </label>
                  <select
                    id="patient-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FFF8F1] border border-[#C97B5A]/22 text-sm text-[#4A3228] focus:outline-none focus:border-[#C97B5A]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                  <span>Enviar mensagem no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#C97B5A]/15 border-t border-b border-[#C97B5A]/15 text-left">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] py-4 text-left flex items-center justify-between gap-4 text-[#4A3228] hover:text-[#A65C3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A] rounded-sm"
                    >
                      <span className="text-base sm:text-lg font-semibold leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#C97B5A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#6C4F43]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFF8F1"
        bottomBg="#4A3228"
        strokeColor="rgba(217, 166, 121, 0.25)"
      />

      {/* Footer */}
      <footer className="bg-[#4A3228] text-[#FFF8F1] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12 text-left">
            <div className="md:col-span-5">
              <img
                src="/assets/brand/jhulia-logo-trimmed.png"
                alt="Jhulia Malta Fisioterapeuta CREFITO 356954-F"
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain object-left bg-transparent"
              />
              <p className="text-xs uppercase tracking-[0.14em] text-[#F3C6A5] mt-4 tabular-nums">
                {CONTACT.specialty}
              </p>
              <p className="mt-3 text-sm text-[#F1E2D0]/90 leading-relaxed max-w-sm">
                {CONTACT.addressFull}.
              </p>
              <p className="mt-1.5 text-xs text-[#D9A679] tabular-nums">
                {CONTACT.hoursWeek} · {CONTACT.hoursWeekend}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3C6A5] mb-4">
                Navegue
              </p>
              <ul className="space-y-2.5 text-sm text-[#F1E2D0]/85">
                <li>
                  <a href="#tratamentos" className="hover:text-[#F3C6A5] transition-colors">
                    Tratamentos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-[#F3C6A5] transition-colors">
                    Sobre a Dra. Jhulia
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="hover:text-[#F3C6A5] transition-colors">
                    Avaliações no Google
                  </a>
                </li>
                <li>
                  <a href="#duvidas" className="hover:text-[#F3C6A5] transition-colors">
                    Dúvidas frequentes
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3C6A5] mb-4">
                Contato e Redes
              </p>
              <ul className="space-y-3 text-sm text-[#FFF8F1]/90">
                <li>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#F3C6A5] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F3C6A5] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {CONTACT.whatsappFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#F3C6A5] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#E85D75] shrink-0" aria-hidden="true" />
                    <span>{CONTACT.instagramHandle}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-[#F1E2D0]/85">
                  <MapPin className="w-4 h-4 text-[#D9A679] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT.coverage}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F1E2D0]/75 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {CONTACT.name} · CREFITO {CONTACT.crefito}. Todos os
              direitos reservados.
            </p>
            <p className="tabular-nums">
              Google {CONTACT.googleRating} ({CONTACT.googleReviewsCount} avaliações) · Arapiraca/AL
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Quick Action opening Booking Modal */}
      <button
        type="button"
        onClick={() => onOpenBooking()}
        aria-label="Agendar pelo WhatsApp com a Dra. Jhulia Malta"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#4A3228] border border-[#D9A679]/50 text-[#FFF8F1] font-semibold text-sm shadow-lg hover:bg-[#A65C3E] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C6A5] min-h-[48px]"
      >
        <WhatsAppIcon className="w-5 h-5 text-[#F3C6A5]" />
        <span className="hidden sm:inline">Agendar pelo WhatsApp</span>
      </button>
    </>
  );
}
