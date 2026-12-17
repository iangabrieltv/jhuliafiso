import { CARE_PROCESS_STEPS, CONTACT, PAIN_BARRIERS } from '../data/content';
import { CurvedSectionDivider, ScrollReveal, WhatsAppIcon } from './MotionPrimitives';

interface PainAndPhilosophyProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function PainAndPhilosophy({ onOpenBooking }: PainAndPhilosophyProps) {
  return (
    <>
      {/* Section 2: Preocupações no Pré e Pós-Operatório + Vertical Portrait Flanking Photos of Jhulia */}
      <section className="relative bg-[#FFF8F1] text-[#4A3228] pt-14 pb-22 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
          {/* Left Flanking Photo of Jhulia (portrait aspect so it never crops harshly) */}
          <ScrollReveal
            direction="left"
            className="hidden xl:block absolute left-4 top-16 w-48 pointer-events-none select-none"
          >
            <div className="-rotate-3 rounded-[20px] overflow-hidden border border-[#C97B5A]/20 shadow-[0_18px_40px_-14px_rgba(74,50,40,0.16)] bg-white p-1.5">
              <img
                src="/assets/aistudio/foto_d6858295.webp"
                alt="Dra. Jhulia Malta sorrindo no consultório em Arapiraca"
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover object-[50%_10%] rounded-[14px]"
              />
            </div>
          </ScrollReveal>

          {/* Right Flanking Photo of Jhulia (portrait aspect so it never crops harshly) */}
          <ScrollReveal
            direction="right"
            className="hidden xl:block absolute right-4 bottom-6 w-48 pointer-events-none select-none"
          >
            <div className="rotate-3 rounded-[20px] overflow-hidden border border-[#C97B5A]/20 shadow-[0_18px_40px_-14px_rgba(74,50,40,0.16)] bg-white p-1.5">
              <img
                src="/assets/aistudio/foto_dela_8b8a0e74.webp"
                alt="Dra. Jhulia Malta, fisioterapeuta dermatofuncional"
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover object-[50%_8%] rounded-[14px]"
              />
            </div>
          </ScrollReveal>

          {/* Centered Statement Header */}
          <ScrollReveal direction="bottom" className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
              Cuidado no pré e pós-operatório
            </p>
            <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.35rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
              O momento após a cirurgia pede{' '}
              <span className="text-[#C97B5A] italic font-medium">
                acolhimento, técnica e precisão.
              </span>
            </h2>
            <div
              className="w-12 h-[2px] bg-[#D9A679] mx-auto mt-5 rounded-full"
              aria-hidden="true"
            />
            <p className="mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.68] text-[#6C4F43] max-w-2xl mx-auto text-center">
              Quem vai realizar ou acabou de passar por uma cirurgia plástica costuma sentir
              insegurança diante do inchaço, da sensibilidade e dos cuidados com a cicatriz.
              Ter acompanhamento especializado faz toda a diferença para atravessar essa fase com
              tranquilidade.
            </p>
          </ScrollReveal>

          {/* 4 Pain Cards Grid */}
          <div className="mt-11 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10 text-left">
            {PAIN_BARRIERS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 0.06}
                className="bg-white border border-[#C97B5A]/15 rounded-[20px] p-6 sm:p-7 hover:border-[#C97B5A]/50 hover:shadow-[0_14px_34px_-12px_rgba(74,50,40,0.12)] transition-all"
              >
                <h3 className="text-base sm:text-lg font-semibold text-[#4A3228] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6C4F43]">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="bottom" delay={0.12} className="mt-10 max-w-xl mx-auto text-center">
            <p className="text-sm sm:text-base text-[#6C4F43] leading-relaxed">
              Uma recuperação bem conduzida respeita o tempo do seu corpo, alia técnicas modernas e
              oferece segurança estética e funcional em cada etapa.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFF8F1"
        bottomBg="#F1E2D0"
        flip
        strokeColor="rgba(201, 123, 90, 0.16)"
      />

      {/* Section 3: Como funciona o atendimento da Dra. Jhulia Malta */}
      <section className="bg-[#F1E2D0] text-[#4A3228] pt-14 pb-18 lg:pt-18 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Vertical Portrait of Jhulia framed cleanly without cropping head/body */}
            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden border border-[#C97B5A]/20 bg-[#FFF8F1] shadow-[0_20px_50px_-18px_rgba(74,50,40,0.18)]">
                <img
                  src="/assets/aistudio/foto_d6858295.webp"
                  alt="Dra. Jhulia Malta, fisioterapeuta dermatofuncional em Arapiraca"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover object-[50%_10%]"
                />
              </div>
            </div>

            {/* Right: Copy + Vertical 1-2-3-4 Timeline + CTA */}
            <div className="lg:col-span-7">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                  Como funciona o atendimento
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
                  Atendimento personalizado,{' '}
                  <span className="text-[#C97B5A] italic font-medium">
                    do primeiro contato à alta.
                  </span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#D9A679] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <div className="text-left">
                <p className="mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.65] text-[#6C4F43] max-w-2xl">
                  Cada corpo responde de um jeito após a cirurgia ou no cuidado estético. Por isso,
                  todo atendimento é construído sob medida, unindo escuta atenta, avaliação clínica
                  e recursos modernos escolhidos para o seu momento.
                </p>

                {/* Vertical 1-2-3-4 Timeline */}
                <div className="mt-7 relative pl-9 space-y-5">
                  <div
                    className="absolute left-3.5 top-3 bottom-3 w-[1.5px] bg-[#C97B5A]/45"
                    aria-hidden="true"
                  />
                  {CARE_PROCESS_STEPS.map((item) => (
                    <div key={item.step} className="relative">
                      <span className="absolute -left-9 top-0.5 w-7 h-7 rounded-full bg-[#4A3228] text-[#FFF8F1] text-xs font-semibold flex items-center justify-center tabular-nums shadow-sm">
                        {Number(item.step)}
                      </span>
                      <h3 className="text-base font-semibold text-[#4A3228]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#6C4F43]">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                  <span>Agendar consulta</span>
                </button>
                <a
                  href={CONTACT.whatsappHomeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#C97B5A]/35 bg-[#FFF8F1] text-[#4A3228] text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <span>Atendimento domiciliar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#F1E2D0"
        bottomBg="#FFF8F1"
        strokeColor="rgba(201, 123, 90, 0.16)"
      />
    </>
  );
}
