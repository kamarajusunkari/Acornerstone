'use client';

import React, { useState } from 'react';
import { PROCESS_STEPS } from '@/lib/data';
import { ClipboardCheck, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Our Systematic Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            From Problem Identification to Protection
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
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
                className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#B83A20] text-white border-[#B83A20] shadow-lg shadow-[#B83A20]/25 scale-[1.02]'
                    : 'bg-[#F8F9FA] text-[#0F1012] border-gray-200 hover:border-[#B83A20] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-heading font-extrabold text-sm px-2 py-0.5 rounded-md ${
                        isActive ? 'bg-white text-[#B83A20]' : 'bg-gray-200 text-[#0F1012]'
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>
                  <h3 className={`font-heading font-bold text-xs sm:text-sm leading-snug mb-1 ${isActive ? 'text-white' : 'text-[#0F1012]'}`}>
                    {step.title}
                  </h3>
                </div>
                <span className={`text-[10px] mt-2 line-clamp-2 ${isActive ? 'text-[#F7DFD8]' : 'text-gray-500'}`}>
                  {step.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Callout */}
        <div className="bg-[#17181C] text-white rounded-3xl p-8 border border-gray-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#B83A20] text-white font-heading font-extrabold text-xl flex items-center justify-center shrink-0 shadow-md">
              {PROCESS_STEPS[activeStepIndex].step}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EEB5A5]">
                  Step {PROCESS_STEPS[activeStepIndex].step} Deep Dive
                </span>
                <span className="w-1 h-1 rounded-full bg-gray-500" />
                <span className="text-xs text-gray-400">Standard Operating Protocol</span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
                {PROCESS_STEPS[activeStepIndex].title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mb-3">
                {PROCESS_STEPS[activeStepIndex].description}
              </p>
              <div className="inline-flex items-center gap-2 bg-white/10 text-[#EEB5A5] text-xs font-bold px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Key Deliverable: {PROCESS_STEPS[activeStepIndex].keyDeliverable}</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setActiveStepIndex((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))}
              className="px-4 py-2 rounded-xl bg-[#B83A20] hover:bg-[#9E2E16] text-xs font-bold text-white transition-colors flex items-center gap-1"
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
