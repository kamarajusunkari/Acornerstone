'use client';

import React, { useState } from 'react';
import { PROCESS_STEPS } from '@/lib/data';
import { ClipboardCheck, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const STEP_IMAGES = [
  '/images/waterproofing/moisture-inspection.jpg',
  '/images/waterproofing/moisture-inspection.jpg',
  '/images/waterproofing/shop-showroom.jpg',
  '/images/waterproofing/basement-retaining.jpg',
  '/images/waterproofing/roof-membrane-application.jpg',
  '/images/waterproofing/terrace-cool-roof.jpg',
  '/images/waterproofing/exterior-facade.jpg',
];

export default function ProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const currentStep = PROCESS_STEPS[activeStepIndex];
  const progressPercent = ((activeStepIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <ClipboardCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Our Systematic Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
            From Problem Identification to Protection
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Our 7-step systematic execution guarantees long-lasting waterproofing, leak arrest, and concrete rehabilitation.
          </p>
        </div>

        {/* Unified Architectural Dark Showcase Box with Integrated Steps */}
        <div className="bg-[#171717] text-white rounded-[16px] overflow-hidden border border-white/10 shadow-[0_24px_60px_rgba(23,23,23,0.18)]">
          {/* Top Gold Progress Hairline */}
          <div className="h-1 w-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#D96B27] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Architectural Visual Panel */}
            <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:min-h-[380px] overflow-hidden">
              <img
                src={STEP_IMAGES[activeStepIndex % STEP_IMAGES.length]}
                alt={currentStep.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-black/55 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <span className="text-xs font-semibold tracking-wider text-white uppercase">
                  Phase {currentStep.step} of 0{PROCESS_STEPS.length}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-black/55 backdrop-blur-md border border-white/15 rounded-[10px] p-3.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8C962] block mb-0.5">
                  Standard Operating Protocol
                </span>
                <p className="text-sm font-medium text-white leading-snug">
                  {currentStep.title}
                </p>
              </div>
            </div>

            {/* Right Step Deep Dive & Interactive Numbered Progress Bar */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                {/* Compact Numbered Step Selector Inside the Black Box */}
                <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
                    {PROCESS_STEPS.map((step, idx) => {
                      const isActive = idx === activeStepIndex;
                      const isCompleted = idx < activeStepIndex;
                      return (
                        <button
                          key={step.step}
                          type="button"
                          onClick={() => setActiveStepIndex(idx)}
                          aria-label={`Step ${step.step}: ${step.title}`}
                          title={`Step ${step.step}: ${step.title}`}
                          className={`h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full font-heading text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
                            isActive
                              ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] shadow-sm'
                              : isCompleted
                              ? 'bg-white/15 text-[#E8C962] hover:bg-white/20'
                              : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                          <span>{step.step}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Step Copy */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C962]">
                    Step {currentStep.step} Deep Dive
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-xs text-white/60">Cornerstone Execution QA</span>
                </div>

                <h3 className="text-2xl sm:text-[32px] font-semibold text-white mb-3 leading-tight">
                  {currentStep.title}
                </h3>

                <p className="text-sm sm:text-base text-[#D4D2CD] leading-relaxed max-w-2xl mb-6">
                  {currentStep.description}
                </p>

                <div className="inline-flex items-start sm:items-center gap-2.5 bg-white/[0.06] border border-[#D4AF37]/35 text-[#F5F3EE] text-xs sm:text-sm font-medium px-4 py-3 rounded-[10px]">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    <strong className="text-[#E8C962] font-semibold">Key Deliverable:</strong>{' '}
                    {currentStep.keyDeliverable}
                  </span>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-white/60 hidden sm:inline">
                  Next:{' '}
                  <span className="text-white/90 font-medium">
                    {PROCESS_STEPS[(activeStepIndex + 1) % PROCESS_STEPS.length].step} ·{' '}
                    {PROCESS_STEPS[(activeStepIndex + 1) % PROCESS_STEPS.length].title}
                  </span>
                </span>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
