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
    <section className="py-12 sm:py-14 bg-[#F5F3EE] border-t border-[#E2DFD7] relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Quality & Safety Card */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
              <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Quality &amp; Safety</span>
            </div>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Quality Work. Responsible Execution.
            </h2>
            <p className="text-base text-[#555555] leading-relaxed mb-6">
              At Cornerstone, quality and safety are an important part of every project. Our approach is centered on delivering solutions that are practical, reliable, and suitable for the specific application.
            </p>

            {/* Quality Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {QUALITY_FOCUS_POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2.5 p-3.5 bg-white rounded-[8px] border border-[#E2DFD7]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs font-semibold text-[#171717]">{point}</span>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white text-[15px] font-semibold px-7 py-3.5 rounded-[10px] shadow-[0_6px_18px_rgba(212,85,27,0.35)] transition-all"
            >
              <span>Get Certified Protection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Brand Commitment Callout */}
          <div className="lg:col-span-6">
            <div className="bg-[#171717] text-white rounded-[12px] overflow-hidden border border-white/10">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/images/waterproofing/roof-membrane-application.jpg"
                  alt="Cornerstone Certified Waterproofing Application"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/25 to-transparent" />
                <div className="absolute bottom-4 left-6 sm:left-8 inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.16em] px-3.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Our Commitment</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 sm:pt-4">
                <h3 className="text-2xl sm:text-[28px] font-semibold text-white mb-4 leading-snug">
                  &ldquo;We Don&apos;t Just Treat Surfaces. We Help Protect Structures.&rdquo;
                </h3>

              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed mb-4">
                Waterproofing is an important part of building protection. A properly selected and professionally applied system can help reduce water-related damage and improve the durability of a structure.
              </p>

              <p className="text-xs sm:text-sm text-[#999999] leading-relaxed mb-6">
                At Cornerstone Constructions &amp; Solutions, we focus on understanding the problem first and then selecting the appropriate solution.
              </p>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-[#D4AF37] block">Motto:</span>
                  <span className="font-heading font-semibold text-xl text-white">Built on Trust. Defined by Quality.</span>
                </div>
                <div className="w-12 h-12 rounded-[10px] bg-white/5 border border-white/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
