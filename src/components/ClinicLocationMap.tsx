import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CONTACT } from '../data/content';

const DESTINATION_QUERY =
  'Centro Médico Life, Av. Deputada Ceci Cunha, 1103, Novo Horizonte, Arapiraca - AL, 57312-675';

const EMBED_MAP_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  DESTINATION_QUERY
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  DESTINATION_QUERY
)}`;

const WAZE_URL = `https://waze.com/ul?q=${encodeURIComponent(DESTINATION_QUERY)}&navigate=yes`;

export function ClinicLocationMap() {
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.addressFull);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="mt-6 bg-white border border-[#C97B5A]/18 rounded-[20px] overflow-hidden shadow-[0_14px_38px_-16px_rgba(74,50,40,0.1)]">
      {/* Eager-loaded Embedded Map so it is already ready when scrolling down */}
      <div className="relative h-[320px] sm:h-[380px] w-full bg-[#F1E2D0] overflow-hidden">
        {!mapLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F1E2D0] text-[#6C4F43] text-xs font-medium pointer-events-none">
            <MapPin className="w-5 h-5 text-[#C97B5A]" aria-hidden="true" />
            <span>Carregando mapa do Centro Médico Life...</span>
          </div>
        )}

        <iframe
          title="Mapa do Centro Médico Life em Arapiraca/AL"
          src={EMBED_MAP_URL}
          loading="eager"
          onLoad={() => setMapLoaded(true)}
          className={`w-full h-full border-0 transition-opacity duration-300 ${
            mapLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />

        <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFF8F1]/95 backdrop-blur-md border border-[#C97B5A]/25 shadow-sm text-xs font-semibold text-[#4A3228]">
          <MapPin className="w-3.5 h-3.5 text-[#C97B5A] shrink-0" aria-hidden="true" />
          <span>Centro Médico Life · Arapiraca/AL</span>
        </div>
      </div>

      {/* Bottom Address & Route Controls */}
      <div className="p-5 sm:px-6 sm:py-4 border-t border-[#C97B5A]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white">
        <div className="text-left">
          <p className="text-sm font-semibold text-[#4A3228]">{CONTACT.addressLine1}</p>
          <p className="text-xs sm:text-sm text-[#6C4F43] mt-0.5">
            {CONTACT.addressLine2}, {CONTACT.addressDistrict}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#C97B5A]/25 bg-[#FFF8F1] text-[#4A3228] text-xs sm:text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#A65C3E]" aria-hidden="true" />
                <span>Endereço copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#C97B5A]" aria-hidden="true" />
                <span>Copiar endereço</span>
              </>
            )}
          </button>

          <a
            href={WAZE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#C97B5A]/25 bg-[#FFF8F1] text-[#4A3228] text-xs sm:text-sm font-semibold hover:border-[#C97B5A] hover:text-[#A65C3E] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <span>Abrir no Waze</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#4A3228] text-[#FFF8F1] text-xs sm:text-sm font-semibold hover:bg-[#A65C3E] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97B5A]"
          >
            <Navigation className="w-4 h-4 text-[#F3C6A5]" aria-hidden="true" />
            <span>Como chegar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
