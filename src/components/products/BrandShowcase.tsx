'use client';

import React from 'react';
import { PRODUCTS_DATA } from '@/lib/data';
import { CheckCircle2, Shield, Sparkles, ArrowRight, Layers } from 'lucide-react';

interface BrandShowcaseProps {
  onOpenConsultation: (brandName: string) => void;
}

export default function BrandShowcase({ onOpenConsultation }: BrandShowcaseProps) {
  return (
    <section id="products" className="py-24 bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>Authorized Chemical Partners</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Professional Construction Chemical Solutions
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            We offer solutions from established construction chemical brands for different waterproofing, repair, and protection requirements.
          </p>
        </div>

        {/* 3 Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS_DATA.map((brand) => (
            <div
              key={brand.name}
              className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md hover:shadow-2xl hover:border-[#B83A20] transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#C84B31] to-[#9E2E16]" />

              <div>
                {/* Brand Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B83A20] bg-[#FBF1EE] px-3 py-1 rounded-full border border-[#F7DFD8]">
                    {brand.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#B83A20] group-hover:text-white flex items-center justify-center transition-colors">
                    <Layers className="w-4 h-4 text-gray-600 group-hover:text-white" />
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] mb-1">
                  {brand.name}
                </h3>
                <p className="text-xs font-bold text-[#B83A20] mb-4">
                  {brand.tagline}
                </p>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-6">
                  {brand.description}
                </p>

                {/* Applications / Solutions */}
                <div className="mb-6">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
                    {brand.solutions ? 'Solutions Include:' : 'Applications:'}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {((brand.solutions || brand.applications) ?? []).map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B83A20] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Formulations */}
                <div className="pt-4 border-t border-gray-100 mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-2">
                    Featured Product Lines:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.popularSystems.map((sys) => (
                      <span key={sys} className="text-[11px] font-semibold bg-gray-100 text-gray-800 px-2.5 py-1 rounded-md">
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <button
                onClick={() => onOpenConsultation(`Inquiry for ${brand.name} Chemical Solutions`)}
                className="w-full flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0F1012] hover:bg-[#B83A20] py-3 rounded-xl transition-colors shadow-xs"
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
