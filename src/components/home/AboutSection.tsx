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
    <section id="about" className="py-12 sm:py-14 bg-white relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>About Us</span>
            </div>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] leading-[1.15] mb-4">
              Your Trusted Partner in Waterproofing &amp; Construction Solutions
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed mb-4">
              Cornerstone Constructions &amp; Solutions is focused on delivering dependable waterproofing and construction chemical solutions that help extend the life of buildings and structures.
            </p>
            <p className="text-base text-[#555555] leading-relaxed mb-6">
              We combine quality products, technical knowledge, and professional application practices to address waterproofing, leakage, repair, and protection requirements across new and existing structures.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white text-[15px] font-semibold px-6 py-3 rounded-[10px] shadow-[0_6px_18px_rgba(212,85,27,0.35)] transition-all"
              >
                <span>Request Site Inspection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Feature Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#F5F3EE] rounded-[12px] p-8 border border-[#E2DFD7] shadow-sm relative overflow-hidden">
              <h3 className="text-[22px] font-medium text-[#171717] mb-4">
                What Sets Cornerstone Apart
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5 p-4 bg-white rounded-[10px] border border-[#E2DFD7]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#171717] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#171717]">Diagnostic-First Methodology</h4>
                    <p className="text-xs sm:text-sm text-[#555555] mt-0.5">We never recommend blind surface coating. We identify the source of hydrostatic pressure, thermal cracks, or plumbing leaks first.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 bg-white rounded-[10px] border border-[#E2DFD7]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#171717] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#171717]">Authorized Chemistry Specifications</h4>
                    <p className="text-xs sm:text-sm text-[#555555] mt-0.5">Direct technical formulations from Dr. Fixit, Fosroc, and MYK Arment for maximum polymer adhesion.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 bg-white rounded-[10px] border border-[#E2DFD7]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#171717] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#171717]">End-to-End Execution &amp; Warranty</h4>
                    <p className="text-xs sm:text-sm text-[#555555] mt-0.5">Full surface preparation, crack V-grooving, multi-layer application, ponding inspection, and written project warranty.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of What We Stand For */}
        <div className="mt-8">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-[28px] font-semibold text-[#171717]">
              What We Stand For
            </h3>
            <p className="text-sm text-[#555555] mt-1">Our four core operational cornerstones</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F5F3EE] rounded-[12px] p-6 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-[8px] bg-white border border-[#E2DFD7] group-hover:bg-[#171717] text-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center mb-5 transition-colors">
                    {iconMap[pillar.icon]}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#171717] bg-white border border-[#E2DFD7] px-2.5 py-0.5 rounded-[8px] mb-2.5 inline-block">
                    {pillar.badge}
                  </span>
                  <h4 className="text-lg font-medium text-[#171717] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-[#555555] leading-relaxed">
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
