'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/ui/FloatingActions';
import ContactSection from '@/components/contact/ContactSection';
import ConsultationModal from '@/components/modals/ConsultationModal';

interface ConsultationContextValue {
  openConsultation: (presetService?: string) => void;
}

const ConsultationContext = createContext<ConsultationContextValue>({
  openConsultation: () => {},
});

export function useConsultation() {
  return useContext(ConsultationContext);
}

interface SiteShellProps {
  children: React.ReactNode;
  defaultService?: string;
}

export default function SiteShell({ children, defaultService }: SiteShellProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(defaultService);
  const [isPastHero, setIsPastHero] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const checkPastHero = () => {
      const heroEl = mainRef.current?.querySelector('section');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsPastHero(rect.bottom <= 80);
      } else {
        setIsPastHero(window.scrollY > window.innerHeight * 0.85);
      }
    };

    checkPastHero();
    window.addEventListener('scroll', checkPastHero, { passive: true });
    window.addEventListener('resize', checkPastHero, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkPastHero);
      window.removeEventListener('resize', checkPastHero);
    };
  }, [pathname]);

  const openConsultation = (service?: string) => {
    setPresetService(service || defaultService);
    setModalOpen(true);
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      <div className="min-h-screen bg-[#F5F3EE] text-[#555555] relative selection:bg-[#171717] selection:text-[#D4AF37] flex flex-col">
        <Navbar onOpenConsultation={() => openConsultation()} showMobileBottomBar={isPastHero} />

        <main ref={mainRef} className="flex-1">
          {children}
        </main>

        <ContactSection onOpenConsultation={() => openConsultation()} defaultService={defaultService} />
        <Footer />
        <FloatingActions onOpenConsultation={() => openConsultation()} visible={isPastHero} />

        <ConsultationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          presetService={presetService}
        />
      </div>
    </ConsultationContext.Provider>
  );
}
