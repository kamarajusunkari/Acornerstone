'use client';

import React, { useState } from 'react';
import { SERVICE_DROPDOWN_OPTIONS } from '@/lib/division-data';
import CustomDropdown from '@/components/ui/CustomDropdown';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  onOpenConsultation?: () => void;
  defaultService?: string;
}

export default function ContactSection({ defaultService }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService || 'Roof Waterproofing',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
      }
    } catch {
      // Fallback
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-14 bg-[#F5F3EE] border-t border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto bg-white rounded-[12px] p-6 sm:p-10 border border-[#E2DFD7] shadow-[0_6px_28px_rgba(23,23,23,0.05)]">
          {submitted ? (
            <div className="py-14 text-center flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-[10px] bg-gradient-to-br from-[#FAF6EC] to-[#F2DFA8] text-[#8C6D14] flex items-center justify-center mb-4 border border-[#D4AF37]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-semibold text-[#171717] mb-2">
                Inquiry Registered Successfully
              </h3>
              <p className="text-base text-[#555555] max-w-md mb-6">
                Thank you. Our technical consultant will contact you on {formData.phone} within 2 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm font-semibold text-[#B84116] hover:underline"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <h3 className="text-2xl font-semibold text-[#171717] mb-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-sm text-[#555555]">
                  Share your project details and our specialist team will reach out with practical guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98480 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1.5">
                    Service Required
                  </label>
                  <CustomDropdown
                    value={formData.service}
                    onChange={(val) => setFormData({ ...formData, service: val })}
                    ariaLabel="Service Required"
                    options={SERVICE_DROPDOWN_OPTIONS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-1.5">
                  Problem or Project Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your leakage issue, interior floorplan, or civil construction requirement..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(212,85,27,0.35)] transition-all mt-2"
              >
                <span>{submitting ? 'Submitting Inquiry...' : 'Submit Inquiry & Request Site Call'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
