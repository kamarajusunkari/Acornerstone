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

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-gray-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-heading font-extrabold text-xs text-[#B83A20] bg-[#FBF1EE] px-3 py-1 rounded-full border border-[#F7DFD8]">
            SERVICE {service.num}
          </span>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {service.tag}
          </span>
        </div>

        <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0F1012] mb-2">
          {service.title}
        </h3>
        <p className="text-sm font-semibold text-[#B83A20] mb-4">
          {service.subtitle}
        </p>

        <p className="text-sm text-[#4B4F5E] leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Scope Lists */}
        {service.suitableFor && (
          <div className="mb-6">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
              Suitable For:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.suitableFor.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {service.solutions && (
          <div className="mb-6">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
              Solutions Include:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.solutions.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {service.applications && (
          <div className="mb-6">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
              Application Areas:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.applications.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {service.productApplications && (
          <div className="mb-6">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
              Product Applications:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.productApplications.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {service.repairFocus && (
          <div className="mb-6">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
              Repair &amp; Rehabilitation Scope:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.repairFocus.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Action Footer */}
        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
            <ShieldCheck className="w-4 h-4 text-[#B83A20]" />
            <span>Includes 100% Quality Inspection</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onSelectConsultation(service.title);
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <span>Book Consultation for this Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
