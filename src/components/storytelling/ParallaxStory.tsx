'use client';

import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Droplets, CheckCircle2, XCircle, ArrowRight, Layers, Sparkles } from 'lucide-react';

export default function ParallaxStory() {
  const [activeTab, setActiveTab] = useState<'unprotected' | 'protected'>('protected');

  return (
    <section id="storytelling" className="py-24 bg-[#FDF9F6] border-y border-[#F0E6DE] relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#B83A20_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Storytelling & Scientific Insight</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            The Anatomy of Structural Protection
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            Water is the #1 silent enemy of modern concrete. Discover how unchecked moisture travels through micro-porosity versus how our engineered polymer systems create permanent defense.
          </p>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B83A20]">
                  Comparative Analysis
                </span>
                <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setActiveTab('unprotected')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-md transition-all ${
                      activeTab === 'unprotected'
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Unprotected RCC
                  </button>
                  <button
                    onClick={() => setActiveTab('protected')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-md transition-all ${
                      activeTab === 'protected'
                        ? 'bg-[#B83A20] text-white shadow-sm'
                        : 'text-gray-600 hover:text-black'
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
                  <div className="flex items-center gap-3 text-[#B83A20]">
                    <ShieldCheck className="w-6 h-6 shrink-0" />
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
            <div className="bg-[#17181C] text-white p-6 rounded-2xl flex items-center justify-between shadow-xl">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#EEB5A5] font-bold block mb-1">
                  Our Engineering Mantra
                </span>
                <p className="text-sm font-bold text-white">
                  &ldquo;Waterproofing Today. Safety Tomorrow.&rdquo;
                </p>
              </div>
              <a
                href="#estimator"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:shadow-lg hover:shadow-[#B83A20]/30 transition-all shrink-0"
              >
                <span>Calculate Cost</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Visual Breakdown */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#B83A20]" />
                  <h4 className="font-heading font-bold text-base text-[#0F1012]">
                    Engineered Barrier Stack Specification
                  </h4>
                </div>
                <span className="text-xs font-extrabold text-[#B83A20] bg-[#FBF1EE] px-2.5 py-1 rounded-full">
                  Fosroc / Dr. Fixit / MYK Formulations
                </span>
              </div>

              {/* Layer Stacks */}
              <div className="flex flex-col gap-3.5">
                {/* Layer 4 */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#FBF1EE] to-[#F7DFD8] border border-[#EEB5A5] flex items-center justify-between hover:scale-[1.01] transition-transform">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#B83A20] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                      04
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-[#0F1012]">
                        UV-Resistant Aliphatic Top Armor
                      </h5>
                      <p className="text-xs text-[#4B4F5E]">
                        Prevents solar degradation, solar heat buildup & foot traffic wear.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#B83A20] bg-white px-2.5 py-1 rounded-md border border-[#EEB5A5] hidden sm:block">
                    Top Shield
                  </span>
                </div>

                {/* Layer 3 */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#B83A20] to-[#9E2E16] text-white flex items-center justify-between shadow-md hover:scale-[1.01] transition-transform">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-white text-[#B83A20] font-heading font-bold text-xs flex items-center justify-center shrink-0">
                      03
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-white">
                        High-Elasticity Liquid Membrane + Fiber Glass Scrim
                      </h5>
                      <p className="text-xs text-[#F7DFD8]">
                        Seamless monolithic barrier bridging structural hairline fractures up to 2mm.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-white bg-black/25 px-2.5 py-1 rounded-md border border-white/20 hidden sm:block">
                    Core Membrane
                  </span>
                </div>

                {/* Layer 2 */}
                <div className="p-4 rounded-xl bg-gray-100 border border-gray-300 flex items-center justify-between hover:scale-[1.01] transition-transform">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#17181C] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                      02
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-[#0F1012]">
                        Hydrophobic Penetrating Primer Seal
                      </h5>
                      <p className="text-xs text-gray-600">
                        Crystallizes within concrete pores to prevent negative hydrostatic moisture.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-gray-700 bg-white px-2.5 py-1 rounded-md border border-gray-300 hidden sm:block">
                    Pore Lock
                  </span>
                </div>

                {/* Layer 1 */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between hover:scale-[1.01] transition-transform">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-gray-300 text-gray-800 font-heading font-bold text-xs flex items-center justify-center shrink-0">
                      01
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-[#0F1012]">
                        V-Grooved Polyurethane Sealant & Structural Concrete Substrate
                      </h5>
                      <p className="text-xs text-gray-500">
                        Diamond-grooved crack injection and sound reinforced slab base.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-gray-500 bg-white px-2.5 py-1 rounded-md border border-gray-200 hidden sm:block">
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
