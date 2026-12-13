'use client';

import React from 'react';
import { ServiceItem } from '@/lib/types';
import { X, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectConsultation: (serviceTitle: string) => void;
}

export default function ServiceDetailModal({ service, onClose, onSelectConsultation }: ServiceDetailModalProps) {
  if (!service) return null;

  const sections = [
    { label: 'Suitable For:', items: service.suitableFor },
    { label: 'Solutions Include:', items: service.solutions },
    { label: 'Application Areas:', items: service.applications },
    { label: 'Product Applications:', items: service.productApplications },
    { label: 'Repair & Rehabilitation Scope:', items: service.repairFocus },
  ].filter((sec) => sec.items && sec.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[12px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-lg border border-[#E2DFD7]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-[8px] bg-[#F5F3EE] hover:bg-[#E2DFD7] flex items-center justify-center text-[#171717] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <span className="font-heading font-semibold text-xs text-[#171717] bg-[#F5F3EE] px-3 py-1 rounded-[8px] border border-[#D4AF37]">
            SERVICE {service.num}
          </span>
          <span className="text-xs font-semibold text-[#555555] uppercase tracking-wider">
            {service.tag}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-semibold text-[#171717] mb-2">
          {service.title}
        </h3>
        <p className="text-sm font-medium text-[#F47721] mb-4">
          {service.subtitle}
        </p>

        <p className="text-base text-[#555555] leading-relaxed mb-6">
          {service.description}
        </p>

        {sections.map((sec) => (
          <div key={sec.label} className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
              {sec.label}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sec.items!.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-[#171717] bg-[#F5F3EE] p-2.5 rounded-[8px] border border-[#E2DFD7]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#555555]">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>Includes 100% Quality Inspection</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onSelectConsultation(service.title);
            }}
            className="flex items-center gap-2 bg-[#171717] hover:bg-[#F47721] text-white text-sm font-semibold px-6 py-3 rounded-[10px] transition-colors"
          >
            <span>Book Consultation for this Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
