'use client';

import React from 'react';
import { CORE_VALUES, COMPANY_INFO } from '@/lib/data';
import { ShieldCheck, HardHat, Compass, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const iconMap: { [key: string]: React.ReactNode } = {
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  HardHat: <HardHat className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
};

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export default function AboutSection({ onOpenConsultation }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
              <span>About Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight leading-tight mb-4">
              Your Trusted Partner in Waterproofing &amp; Construction Solutions
            </h2>
            <p className="text-base text-[#4B4F5E] leading-relaxed mb-4">
              Cornerstone Constructions &amp; Solutions is focused on delivering dependable waterproofing and construction chemical solutions that help extend the life of buildings and structures.
            </p>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
              We combine quality products, technical knowledge, and professional application practices to address waterproofing, leakage, repair, and protection requirements. Whether it is a new construction project or an existing structure requiring rehabilitation, we provide practical solutions based on the condition, application area, and project requirements.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 bg-[#0F1012] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#B83A20] transition-colors"
              >
                <span>Request Site Inspection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Feature Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#F8F9FA] rounded-3xl p-8 border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#B83A20]/10 rounded-full blur-2xl -z-0" />
              
              <h3 className="font-heading font-extrabold text-xl text-[#0F1012] mb-4">
                What Sets Cornerstone Apart
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5 p-3.5 bg-white rounded-xl border border-gray-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF1EE] text-[#B83A20] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1012]">Diagnostic-First Methodology</h4>
                    <p className="text-xs text-[#6B7280]">We never recommend blind surface coating. We identify the source of hydrostatic pressure, thermal cracks, or plumbing leaks first.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 bg-white rounded-xl border border-gray-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF1EE] text-[#B83A20] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1012]">Authorized Chemistry Specifications</h4>
                    <p className="text-xs text-[#6B7280]">Direct technical formulations from Dr. Fixit, Fosroc, and MYK Arment for maximum polymer adhesion.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 bg-white rounded-xl border border-gray-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF1EE] text-[#B83A20] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1012]">End-to-End Execution &amp; Warranty</h4>
                    <p className="text-xs text-[#6B7280]">Full surface preparation, crack V-grooving, multi-layer application, ponding inspection, and written project warranty.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of What We Stand For */}
        <div className="mt-8">
          <div className="text-center mb-10">
            <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] tracking-tight">
              What We Stand For
            </h3>
            <p className="text-sm text-gray-500 mt-1">Our four core operational cornerstones</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#B83A20] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FBF1EE] group-hover:bg-[#B83A20] text-[#B83A20] group-hover:text-white flex items-center justify-center mb-5 transition-colors shadow-xs">
                    {iconMap[pillar.icon]}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B83A20] bg-[#FBF1EE] px-2 py-0.5 rounded-md mb-2 inline-block">
                    {pillar.badge}
                  </span>
                  <h4 className="font-heading font-bold text-lg text-[#0F1012] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
