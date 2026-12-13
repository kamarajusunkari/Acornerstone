'use client';

import React, { useState } from 'react';
import { PROCESS_STEPS } from '@/lib/data';
import { ClipboardCheck, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <ClipboardCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Our Systematic Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            From Problem Identification to Protection
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Our 7-step systematic execution guarantees long-lasting waterproofing, leak arrest, and concrete rehabilitation.
          </p>
        </div>

        {/* 7-Step Interactive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`text-left p-4 rounded-[12px] border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FAF0D2] to-[#EFE0B0] text-[#171717] border-[#D4AF37] shadow-sm'
                    : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-heading font-semibold text-xs px-2.5 py-0.5 rounded-[8px] ${
                        isActive ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white' : 'bg-[#F5F3EE] text-[#171717] border border-[#E2DFD7]'
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-medium text-xs sm:text-sm leading-snug mb-1 text-[#171717]">
                    {step.title}
                  </h3>
                </div>
                <span className="text-[10px] mt-2 line-clamp-2 text-[#555555]">
                  {step.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Callout */}
        <div className="bg-[#171717] text-white rounded-[12px] p-6 sm:p-8 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
            {(() => {
              const stepImages = [
                '/images/waterproofing/moisture-inspection.jpg',
                '/images/waterproofing/moisture-inspection.jpg',
                '/images/waterproofing/shop-showroom.jpg',
                '/images/waterproofing/basement-retaining.jpg',
                '/images/waterproofing/roof-membrane-application.jpg',
                '/images/waterproofing/terrace-cool-roof.jpg',
                '/images/waterproofing/exterior-facade.jpg',
              ];
              return (
                <div className="w-full sm:w-56 h-36 rounded-[10px] overflow-hidden border border-white/15 shrink-0 relative">
                  <img
                    src={stepImages[activeStepIndex % stepImages.length]}
                    alt={PROCESS_STEPS[activeStepIndex].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-[#D4AF37] text-[#171717] font-heading font-semibold text-xs px-2.5 py-0.5 rounded-[6px]">
                    Step {PROCESS_STEPS[activeStepIndex].step}
                  </div>
                </div>
              );
            })()}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Step {PROCESS_STEPS[activeStepIndex].step} Deep Dive
                </span>
                <span className="w-1 h-1 rounded-full bg-[#555555]" />
                <span className="text-xs text-[#999999]">Standard Operating Protocol</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">
                {PROCESS_STEPS[activeStepIndex].title}
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed max-w-2xl mb-3">
                {PROCESS_STEPS[activeStepIndex].description}
              </p>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-[#D4AF37] text-xs font-medium px-3.5 py-1.5 rounded-[8px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Key Deliverable: {PROCESS_STEPS[activeStepIndex].keyDeliverable}</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))}
              className="px-5 py-2.5 rounded-[10px] bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setActiveStepIndex((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))}
              className="px-5 py-2.5 rounded-[10px] bg-[#F47721] hover:bg-[#d96312] text-xs font-semibold text-white transition-colors flex items-center gap-1"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
