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
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface ContactSectionProps {
  onOpenConsultation: () => void;
}

export default function ContactSection({ onOpenConsultation }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Roof Waterproofing',
    message: ''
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
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
      }
    } catch (error) {
      // Fallback
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Cornerstone! I need expert guidance for waterproofing / construction chemicals on my property.'
  )}`;

  return (
    <section id="contact" className="py-24 bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* High-Impact Call to Action Banner */}
        <div className="bg-gradient-to-r from-[#B83A20] via-[#C84B31] to-[#9E2E16] text-white rounded-3xl p-8 sm:p-14 shadow-2xl mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#F7DFD8] bg-black/20 px-3.5 py-1 rounded-full inline-block mb-4">
              CALL TO ACTION
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Have a Waterproofing or Construction Problem?
            </h2>
            <p className="text-base sm:text-lg text-[#FBF1EE] mb-3">
              Don&apos;t let water damage become an expensive repair.
            </p>
            <p className="text-xs sm:text-sm text-[#F7DFD8] mb-8 leading-relaxed">
              Get expert guidance for your waterproofing, repair, and construction chemical requirements.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="bg-white text-[#B83A20] hover:bg-[#FDF9F6] font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Get a Free Consultation
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="bg-black/30 hover:bg-black/50 text-white border border-white/30 font-bold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now: {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Us Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Card */}
          <div className="lg:col-span-5 bg-[#17181C] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#B83A20]/25 rounded-full blur-2xl" />

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EEB5A5] bg-white/10 px-3 py-1 rounded-full inline-block mb-4">
                CONTACT US
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-2">
                Let&apos;s Protect Your Property
              </h3>
              <p className="text-xs text-gray-400 mb-8">
                Have a project, leakage problem, or construction chemical requirement? Our team is ready to help you identify the right solution.
              </p>

              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#EEB5A5]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Location
                    </span>
                    <span className="text-sm font-bold text-white">{COMPANY_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#EEB5A5]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Phone Number
                    </span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-sm font-bold text-white hover:text-[#EEB5A5]">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#EEB5A5]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Email Address
                    </span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-bold text-white hover:text-[#EEB5A5]">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#EEB5A5]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Working Hours
                    </span>
                    <span className="text-sm font-bold text-white">{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-gray-800">
              <span className="text-[11px] font-bold text-gray-400 block mb-1">Our Core Services:</span>
              <p className="text-xs text-[#EEB5A5] font-semibold leading-relaxed">
                Waterproofing | Construction Chemicals | Repairs | Rehabilitation | Protective Coatings
              </p>
            </div>
          </div>

          {/* Right Direct Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-xl">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] mb-2">
                  Inquiry Registered Successfully!
                </h3>
                <p className="text-sm text-gray-600 max-w-md mb-6">
                  Thank you. Our technical engineer will contact you on {formData.phone} within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-[#B83A20] hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-heading font-extrabold text-xl text-[#0F1012] mb-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Fill in your requirements and we will provide practical, reliable guidance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1.5">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1.5">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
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
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-1.5">
                    Problem or Project Description
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your leakage issue, building age, approximate square footage, or specific chemical requirement..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:border-[#B83A20]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white font-bold text-sm py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all mt-2"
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
