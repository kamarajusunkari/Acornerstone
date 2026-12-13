'use client';

import React from 'react';
import BuildingVisualizer from '@/components/3d/BuildingVisualizer';
import { Shield, ArrowUpRight, PhoneCall, CheckCircle, Sparkles, Building, Award } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] pt-28 pb-16 lg:py-32 flex items-center bg-[#F5F3EE] overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-5 w-fit">
              <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Cornerstone Constructions &amp; Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#171717] leading-[1.08] mb-4">
              Build. Protect. <br />
              <span className="text-[#F47721]">
                Enhance.
              </span>
            </h1>

            <p className="text-lg sm:text-[22px] font-medium text-[#171717] mb-3">
              Complete Waterproofing &amp; Construction Chemical Solutions
            </p>

            <p className="text-base text-[#555555] leading-relaxed mb-6">
              At Cornerstone Constructions &amp; Solutions, we provide reliable waterproofing, construction chemical solutions, repair, restoration, and protective treatment services for residential, commercial, and industrial projects.
            </p>

            <div className="p-3.5 bg-white rounded-[10px] border border-[#E2DFD7] mb-8 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shrink-0 animate-pulse-dot" />
              <p className="text-sm font-medium text-[#171717]">
                &ldquo;Built on Trust. Defined by Quality.&rdquo;
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onOpenConsultation}
                className="flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#d96312] text-white font-semibold text-[15px] px-7 py-3.5 rounded-[10px] transition-colors"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 bg-white text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37] font-semibold text-[15px] px-7 py-3.5 rounded-[10px] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                <span>Talk to Our Experts</span>
              </a>
            </div>

            {/* Trust Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E2DFD7]">
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#171717]">
                  15<span className="text-[#D4AF37]">+</span>
                </div>
                <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                  Years Expertise
                </div>
              </div>

              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#171717]">
                  {COMPANY_INFO.completedProjects}
                </div>
                <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                  Protected Sites
                </div>
              </div>

              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#F47721]">
                  {COMPANY_INFO.leakFreeGuarantee}
                </div>
                <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                  Leak-Free Result
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Visualizer */}
          <div className="lg:col-span-6 flex justify-center">
            <BuildingVisualizer />
          </div>
        </div>
      </div>
    </section>
  );
}
