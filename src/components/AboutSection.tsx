import { CheckCircle2, Instagram, Star } from 'lucide-react';
import { CONTACT, TECHNIQUES } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

interface AboutSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <>
      <section id="sobre" className="bg-white text-[#4A3228] pt-10 pb-18 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Portrait Column using foto sobre mim.png */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[420px] rounded-[24px] overflow-hidden border border-[#C97B5A]/20 bg-[#F1E2D0] shadow-[0_20px_50px_-18px_rgba(74,50,40,0.16)]">
                <img
                  src="/assets/aistudio/foto_sobre_mim_037947cf.png"
                  alt="Dra. Jhulia Malta, Fisioterapeuta Dermatofuncional especializada em pós-operatório em Arapiraca"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-[#FFF8F1]/95 backdrop-blur-md border border-[#C97B5A]/20 px-5 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/assets/brand/jhulia-icon.png"
                      alt=""
                      aria-hidden="true"
                      className="w-8 h-8 object-contain shrink-0"
                    />
                    <div>
                      <p className="font-serif text-xl text-[#4A3228]">{CONTACT.name}</p>
                      <p className="text-xs font-semibold text-[#A65C3E] mt-0.5 tabular-nums">
                        Fisioterapeuta · CREFITO {CONTACT.crefito}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-[#4A3228] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" aria-hidden="true" />
                      <span>{CONTACT.googleRating}</span>
                    </div>
                    <p className="text-[11px] text-[#6C4F43] tabular-nums">
                      {CONTACT.googleReviewsCount} no Google
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                  Sobre a Dra. Jhulia Malta
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.05rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-2.5 [text-wrap:balance]">
                  Jhulia Malta:{' '}
                  <span className="text-[#C97B5A] italic font-medium">
                    recuperação segura, humanizada e personalizada.
                  </span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#D9A679] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#6C4F43] text-left">
                <p>
                  <strong className="font-semibold text-[#4A3228]">
                    Fisioterapeuta Dermatofuncional
                  </strong>{' '}
                  (CREFITO {CONTACT.crefito}) especializada em{' '}
                  <strong className="font-semibold text-[#4A3228]">
                    pós-operatório de cirurgias plásticas
                  </strong>
                  , com foco em proporcionar uma recuperação segura, humanizada e com resultados
                  estéticos e funcionais.
                </p>
                <p>
                  Busca sempre atender com excelência, utilizando técnicas modernas além de{' '}
                  <strong className="font-semibold text-[#4A3228]">
                    drenagem linfática manual, laserterapia, mobilização tecidual, taping e
                    exercícios específicos
                  </strong>
                  , com todos os atendimentos personalizados. Realiza atendimentos em clínica no{' '}
                  <strong className="font-semibold text-[#4A3228]">Centro Médico Life</strong> e
                  também <strong className="font-semibold text-[#4A3228]">a domicílio</strong> (com
                  todo o material e suporte necessário), oferecendo comodidade e cuidado completo
                  aos pacientes em Arapiraca/AL.
                </p>
              </div>

              {/* Verified Clinical Techniques */}
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-left">
                {TECHNIQUES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#4A3228]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C97B5A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <blockquote className="mt-6 py-5 px-6 bg-[#FFF8F1] border border-[#C97B5A]/20 rounded-[18px] text-center lg:text-left">
                <p className="font-serif text-xl sm:text-[1.35rem] text-[#4A3228] leading-snug">
                  “Cada paciente recebe atenção aos mínimos detalhes, com delicadeza, técnica
                  atualizada e conforto completo na clínica ou no próprio lar.”
                </p>
              </blockquote>

              <div className="mt-7 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                  <span>Agendar consulta</span>
                </button>

                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full border border-[#C97B5A]/30 bg-white text-[#4A3228] text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <Instagram className="w-4 h-4 text-[#E85D75] shrink-0" aria-hidden="true" />
                  <span>{CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#F1E2D0"
        strokeColor="rgba(201, 123, 90, 0.16)"
      />
    </>
  );
}
