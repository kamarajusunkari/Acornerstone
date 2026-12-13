'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '@/lib/data';
import { ConsultationSubmission } from '@/lib/types';
import { X, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
}

const SERVICE_OPTIONS = [
  'Roof Waterproofing',
  'Terrace Waterproofing',
  'Bathroom & Toilet Waterproofing',
  'Basement Waterproofing',
  'Construction Chemical Solutions',
  'Crack Repair & Leakage Treatment',
  'Protective Coatings',
  'Full Home Interior Design',
  'Modular Kitchen & Wardrobes',
  'False Ceiling & Lighting',
  'Wall Finishes & Damp-Proof Painting',
  'Flooring, Tiling & Epoxy Grouting',
  'Commercial & Office Fit-Out',
  'Bathroom & Wet-Zone Renovation',
  'Turnkey Residential Construction',
  'Commercial Building Construction',
  'Concrete Repair & Rehabilitation',
  'Foundation & Retaining Wall Works',
  'Industrial Flooring & Screeds',
  'Structural Retrofitting & Strengthening',
];

export default function ConsultationModal({ isOpen, onClose, presetService }: ConsultationModalProps) {
  const [formData, setFormData] = useState<ConsultationSubmission>({
    fullName: '',
    phone: '',
    email: '',
    location: 'Guntur',
    serviceCategory: presetService || 'Roof Waterproofing',
    propertyType: 'Residential',
    problemDescription: '',
    preferredContact: 'WhatsApp',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (presetService) {
      if (SERVICE_OPTIONS.includes(presetService)) {
        setFormData((prev) => ({ ...prev, serviceCategory: presetService }));
      } else {
        setFormData((prev) => ({
          ...prev,
          problemDescription: prev.problemDescription ? prev.problemDescription : presetService,
        }));
      }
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
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setResult({
          referenceId: data.referenceId,
          whatsappUrl: data.whatsappUrl,
        });
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[12px] max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-lg border border-[#E2DFD7]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-[8px] bg-[#F5F3EE] hover:bg-[#E2DFD7] flex items-center justify-center text-[#171717] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {result ? (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-[10px] bg-[#F5F3EE] border border-[#D4AF37] text-[#171717] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-7 h-7 text-[#D4AF37]" />
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717] bg-[#F5F3EE] border border-[#D4AF37] px-3 py-1 rounded-[8px] mb-2">
              BOOKING REFERENCE: {result.referenceId}
            </span>

            <h3 className="text-2xl font-semibold text-[#171717] mb-2">
              Consultation Scheduled
            </h3>
            <p className="text-sm text-[#555555] max-w-md mb-6 leading-relaxed">
              Our technical consultant will review your structural requirements and reach out on {formData.phone}. You can also connect immediately on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] to-[#B84116] hover:brightness-105 text-white font-semibold text-sm py-3 rounded-[10px] shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open in WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setResult(null);
                  onClose();
                }}
                className="w-full py-3 rounded-[10px] bg-white hover:bg-[#FAF6EC] border border-[#D4AF37]/60 text-sm font-semibold text-[#171717] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F5F3EE] text-[#171717] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-[8px] mb-3 border border-[#E2DFD7]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Free Technical Audit &amp; Guidance</span>
            </div>

            <h3 className="text-2xl font-semibold text-[#171717] mb-1">
              Get a Free Consultation
            </h3>
            <p className="text-sm text-[#555555] mb-6">
              Our engineering and interior team provides on-site audits, material specifications, and transparent estimates.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-3 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98480 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1">
                    Property Type
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as ConsultationSubmission['propertyType'] })}
                    className="w-full p-3 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm font-medium text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Residential">Residential (Villa/Apartment)</option>
                    <option value="Commercial">Commercial Building/Office</option>
                    <option value="Industrial">Industrial Plant/Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                    className="w-full p-3 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm font-medium text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <optgroup label="Water Proofing">
                      <option value="Roof Waterproofing">Roof Waterproofing</option>
                      <option value="Terrace Waterproofing">Terrace Waterproofing</option>
                      <option value="Bathroom & Toilet Waterproofing">Bathroom &amp; Toilet Waterproofing</option>
                      <option value="Basement Waterproofing">Basement Waterproofing</option>
                      <option value="Construction Chemical Solutions">Construction Chemical Solutions</option>
                      <option value="Crack Repair & Leakage Treatment">Crack Repair &amp; Leakage Treatment</option>
                      <option value="Protective Coatings">Protective Coatings</option>
                    </optgroup>
                    <optgroup label="Interior">
                      <option value="Full Home Interior Design">Full Home Interior Design</option>
                      <option value="Modular Kitchen & Wardrobes">Modular Kitchen &amp; Wardrobes</option>
                      <option value="False Ceiling & Lighting">False Ceiling &amp; Lighting</option>
                      <option value="Wall Finishes & Damp-Proof Painting">Wall Finishes &amp; Damp-Proof Painting</option>
                      <option value="Flooring, Tiling & Epoxy Grouting">Flooring, Tiling &amp; Epoxy Grouting</option>
                      <option value="Commercial & Office Fit-Out">Commercial &amp; Office Fit-Out</option>
                      <option value="Bathroom & Wet-Zone Renovation">Bathroom &amp; Wet-Zone Renovation</option>
                    </optgroup>
                    <optgroup label="Construction Works">
                      <option value="Turnkey Residential Construction">Turnkey Residential Construction</option>
                      <option value="Commercial Building Construction">Commercial Building Construction</option>
                      <option value="Concrete Repair & Rehabilitation">Concrete Repair &amp; Rehabilitation</option>
                      <option value="Foundation & Retaining Wall Works">Foundation &amp; Retaining Wall Works</option>
                      <option value="Industrial Flooring & Screeds">Industrial Flooring &amp; Screeds</option>
                      <option value="Structural Retrofitting & Strengthening">Structural Retrofitting &amp; Strengthening</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1">
                  Describe Leakage / Project Details
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g., Water dampness on terrace slab, approx 1500 sq.ft, existing building..."
                  value={formData.problemDescription}
                  onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
                  className="w-full p-3 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_18px_rgba(212,85,27,0.35)] transition-all"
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
