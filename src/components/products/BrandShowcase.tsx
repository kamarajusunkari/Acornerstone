'use client';

import React from 'react';
import { PRODUCTS_DATA } from '@/lib/data';
import { CheckCircle2, Shield, Sparkles, ArrowRight, Layers } from 'lucide-react';

interface BrandShowcaseProps {
  onOpenConsultation: (brandName: string) => void;
}

export default function BrandShowcase({ onOpenConsultation }: BrandShowcaseProps) {
  return (
    <section id="products" className="py-12 sm:py-14 bg-white relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Authorized Chemical Partners</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Professional Construction Chemical Solutions
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            We offer solutions from established construction chemical brands for different waterproofing, repair, and protection requirements.
          </p>
        </div>

        {/* 3 Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS_DATA.map((brand) => (
            <div
              key={brand.name}
              className="bg-[#F5F3EE] rounded-[12px] p-8 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                {/* Brand Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#171717] bg-white px-3 py-1 rounded-[8px] border border-[#E2DFD7]">
                    {brand.badge}
                  </span>
                  <div className="w-9 h-9 rounded-[8px] bg-white border border-[#E2DFD7] group-hover:bg-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-2xl font-semibold text-[#171717] mb-1">
                  {brand.name}
                </h3>
                <p className="text-xs font-semibold text-[#F47721] mb-4">
                  {brand.tagline}
                </p>
                <p className="text-sm text-[#555555] leading-relaxed mb-6">
                  {brand.description}
                </p>

                {/* Applications / Solutions */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                    {brand.solutions ? 'Solutions Include:' : 'Applications:'}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {((brand.solutions || brand.applications) ?? []).map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[#171717]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Formulations */}
                <div className="pt-4 border-t border-[#E2DFD7] mb-6">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-[#555555] block mb-2">
                    Featured Product Lines:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.popularSystems.map((sys) => (
                      <span key={sys} className="text-[11px] font-medium bg-white border border-[#E2DFD7] text-[#171717] px-2.5 py-1 rounded-[8px]">
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <button
                onClick={() => onOpenConsultation(`Inquiry for ${brand.name} Chemical Solutions`)}
                className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[#171717] bg-white hover:bg-gradient-to-r hover:from-[#F47721] hover:to-[#B84116] hover:text-white border border-[#D4AF37]/60 hover:border-transparent py-3 rounded-[10px] transition-all"
              >
                <span>Consult with {brand.name} Formulations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
