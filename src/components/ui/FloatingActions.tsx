'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '@/lib/data';
import { MessageSquare, Phone, Calculator, ArrowUp } from 'lucide-react';

interface FloatingActionsProps {
  onOpenConsultation: () => void;
  visible?: boolean;
}

export default function FloatingActions({ onOpenConsultation, visible = false }: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Cornerstone Constructions! I would like to inquire about waterproofing, interiors, or construction services.'
  )}`;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-20 right-4 xl:bottom-6 xl:right-6 z-40 flex flex-col gap-2.5 items-end transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 translate-x-6 pointer-events-none'
      }`}
    >
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-11 h-11 rounded-[10px] bg-white text-[#171717] border border-[#D4AF37]/60 shadow-sm hover:bg-[#FAF6EC] flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4 text-[#B84116]" />
        </button>
      )}

      <a
        href="#estimator"
        aria-label="Cost Estimator"
        className="w-11 h-11 rounded-[10px] bg-white text-[#B84116] border border-[#D4AF37]/70 shadow-sm hover:bg-gradient-to-br hover:from-[#E8C962] hover:to-[#B89026] hover:text-[#171717] flex items-center justify-center transition-all group relative"
      >
        <Calculator className="w-5 h-5" />
        <span className="absolute right-14 bg-white text-[#171717] border border-[#D4AF37]/50 text-xs font-semibold px-3 py-1.5 rounded-[8px] shadow-sm opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Cost Estimator
        </span>
      </a>

      <a
        href={`tel:${COMPANY_INFO.phone}`}
        aria-label="Call Hotline"
        className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[#E8C962] to-[#B89026] text-[#171717] shadow-[0_4px_14px_rgba(212,175,55,0.4)] hover:brightness-105 flex items-center justify-center transition-all group relative"
      >
        <Phone className="w-5 h-5" />
        <span className="absolute right-14 bg-white text-[#171717] border border-[#D4AF37]/50 text-xs font-semibold px-3 py-1.5 rounded-[8px] shadow-sm opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Call Expert
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[#F47721] to-[#B84116] text-white shadow-[0_4px_16px_rgba(212,85,27,0.4)] hover:brightness-105 flex items-center justify-center transition-all group relative"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="absolute right-14 bg-white text-[#171717] border border-[#D4AF37]/50 text-xs font-semibold px-3 py-1.5 rounded-[8px] shadow-sm opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          WhatsApp Instant Chat
        </span>
      </a>
    </div>
  );
}
