'use client';

import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Droplets, CheckCircle2, XCircle, ArrowRight, Layers, Sparkles } from 'lucide-react';

export default function ParallaxStory() {
  const [activeTab, setActiveTab] = useState<'unprotected' | 'protected'>('protected');

  return (
    <section id="storytelling" className="py-12 sm:py-14 bg-white border-y border-[#E2DFD7] relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Storytelling &amp; Scientific Insight</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            The Anatomy of Structural Protection
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Water is the #1 silent enemy of modern concrete. Discover how unchecked moisture travels through micro-porosity versus how our engineered polymer systems create permanent defense.
          </p>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#F5F3EE] p-6 sm:p-8 rounded-[12px] border border-[#E2DFD7] shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Comparative Analysis
                </span>
                <div className="flex items-center gap-1 bg-white border border-[#E2DFD7] p-1 rounded-[8px]">
                  <button
                    onClick={() => setActiveTab('unprotected')}
                    className={`text-xs font-medium px-3 py-1.5 rounded-[6px] transition-colors ${
                      activeTab === 'unprotected'
                        ? 'bg-[#F47721] text-white'
                        : 'text-[#555555] hover:text-[#171717]'
                    }`}
                  >
                    Unprotected RCC
                  </button>
                  <button
                    onClick={() => setActiveTab('protected')}
                    className={`text-xs font-medium px-3 py-1.5 rounded-[6px] transition-colors ${
                      activeTab === 'protected'
                        ? 'bg-[#171717] text-[#D4AF37]'
                        : 'text-[#555555] hover:text-[#171717]'
                    }`}
                  >
                    Cornerstone Defense
                  </button>
                </div>
              </div>

              {activeTab === 'unprotected' ? (
                <div className="flex flex-col gap-4 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-red-600">
                    <AlertTriangle className="w-6 h-6 shrink-0" />
                    <h3 className="font-heading font-bold text-lg text-gray-900">
                      Untreated Concrete Vulnerability
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Concrete is naturally porous with thousands of micro-capillaries. Rainwater and ground moisture seep through, causing internal steel corrosion, carbonation, and dangerous spalling.
                  </p>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-medium text-red-700 bg-red-50 p-2.5 rounded-lg border border-red-100">
                      <XCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>Capillary water suction causing damp stains and peeling paint</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-medium text-red-700 bg-red-50 p-2.5 rounded-lg border border-red-100">
                      <XCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>Rebar rust expansion cracks slab from within</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-medium text-red-700 bg-red-50 p-2.5 rounded-lg border border-red-100">
                      <XCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>Toxic black mold proliferation and poor indoor air quality</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-[#171717]">
                    <ShieldCheck className="w-6 h-6 shrink-0 text-[#D4AF37]" />
                    <h3 className="font-heading font-bold text-lg text-gray-900">
                      4-Layer Monolithic Protection System
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Cornerstone applies multi-tier construction chemical barriers that bond deeply into concrete pores, flexing with thermal movement and sealing against water penetration permanently.
                  </p>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>300%+ Elongation Membrane accommodates thermal slab movement</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>Zero moisture migration into rebar and structural cores</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>Aliphatic UV shielding maintains solar reflectivity & cool roof</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Quote Pill */}
            <div className="bg-[#171717] text-white p-6 rounded-[12px] flex items-center justify-between border border-white/10">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37] font-semibold block mb-1">
                  Our Engineering Mantra
                </span>
                <p className="text-sm font-medium text-white">
                  &ldquo;Built on Trust. Defined by Quality.&rdquo;
                </p>
              </div>
              <a
                href="#estimator"
                className="inline-flex items-center gap-1.5 bg-[#F47721] hover:bg-[#d96312] text-white text-sm font-semibold px-5 py-2.5 rounded-[10px] transition-colors shrink-0"
              >
                <span>Calculate Cost</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Visual Breakdown */}
          <div className="lg:col-span-7">
            <div className="bg-[#F5F3EE] p-6 sm:p-8 rounded-[12px] border border-[#E2DFD7] shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E2DFD7]">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#D4AF37]" />
                  <h4 className="font-heading font-medium text-base text-[#171717]">
                    Engineered Barrier Stack Specification
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#171717] bg-white border border-[#E2DFD7] px-3 py-1 rounded-[8px]">
                  Fosroc / Dr. Fixit / MYK Formulations
                </span>
              </div>

              {/* Layer Stacks */}
              <div className="flex flex-col gap-3.5">
                {/* Layer 4 */}
                <div className="p-4 rounded-[10px] bg-white border border-[#E2DFD7] flex items-center justify-between hover:border-[#D4AF37] transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-[8px] bg-[#D4AF37] text-[#171717] font-heading font-semibold text-xs flex items-center justify-center shrink-0">
                      04
                    </span>
                    <div>
                      <h5 className="text-sm font-semibold text-[#171717]">
                        UV-Resistant Aliphatic Top Armor
                      </h5>
                      <p className="text-xs text-[#555555]">
                        Prevents solar degradation, solar heat buildup &amp; foot traffic wear.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#171717] bg-[#F5F3EE] px-2.5 py-1 rounded-[8px] border border-[#E2DFD7] hidden sm:block">
                    Top Shield
                  </span>
                </div>

                {/* Layer 3 */}
                <div className="p-4 rounded-[10px] bg-[#171717] text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-[8px] bg-[#F47721] text-white font-heading font-semibold text-xs flex items-center justify-center shrink-0">
                      03
                    </span>
                    <div>
                      <h5 className="text-sm font-semibold text-white">
                        High-Elasticity Liquid Membrane + Fiber Glass Scrim
                      </h5>
                      <p className="text-xs text-[#CCCCCC]">
                        Seamless monolithic barrier bridging structural hairline fractures up to 2mm.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#D4AF37] bg-white/10 px-2.5 py-1 rounded-[8px] border border-white/15 hidden sm:block">
                    Core Membrane
                  </span>
                </div>

                {/* Layer 2 */}
                <div className="p-4 rounded-[10px] bg-white border border-[#E2DFD7] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-[8px] bg-[#171717] text-[#D4AF37] font-heading font-semibold text-xs flex items-center justify-center shrink-0">
                      02
                    </span>
                    <div>
                      <h5 className="text-sm font-semibold text-[#171717]">
                        Hydrophobic Penetrating Primer Seal
                      </h5>
                      <p className="text-xs text-[#555555]">
                        Crystallizes within concrete pores to prevent negative hydrostatic moisture.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#555555] bg-[#F5F3EE] px-2.5 py-1 rounded-[8px] border border-[#E2DFD7] hidden sm:block">
                    Pore Lock
                  </span>
                </div>

                {/* Layer 1 */}
                <div className="p-4 rounded-[10px] bg-white border border-[#E2DFD7] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-[8px] bg-[#E2DFD7] text-[#171717] font-heading font-semibold text-xs flex items-center justify-center shrink-0">
                      01
                    </span>
                    <div>
                      <h5 className="text-sm font-semibold text-[#171717]">
                        V-Grooved Polyurethane Sealant &amp; Structural Concrete Substrate
                      </h5>
                      <p className="text-xs text-[#555555]">
                        Diamond-grooved crack injection and sound reinforced slab base.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#555555] bg-[#F5F3EE] px-2.5 py-1 rounded-[8px] border border-[#E2DFD7] hidden sm:block">
                    Substrate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
