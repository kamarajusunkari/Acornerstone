'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '@/lib/data';
import { ConsultationSubmission } from '@/lib/types';
import { X, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, Phone } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
}

export default function ConsultationModal({ isOpen, onClose, presetService }: ConsultationModalProps) {
  const [formData, setFormData] = useState<ConsultationSubmission>({
    fullName: '',
    phone: '',
    email: '',
    location: 'Guntur',
    serviceCategory: presetService || 'Roof Waterproofing',
    propertyType: 'Residential',
    problemDescription: '',
    preferredContact: 'WhatsApp'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (presetService) {
      setFormData((prev) => ({ ...prev, serviceCategory: presetService }));
    }
  }, [presetService]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setResult({
          referenceId: data.referenceId,
          whatsappUrl: data.whatsappUrl
        });
      }
    } catch (e) {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-gray-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {result ? (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B83A20] bg-[#FBF1EE] px-3 py-1 rounded-full mb-2">
              BOOKING REFERENCE: {result.referenceId}
            </span>

            <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] mb-2">
              Consultation Scheduled!
            </h3>
            <p className="text-xs text-gray-600 max-w-md mb-6 leading-relaxed">
              Our technical consultant will review your structural requirements and reach out on {formData.phone}. You can also connect immediately on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open in WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setResult(null);
                  onClose();
                }}
                className="w-full py-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FBF1EE] text-[#B83A20] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border border-[#F7DFD8]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Free Technical Audit &amp; Guidance</span>
            </div>

            <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] mb-1">
              Get a Free Consultation
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Our certified engineering team provides on-site moisture mapping, chemical specification, and cost estimations.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98480 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1">
                    Property Type
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                  >
                    <option value="Residential">Residential (Villa/Apartment)</option>
                    <option value="Commercial">Commercial Building/Office</option>
                    <option value="Industrial">Industrial Plant/Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                  >
                    <option value="Roof Waterproofing">Roof Waterproofing</option>
                    <option value="Terrace Waterproofing">Terrace Waterproofing</option>
                    <option value="Bathroom & Toilet Waterproofing">Bathroom &amp; Toilet Waterproofing</option>
                    <option value="Basement Waterproofing">Basement Waterproofing</option>
                    <option value="Construction Chemical Solutions">Construction Chemical Solutions</option>
                    <option value="Concrete Repair & Rehabilitation">Concrete Repair &amp; Rehabilitation</option>
                    <option value="Crack Repair & Leakage Treatment">Crack Repair &amp; Leakage Treatment</option>
                    <option value="Protective Coatings">Protective Coatings</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1">
                  Describe Leakage / Project Details
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g., Water dampness on terrace slab, approx 1500 sq.ft, existing building..."
                  value={formData.problemDescription}
                  onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white font-bold text-xs sm:text-sm py-3.5 rounded-xl shadow-lg shadow-[#B83A20]/25 hover:shadow-xl transition-all"
                >
                  <span>{loading ? 'Processing...' : 'Confirm Free Consultation Request'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
