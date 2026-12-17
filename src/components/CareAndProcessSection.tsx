import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CARE_CARDS } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

const TECHNIQUES_TIMELINE = [
  {
    step: '01',
    title: 'Drenagem linfática manual',
    description:
      'Manobras suaves, delicadas e rítmicas que auxiliam na redução do inchaço e proporcionam conforto e leveza durante a recuperação.',
  },
  {
    step: '02',
    title: 'Laserterapia terapêutica',
    description:
      'Recurso moderno aplicado de forma indolor para apoiar o reparo dos tecidos, o conforto cicatricial e a recuperação pós-operatória.',
  },
  {
    step: '03',
    title: 'Mobilização tecidual e cuidado com cicatriz',
    description:
      'Técnicas específicas para preservar a maleabilidade da pele e dos tecidos, atuando com delicadeza na prevenção e no tratamento de aderências.',
  },
  {
    step: '04',
    title: 'Aplicação de taping pós-operatório',
    description:
      'Bandagens elásticas aplicadas estrategicamente para oferecer suporte tecidual, auxiliar no controle de edemas e trazer mais segurança ao movimento.',
  },
  {
    step: '05',
    title: 'Exercícios específicos e acompanhamento',
    description:
      'Movimentos orientados de acordo com cada fase e liberação médica, favorecendo resultados estéticos e funcionais com total personalização.',
  },
];

interface CareAndProcessSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function CareAndProcessSection({ onOpenBooking }: CareAndProcessSectionProps) {
  const prefersReduced = useReducedMotion();

  const trackScrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const resumeAutoAtRef = useRef(0);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const marqueeItems = [...CARE_CARDS, ...CARE_CARDS];

  useEffect(() => {
    if (prefersReduced) return;
    let rafId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      const el = trackScrollRef.current;

      if (el && !isDraggingRef.current && Date.now() > resumeAutoAtRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += dt * 0.045;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handleTrackScroll = () => {
    const el = trackScrollRef.current;
    if (!el || isDraggingRef.current) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    } else if (el.scrollLeft <= 2) {
      el.scrollLeft += halfWidth;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      resumeAutoAtRef.current = Date.now() + 1800;
      return;
    }
    const el = trackScrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsGrabbing(true);
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackScrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragStartXRef.current;
    el.scrollLeft = dragStartScrollRef.current - delta;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsGrabbing(false);
    resumeAutoAtRef.current = Date.now() + 1400;
    const el = trackScrollRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackScrollRef.current;
    if (!el) return;
    resumeAutoAtRef.current = Date.now() + 2000;
    const halfWidth = el.scrollWidth / 2;
    if (dir === -1 && el.scrollLeft < 340 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    }
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section: Diferenciais (Drifting Carousel) */}
      <section className="bg-white text-[#4A3228] pt-12 pb-18 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl mx-auto sm:mx-0 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                Diferenciais do atendimento
              </p>
              <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.15rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
                Técnicas modernas e{' '}
                <span className="text-[#C97B5A] italic font-medium">
                  cuidado pensado em cada detalhe
                </span>
              </h2>
              <div
                className="w-10 h-[2px] bg-[#D9A679] mx-auto sm:mx-0 mt-4 rounded-full"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Deslizar cards para a esquerda"
                className="w-10 h-10 rounded-full border border-[#C97B5A]/25 bg-[#FFF8F1] text-[#4A3228] flex items-center justify-center hover:bg-[#4A3228] hover:text-[#FFF8F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Deslizar cards para a direita"
                className="w-10 h-10 rounded-full border border-[#C97B5A]/25 bg-[#FFF8F1] text-[#4A3228] flex items-center justify-center hover:bg-[#4A3228] hover:text-[#FFF8F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Scrollable + Draggable + Auto-Gliding Track */}
        <div className="mt-9">
          <div
            ref={trackScrollRef}
            onScroll={handleTrackScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onTouchStart={() => {
              resumeAutoAtRef.current = Date.now() + 2000;
            }}
            onWheel={() => {
              resumeAutoAtRef.current = Date.now() + 1800;
            }}
            className={`flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-8 pb-4 select-none ${
              isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            aria-label="Diferenciais do atendimento da Dra. Jhulia Malta"
          >
            {marqueeItems.map((card, idx) => (
              <article
                key={`${card.title}-${idx}`}
                aria-hidden={idx >= CARE_CARDS.length ? true : undefined}
                className="shrink-0 w-[275px] sm:w-[310px] md:w-[320px] bg-[#FFF8F1] border border-[#C97B5A]/15 rounded-[24px] overflow-hidden flex flex-col shadow-[0_14px_38px_-16px_rgba(74,50,40,0.1)] text-left"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F1E2D0] shrink-0">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-start">
                  <h3 className="font-serif text-2xl text-[#4A3228] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6C4F43]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#F1E2D0"
        strokeColor="rgba(201, 123, 90, 0.16)"
      />

      {/* Section: Técnicas modernas integradas em cada etapa */}
      <section
        id="como-funciona"
        className="bg-[#F1E2D0] text-[#4A3228] pt-12 pb-18 lg:pt-18 lg:pb-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
                  Técnicas e recursos clínicos
                </p>
                <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-3 [text-wrap:balance]">
                  Cuidado completo,{' '}
                  <span className="text-[#C97B5A] italic font-medium">
                    na clínica ou a domicílio
                  </span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#D9A679] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-base leading-[1.68] text-[#6C4F43] text-left">
                Todos os atendimentos são personalizados e combinam técnicas modernas escolhidas
                conforme a fase do seu pós-operatório ou objetivo estético, no Centro Médico Life
                ou no conforto da sua casa com todo o material e suporte necessário.
              </p>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                  <span>Agendar consulta</span>
                </button>
              </div>
            </div>

            {/* Right Column: Vertical Timeline */}
            <div ref={timelineRef} className="lg:col-span-7 relative pl-10 sm:pl-14 text-left">
              <div
                className="absolute left-4 sm:left-5 top-4 bottom-4 w-[2px] bg-[#4A3228]/12 rounded-full"
                aria-hidden="true"
              />
              <motion.div
                style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
                className="origin-top absolute left-4 sm:left-5 top-4 bottom-4 w-[2px] bg-[#C97B5A] rounded-full"
                aria-hidden="true"
              />

              <motion.div
                className="space-y-6"
                initial={prefersReduced ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReduced ? 0 : 0.45,
                      delayChildren: prefersReduced ? 0 : 0.14,
                    },
                  },
                }}
              >
                {TECHNIQUES_TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: idx % 2 === 0 ? -24 : 24 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: {
                                duration: 0.85,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    className="relative"
                  >
                    <span className="absolute -left-10 sm:-left-14 top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#4A3228] border-2 border-[#D9A679] text-[#FFF8F1] text-xs sm:text-sm font-semibold flex items-center justify-center tabular-nums shadow-sm z-10">
                      {item.step}
                    </span>

                    <div className="bg-[#FFF8F1] border border-[#C97B5A]/15 rounded-[20px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(74,50,40,0.09)]">
                      <h3 className="text-[1.0625rem] sm:text-xl font-semibold tracking-tight text-[#4A3228] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] sm:text-base leading-[1.68] text-[#6C4F43]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#F1E2D0"
        bottomBg="#FFFFFF"
        flip
        strokeColor="rgba(201, 123, 90, 0.16)"
      />
    </>
  );
}
