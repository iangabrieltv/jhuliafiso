import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const ignoreScrollUntilRef = useRef<number>(0);

  const total = SERVICES.length;
  const current = SERVICES[activeIndex];

  // Preload all treatment images immediately so switching slides is instant with zero delay
  useEffect(() => {
    SERVICES.forEach((service) => {
      const img = new Image();
      img.src = service.image;
    });
  }, []);

  const scrollMobileToIndex = useCallback((idx: number) => {
    const track = mobileTrackRef.current;
    const card = mobileCardRefs.current[idx];
    if (!track || !card) return;
    ignoreScrollUntilRef.current = Date.now() + 200;
    const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % total;
    setDirection(1);
    setActiveIndex(nextIdx);
    scrollMobileToIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + total) % total;
    setDirection(-1);
    setActiveIndex(prevIdx);
    scrollMobileToIndex(prevIdx);
  };

  const handleSelectIndex = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
    scrollMobileToIndex(idx);
  };

  const handleMobileScroll = () => {
    if (Date.now() < ignoreScrollUntilRef.current) return;
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      if (Date.now() < ignoreScrollUntilRef.current) return;
      const track = mobileTrackRef.current;
      if (!track) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      mobileCardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  };

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia('(min-width: 768px)').matches) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, total]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  return (
    <>
      <section
        id="tratamentos"
        className="bg-[#FFF8F1] text-[#4A3228] pt-12 pb-14 lg:pt-16 lg:pb-16 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A65C3E]">
              Tratamentos e especialidades
            </p>
            <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.08] tracking-[-0.02em] text-[#4A3228] mt-2.5 [text-wrap:balance]">
              Como a{' '}
              <span className="text-[#C97B5A] italic font-medium">Dra. Jhulia cuida de você</span>
            </h2>
            <div
              className="w-12 h-[2px] bg-[#D9A679] mx-auto mt-4 rounded-full"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* MOBILE (< md): Horizontal Scroll + Snap Center */}
        <div
          className="md:hidden mt-8"
          aria-roledescription="carrossel"
          aria-label="Serviços da Dra. Jhulia Malta"
        >
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex items-stretch overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 px-[max(1.25rem,calc((100%-400px)/2))] pb-3"
          >
            {SERVICES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={item.id}
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el;
                  }}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: isActive ? 1 : 0.96,
                          opacity: isActive ? 1 : 0.85,
                        }
                  }
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="snap-center snap-always shrink-0 w-[calc(100vw-2.5rem)] max-w-[400px] h-[535px] bg-white rounded-[24px] border border-[#C97B5A]/15 shadow-[0_18px_44px_-18px_rgba(74,50,40,0.12)] overflow-hidden flex flex-col text-left"
                >
                  <div className="h-52 w-full bg-[#F1E2D0] shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-[50%_18%] block"
                    />
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between min-h-0">
                    <div className="overflow-hidden">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A65C3E]">
                        {item.eyebrow}
                      </p>
                      <h3 className="font-serif font-semibold text-[1.45rem] leading-[1.14] text-[#4A3228] mt-1.5">
                        {item.title}
                      </h3>
                      <div className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#6C4F43]">
                        <p className="line-clamp-3">{item.paragraph1}</p>
                        <p className="line-clamp-3">{item.paragraph2}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#C97B5A]/12 flex flex-col items-center shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(item.title)}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                        <span>Agendar consulta</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* TABLET & DESKTOP (md+): Instant, Snappy Horizontal Card Carousel */}
        <div className="hidden md:block max-w-6xl mx-auto px-6 lg:px-8 mt-10">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-roledescription="carrossel"
            aria-label="Tratamentos da Dra. Jhulia Malta"
          >
            <div className="bg-white rounded-[24px] border border-[#C97B5A]/18 shadow-[0_22px_54px_-18px_rgba(74,50,40,0.12)] overflow-hidden h-[430px] lg:h-[460px] relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: direction * 18 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, x: direction * -18 }
                  }
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-12 items-stretch h-full bg-white"
                >
                  <div className="order-last col-span-5 bg-[#F1E2D0] h-full overflow-hidden">
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_18%] block"
                    />
                  </div>

                  <div className="col-span-7 p-7 lg:p-10 flex flex-col justify-between h-full text-left">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A65C3E]">
                        {current.eyebrow}
                      </p>

                      <h3 className="font-serif font-semibold text-[1.8rem] lg:text-[2.25rem] leading-[1.12] text-[#4A3228] mt-2">
                        {current.title}
                      </h3>

                      <div className="mt-3.5 lg:mt-4 space-y-2.5 lg:space-y-3 text-sm lg:text-[15px] leading-relaxed text-[#6C4F43]">
                        <p>{current.paragraph1}</p>
                        <p>{current.paragraph2}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 lg:pt-5 border-t border-[#C97B5A]/12 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(current.title)}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
                        <span>Agendar consulta</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation Arrows & Slide Dots */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Tratamento anterior"
            className="w-11 h-11 rounded-full border border-[#C97B5A]/25 bg-white text-[#4A3228] flex items-center justify-center hover:bg-[#4A3228] hover:text-[#FFF8F1] hover:border-[#4A3228] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2" aria-label="Indicador de tratamento">
            {SERVICES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                onClick={() => handleSelectIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#C97B5A]'
                    : 'w-2 bg-[#C97B5A]/30 hover:bg-[#C97B5A]/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo tratamento"
            className="w-11 h-11 rounded-full border border-[#C97B5A]/25 bg-white text-[#4A3228] flex items-center justify-center hover:bg-[#4A3228] hover:text-[#FFF8F1] hover:border-[#4A3228] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Centered Editorial Closing Phrase */}
        <div className="mt-7 max-w-2xl mx-auto px-5 sm:px-8 text-center">
          <p className="font-serif italic text-lg sm:text-xl text-[#4A3228]/85 leading-relaxed">
            “Drenagem linfática manual, laserterapia, mobilização tecidual, taping e exercícios
            específicos, sempre integrados em um cuidado pensado para você.”
          </p>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFF8F1"
        bottomBg="#FFFFFF"
        flip
        strokeColor="rgba(201, 123, 90, 0.16)"
      />
    </>
  );
}
