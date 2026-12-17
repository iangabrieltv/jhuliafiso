import { ArrowRight, Star } from 'lucide-react';
import { CONTACT } from '../data/content';
import { CurvedSectionDivider, RotatingSeal, WhatsAppIcon } from './MotionPrimitives';

interface HeroProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative bg-[#FFF8F1] text-[#4A3228] overflow-hidden lg:min-h-[680px] lg:h-[calc(100vh-16px)] lg:max-h-[860px] flex flex-col justify-between"
    >
      {/* Desktop-ONLY Full-Bleed Hero Photo shifted closer toward center-right for seamless integration */}
      <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/aistudio/Woman_posing_for_website_hero_dc3aabfd_4e96406e.jpg"
          alt="Dra. Jhulia Malta, Fisioterapeuta Dermatofuncional em Arapiraca, sorrindo em vestido coral"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[72%_14%] lg:scale-[1.06] lg:origin-[88%_24%] select-none"
        />
        {/* Wide, buttery warm-white blend behind all left-side text with zero visible divider seam */}
        <div
          className="absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#FFF8F1] from-35% via-[#FFF8F1]/88 via-62% to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hero Copy Container sitting strictly over the clean light area */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-26 sm:pt-30 lg:pt-24 lg:pb-20 flex-1 flex flex-col justify-center">
        <div className="max-w-[36rem] xl:max-w-[41rem] mx-auto lg:mx-0 text-center lg:text-left">
          <p className="text-[11px] sm:text-[13px] font-semibold tracking-[0.15em] uppercase text-[#A65C3E] mb-3.5">
            {CONTACT.specialty}
          </p>

          <h1 className="font-serif font-semibold text-[2.5rem] sm:text-[3.45rem] lg:text-[4.25rem] xl:text-[4.75rem] leading-[1.03] tracking-[-0.025em] text-[#4A3228] [text-wrap:balance]">
            Recuperação pós-operatória{' '}
            <span className="text-[#C97B5A] italic font-medium">
              segura, delicada e humanizada.
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.65] text-[#6C4F43] max-w-md lg:max-w-lg mx-auto lg:mx-0">
            <strong className="font-semibold text-[#4A3228]">Dra. Jhulia Malta</strong> une
            técnicas modernas e atendimento personalizado para cuidar de cada detalhe da sua
            recuperação, na clínica e também a domicílio em Arapiraca/AL.
          </p>

          {/* Clean Unboxed CREFITO + Google Main Business Seal */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-medium text-[#4A3228] tabular-nums">
            <span className="inline-flex items-center gap-0.5 text-[#D9A679]" aria-hidden="true">
              <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" />
              <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" />
              <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" />
              <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" />
              <Star className="w-3.5 h-3.5 fill-[#D9A679] text-[#D9A679]" />
            </span>
            <span className="font-semibold">{CONTACT.googleBusinessName}</span>
            <span aria-hidden="true" className="text-[#C97B5A]">·</span>
            <span className="text-[#6C4F43]">CREFITO {CONTACT.crefito}</span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold tracking-wide hover:bg-[#A65C3E] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A] min-h-[48px] shadow-[0_12px_28px_-10px_rgba(74,50,40,0.35)]"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#F3C6A5]" />
              <span>Agendar consulta</span>
            </button>

            <a
              href={CONTACT.whatsappHomeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full border border-[#C97B5A]/35 bg-white text-[#4A3228] text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
            >
              <span>Atendimento domiciliar</span>
              <ArrowRight className="w-4 h-4 text-[#C97B5A]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Rotating Circular Seal positioned neatly above bottom divider */}
        <div className="hidden lg:block absolute lg:right-44 xl:right-[28%] bottom-18">
          <RotatingSeal />
        </div>
      </div>

      {/* Mobile-ONLY (< sm): Full-width portrait positioned cleanly below the light copy block */}
      <div className="sm:hidden relative w-full bg-[#FFF8F1] mt-4 overflow-hidden">
        <img
          src="/assets/aistudio/Generate_vertical_mobile_hero_ve__e6a556da_371da7c4.jpg"
          alt="Dra. Jhulia Malta, Fisioterapeuta Dermatofuncional em Arapiraca"
          referrerPolicy="no-referrer"
          className="w-full h-[430px] object-cover object-[50%_72%] block select-none"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFF8F1] via-[#FFF8F1]/60 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Tablet-ONLY (sm..md): Full-width horizontal hero portrait below the light copy block */}
      <div className="hidden sm:block lg:hidden relative w-full bg-[#FFF8F1] mt-6 overflow-hidden">
        <img
          src="/assets/aistudio/Woman_posing_for_website_hero_dc3aabfd_4e96406e.jpg"
          alt="Dra. Jhulia Malta, Fisioterapeuta Dermatofuncional em Arapiraca"
          referrerPolicy="no-referrer"
          className="w-full aspect-[16/9] max-h-[540px] object-cover object-[76%_14%] block select-none"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFF8F1] via-[#FFF8F1]/55 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Curved Architectural Divider */}
      <div className="absolute -bottom-px inset-x-0 z-10 pointer-events-none">
        <CurvedSectionDivider
          topBg="transparent"
          bottomBg="#FFF8F1"
          strokeColor="rgba(201, 123, 90, 0.16)"
        />
      </div>
    </section>
  );
}
