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
    <section id="hero" className="relative min-h-[92vh] pt-28 pb-16 lg:py-32 flex items-center bg-white overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-[#FDF9F6] to-white pointer-events-none -z-10" />
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#B83A20]/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Top Brand Pill */}
            <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5 w-fit">
              <Shield className="w-3.5 h-3.5" />
              <span>Cornerstone Constructions & Solutions</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F1012] tracking-tight leading-[1.08] mb-4">
              Build. Protect. <br />
              <span className="text-[#B83A20] relative inline-block">
                Enhance.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#F7DFD8] -z-10" viewBox="0 0 200 12" fill="none">
                  <path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            {/* Tagline Lead */}
            <p className="text-lg sm:text-xl font-bold text-[#17181C] mb-3">
              Complete Waterproofing &amp; Construction Chemical Solutions
            </p>

            {/* Narrative Description */}
            <p className="text-sm sm:text-base text-[#4B4F5E] leading-relaxed mb-6">
              At Cornerstone Constructions &amp; Solutions, we provide reliable waterproofing, construction chemical solutions, repair, restoration, and protective treatment services for residential, commercial, and industrial projects.
            </p>

            <div className="p-3.5 bg-[#F8F9FA] rounded-xl border border-gray-200/80 mb-8 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#B83A20] shrink-0 animate-ping" />
              <p className="text-xs sm:text-sm font-bold text-[#0F1012]">
                &ldquo;Waterproofing Today. Safety Tomorrow.&rdquo;
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onOpenConsultation}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-[#B83A20]/25 hover:shadow-xl hover:shadow-[#B83A20]/35 hover:-translate-y-0.5 transition-all"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 bg-white text-[#0F1012] border-2 border-gray-200 hover:border-[#B83A20] hover:text-[#B83A20] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all"
              >
                <PhoneCall className="w-4 h-4 text-[#B83A20]" />
                <span>Talk to Our Experts</span>
              </a>
            </div>

            {/* Trust Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0F1012]">
                  15<span className="text-[#B83A20]">+</span>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-0.5">
                  Years Expertise
                </div>
              </div>

              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0F1012]">
                  {COMPANY_INFO.completedProjects}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-0.5">
                  Protected Sites
                </div>
              </div>

              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#B83A20]">
                  {COMPANY_INFO.leakFreeGuarantee}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-0.5">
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
