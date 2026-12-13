'use client';

import React, { useState } from 'react';
import { COMPANY_INFO } from '@/lib/data';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ContactSectionProps {
  onOpenConsultation: () => void;
  defaultService?: string;
}

export default function ContactSection({ onOpenConsultation, defaultService }: ContactSectionProps) {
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

  const whatsappDirectUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Cornerstone! I need expert guidance for waterproofing, interiors, or construction works.'
  )}`;

  return (
    <section id="contact" className="py-24 bg-[#F5F3EE] border-t border-[#E2DFD7] relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Shaded Luxury CTA Banner */}
        <div className="bg-gradient-to-br from-[#231F1D] via-[#171717] to-[#2B211B] text-white rounded-[12px] p-8 sm:p-14 border border-[#D4AF37]/30 shadow-[0_14px_40px_rgba(23,23,23,0.12)] mb-12">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] block mb-4">
              Schedule a Consultation
            </span>
            <h2 className="text-3xl sm:text-[42px] font-semibold text-white mb-4 leading-[1.15]">
              Have a Waterproofing, Interior, or Civil Requirement?
            </h2>
            <p className="text-base sm:text-lg text-[#EAE8E3] mb-8 leading-relaxed">
              Speak directly with our engineering and design team for site inspections, moisture audits, and itemized project estimates.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] px-7 py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(212,85,27,0.4)] transition-all"
              >
                Get a Free Consultation
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="bg-white hover:bg-[#FAF6EC] text-[#171717] border border-[#D4AF37] font-semibold text-[15px] px-6 py-3.5 rounded-[10px] flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B84116]" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#E8C962] to-[#C89F2B] hover:brightness-105 text-[#171717] font-semibold text-[15px] px-6 py-3.5 rounded-[10px] flex items-center gap-2 shadow-[0_4px_16px_rgba(212,175,55,0.35)] transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Us Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#231F1D] to-[#171717] text-white rounded-[12px] p-8 sm:p-10 flex flex-col justify-between border border-[#D4AF37]/25 shadow-sm">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] block mb-3">
                Contact Studio
              </span>
              <h3 className="text-2xl sm:text-[26px] font-medium text-white mb-3">
                Built on Trust. Defined by Quality.
              </h3>
              <p className="text-sm text-[#CCCCCC] mb-8 leading-relaxed">
                Reach out to our Guntur team for technical guidance across waterproofing, interiors, and civil construction works.
              </p>

              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[8px] bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#999999] block">
                      Location
                    </span>
                    <span className="text-sm font-medium text-white">{COMPANY_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[8px] bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#999999] block">
                      Phone Number
                    </span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-sm font-medium text-white hover:text-[#D4AF37]">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[8px] bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#999999] block">
                      Email Address
                    </span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-medium text-white hover:text-[#D4AF37]">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[8px] bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#999999] block">
                      Working Hours
                    </span>
                    <span className="text-sm font-medium text-white">{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10">
              <span className="text-xs font-medium text-[#999999] block mb-1">Core Divisions:</span>
              <p className="text-xs text-[#D4AF37] font-medium leading-relaxed">
                Water Proofing &middot; Interior Design &middot; Civil Construction Works
              </p>
            </div>
          </div>

          {/* Right Direct Message Form */}
          <div className="lg:col-span-7 bg-white rounded-[12px] p-8 sm:p-10 border border-[#E2DFD7] shadow-[0_6px_28px_rgba(23,23,23,0.05)]">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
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
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full p-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm font-medium text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37]"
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
      </div>
    </section>
  );
}
