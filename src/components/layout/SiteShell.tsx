'use client';

import React, { createContext, useContext, useState } from 'react';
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

  const openConsultation = (service?: string) => {
    setPresetService(service || defaultService);
    setModalOpen(true);
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      <div className="min-h-screen bg-[#F5F3EE] text-[#555555] relative selection:bg-[#171717] selection:text-[#D4AF37] flex flex-col">
        <Navbar onOpenConsultation={() => openConsultation()} />

        <main className="flex-1">{children}</main>

        <ContactSection onOpenConsultation={() => openConsultation()} defaultService={defaultService} />
        <Footer />
        <FloatingActions onOpenConsultation={() => openConsultation()} />

        <ConsultationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          presetService={presetService}
        />
      </div>
    </ConsultationContext.Provider>
  );
}
