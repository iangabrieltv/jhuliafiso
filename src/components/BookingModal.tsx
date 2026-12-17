import React, { useEffect, useState } from 'react';
import { Building2, Home, X } from 'lucide-react';
import { CONTACT, SERVICES, getWhatsAppUrl } from '../data/content';
import { WhatsAppIcon } from './MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialService, onClose }: BookingModalProps) {
  const [selectedService, setSelectedService] = useState(initialService || SERVICES[0].title);
  const [patientName, setPatientName] = useState('');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const namePart = patientName.trim() ? `Meu nome é ${patientName.trim()}. ` : '';

  const clinicUrl = getWhatsAppUrl(
    `Olá, Dra. Jhulia! Gostaria de agendar na clínica para: ${selectedService}. ${namePart}`
  );
  const homeUrl = getWhatsAppUrl(
    `Olá, Dra. Jhulia! Gostaria de agendar atendimento domiciliar para: ${selectedService}. ${namePart}`
  );

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 bg-[#4A3228]/55 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-[26px] bg-[#FFF8F1] border border-[#C97B5A]/25 shadow-[0_24px_60px_-15px_rgba(74,50,40,0.35)] p-6 sm:p-8 text-left relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar opções de agendamento"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#C97B5A]/20 bg-white text-[#4A3228] flex items-center justify-center hover:bg-[#F1E2D0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A65C3E]">
          Agendamento personalizado
        </p>
        <h2
          id="booking-modal-title"
          className="font-serif font-semibold text-2xl sm:text-[1.85rem] leading-tight text-[#4A3228] mt-2 pr-10"
        >
          Escolha o que você deseja agendar
        </h2>
        <p className="mt-2 text-sm text-[#6C4F43] leading-relaxed">
          Selecione o procedimento desejado e escolha entre o atendimento na clínica ou no conforto
          da sua casa.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="modal-service"
              className="block text-xs font-semibold text-[#4A3228] mb-1.5"
            >
              Qual atendimento você procura?
            </label>
            <select
              id="modal-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-[#C97B5A]/25 text-sm text-[#4A3228] focus:outline-none focus:border-[#C97B5A]"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="modal-patient-name"
              className="block text-xs font-semibold text-[#4A3228] mb-1.5"
            >
              Seu nome (opcional)
            </label>
            <input
              id="modal-patient-name"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Ex.: Mariana Souza"
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-[#C97B5A]/25 text-sm text-[#4A3228] placeholder:text-[#6C4F43]/60 focus:outline-none focus:border-[#C97B5A]"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={clinicUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-[#4A3228] text-[#FFF8F1] text-sm font-semibold hover:bg-[#A65C3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <Building2 className="w-4 h-4 text-[#F3C6A5] shrink-0" aria-hidden="true" />
            <span>Agendar na clínica</span>
          </a>

          <a
            href={homeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full border border-[#C97B5A]/35 bg-white text-[#4A3228] text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <Home className="w-4 h-4 text-[#C97B5A] shrink-0" aria-hidden="true" />
            <span>Atendimento domiciliar</span>
          </a>
        </div>

        <p className="mt-4 text-xs text-center text-[#6C4F43] flex items-center justify-center gap-1.5">
          <WhatsAppIcon className="w-3.5 h-3.5 text-[#A65C3E]" />
          <span>Você será direcionada ao WhatsApp {CONTACT.whatsappFormatted}</span>
        </p>
      </div>
    </div>
  );
}
