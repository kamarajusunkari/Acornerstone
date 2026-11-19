'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '@/lib/data';
import { MessageSquare, Phone, Calculator, ArrowUp } from 'lucide-react';

interface FloatingActionsProps {
  onOpenConsultation: () => void;
}

export default function FloatingActions({ onOpenConsultation }: FloatingActionsProps) {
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
    'Hello Cornerstone Constructions! I would like to inquire about waterproofing services.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-gray-700 border border-gray-200 shadow-lg hover:bg-gray-100 flex items-center justify-center transition-all hover:-translate-y-1"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Quick Cost Estimator Trigger */}
      <a
        href="#estimator"
        aria-label="Waterproofing Cost Calculator"
        className="w-12 h-12 rounded-full bg-[#17181C] text-white shadow-xl hover:bg-[#B83A20] flex items-center justify-center transition-all hover:scale-110 group relative"
      >
        <Calculator className="w-5 h-5" />
        <span className="absolute right-14 bg-[#17181C] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Cost Estimator
        </span>
      </a>

      {/* Phone Call Trigger */}
      <a
        href={`tel:${COMPANY_INFO.phone}`}
        aria-label="Call Hotline"
        className="w-12 h-12 rounded-full bg-[#B83A20] text-white shadow-xl hover:bg-[#9E2E16] flex items-center justify-center transition-all hover:scale-110 group relative"
      >
        <Phone className="w-5 h-5" />
        <span className="absolute right-14 bg-[#B83A20] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Call Expert
        </span>
      </a>

      {/* WhatsApp Trigger */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#20BA5A] flex items-center justify-center transition-all hover:scale-110 group relative"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute right-16 bg-[#25D366] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
          WhatsApp Instant Chat
        </span>
      </a>
    </div>
  );
}
