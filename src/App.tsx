import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PainAndPhilosophy } from './components/PainAndPhilosophy';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { CareAndProcessSection } from './components/CareAndProcessSection';
import { ConversionFaqFooter } from './components/ConversionFaqFooter';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceTitle?: string) => {
    setBookingService(serviceTitle);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F1] text-[#4A3228]">
      <Navbar onOpenBooking={handleOpenBooking} />
      <main id="conteudo-principal">
        <Hero onOpenBooking={handleOpenBooking} />
        <PainAndPhilosophy onOpenBooking={handleOpenBooking} />
        <ServicesSection onOpenBooking={handleOpenBooking} />
        <AboutSection onOpenBooking={handleOpenBooking} />
        <GoogleReviewsSection />
        <CareAndProcessSection onOpenBooking={handleOpenBooking} />
        <ConversionFaqFooter onOpenBooking={handleOpenBooking} />
      </main>
      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
