'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Award, Lock, Sparkles } from 'lucide-react';

const QUALITY_FOCUS_POINTS = [
  'Genuine construction chemical products',
  'Proper surface preparation',
  'Correct application procedures',
  'Professional workmanship',
  'Site safety practices',
  'Quality inspection',
  'Technical guidance'
];

interface QualitySafetyProps {
  onOpenConsultation: () => void;
}

export default function QualitySafetySection({ onOpenConsultation }: QualitySafetyProps) {
  return (
    <section className="py-24 bg-[#F8F9FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Quality & Safety Card */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>QUALITY &amp; SAFETY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
              Quality Work. Responsible Execution.
            </h2>
            <p className="text-base text-[#4B4F5E] leading-relaxed mb-6">
              At Cornerstone, quality and safety are an important part of every project. Our approach is centered on delivering solutions that are practical, reliable, and suitable for the specific application.
            </p>

            {/* Quality Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {QUALITY_FOCUS_POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-gray-200 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-[#B83A20] shrink-0" />
                  <span className="text-xs font-bold text-[#0F1012]">{point}</span>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-[#B83A20] hover:bg-[#9E2E16] text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl shadow-md transition-all"
            >
              <span>Get Certified Protection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Brand Commitment Callout */}
          <div className="lg:col-span-6">
            <div className="bg-[#17181C] text-white rounded-3xl p-8 sm:p-10 border border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#B83A20]/25 rounded-full blur-3xl" />

              <div className="inline-flex items-center gap-2 bg-white/10 text-[#EEB5A5] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>OUR COMMITMENT</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-4 leading-tight">
                &ldquo;We Don&apos;t Just Treat Surfaces. We Help Protect Structures.&rdquo;
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                Waterproofing is an important part of building protection. A properly selected and professionally applied system can help reduce water-related damage and improve the durability of a structure.
              </p>

              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                At Cornerstone Constructions &amp; Solutions, we focus on understanding the problem first and then selecting the appropriate solution.
              </p>

              <div className="pt-6 border-t border-gray-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#EEB5A5] block">Motto:</span>
                  <span className="font-heading font-extrabold text-lg text-white">Build Better. Protect Better.</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#B83A20]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
