import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
];

interface NavbarProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const offset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', href);
  };

  return (
    <header className="fixed top-2 sm:top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-2 focus:left-6 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#4A3228] focus:text-[#FFF8F1] focus:rounded-md focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Translucent Warm Header Bar */}
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] rounded-2xl sm:rounded-full flex items-center justify-between gap-4 sm:gap-8 transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? 'bg-[#FFF8F1]/96 border border-[#C97B5A]/22 shadow-[0_12px_34px_-12px_rgba(74,50,40,0.16)]'
            : 'bg-[#FFF8F1]/90 border border-white/80 shadow-[0_8px_24px_-12px_rgba(74,50,40,0.12)]'
        }`}
      >
        {/* Zone 1: Trimmed Transparent Logo (no background box, larger and legible) */}
        <a
          href="#inicio"
          onClick={(e) => handleAnchorClick(e, '#inicio')}
          className="inline-flex items-center shrink-0 bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A] rounded-sm"
        >
          <img
            src="/assets/brand/jhulia-logo-trimmed.png"
            alt="Jhulia Malta Fisioterapeuta CREFITO 356954-F"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-12 w-auto object-contain shrink-0 bg-transparent"
          />
        </a>

        {/* Zone 2: Single-line Glass Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#4A3228]/90"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="relative py-1 hover:text-[#A65C3E] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#C97B5A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A3228] text-[#FFF8F1] text-xs font-semibold tracking-wide hover:bg-[#A65C3E] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A] shadow-sm min-h-[40px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
            <span>Agendar consulta</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#C97B5A]/25 bg-white/80 backdrop-blur-sm text-[#4A3228] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Floating Translucent Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2 rounded-2xl bg-[#FFF8F1]/98 backdrop-blur-xl border border-[#C97B5A]/20 px-5 py-5 space-y-2 shadow-[0_18px_40px_-14px_rgba(74,50,40,0.2)]">
          <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#4A3228] hover:text-[#A65C3E] border-b border-[#C97B5A]/12 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#F3C6A5]" />
              <span>Agendar consulta</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
