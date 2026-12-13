'use client';

import React, { useState } from 'react';
import { useConsultation } from '@/components/layout/SiteShell';
import {
  CONSTRUCTION_SERVICES,
  CONSTRUCTION_SPEC_TABS,
  CONSTRUCTION_PROCESS_STEPS,
  CONSTRUCTION_PROJECTS,
  CONSTRUCTION_FAQS,
  ConstructionService,
} from '@/lib/division-data';
import { COMPANY_INFO } from '@/lib/data';
import QualitySafetySection from '@/components/home/QualitySafetySection';
import {
  HardHat,
  ArrowUpRight,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Building2,
  Wrench,
  Layers,
  Factory,
  ShieldAlert,
  Hammer,
  MapPin,
  HelpCircle,
  ChevronDown,
  X,
  ShieldCheck,
} from 'lucide-react';

const constructionIcons: Record<string, React.ReactNode> = {
  'turnkey-civil': <Building2 className="w-5 h-5" />,
  'concrete-rehab': <Wrench className="w-5 h-5" />,
  'foundation-substructure': <Layers className="w-5 h-5" />,
  'industrial-flooring': <Factory className="w-5 h-5" />,
  'structural-retrofitting': <ShieldAlert className="w-5 h-5" />,
  'remodeling-extensions': <Hammer className="w-5 h-5" />,
};

export default function ConstructionPageContent() {
  const { openConsultation } = useConsultation();
  const [selectedService, setSelectedService] = useState<ConstructionService | null>(null);
  const [activeSpecTabId, setActiveSpecTabId] = useState<string>('turnkey');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string>('const-faq-1');

  const [projectType, setProjectType] = useState<'Turnkey Residential' | 'Commercial Complex' | 'Industrial Flooring' | 'Concrete Rehabilitation'>('Turnkey Residential');
  const [builtUpSqFt, setBuiltUpSqFt] = useState<number>(2400);
  const [packageTier, setPackageTier] = useState<'Core Civil' | 'Classic Turnkey' | 'Premium Turnkey'>('Classic Turnkey');
  const [floors, setFloors] = useState<'G' | 'G+1' | 'G+2' | 'G+3+'>('G+1');

  const baseRates: Record<typeof projectType, number> = {
    'Turnkey Residential': 1850,
    'Commercial Complex': 2050,
    'Industrial Flooring': 240,
    'Concrete Rehabilitation': 320,
  };

  const tierFactor: Record<typeof packageTier, number> = {
    'Core Civil': 0.72,
    'Classic Turnkey': 1.0,
    'Premium Turnkey': 1.28,
  };

  const floorFactor: Record<typeof floors, number> = {
    G: 1.0,
    'G+1': 1.04,
    'G+2': 1.08,
    'G+3+': 1.14,
  };

  const isStructuralBuild = projectType === 'Turnkey Residential' || projectType === 'Commercial Complex';
  const effectiveMultiplier = isStructuralBuild ? tierFactor[packageTier] * floorFactor[floors] : 1.0;
  const estMin = Math.round(builtUpSqFt * baseRates[projectType] * effectiveMultiplier);
  const estMax = Math.round(estMin * 1.15);
  const estSteelTons = isStructuralBuild ? ((builtUpSqFt * 3.8) / 1000).toFixed(1) : 'N/A';
  const estCementBags = isStructuralBuild ? Math.round(builtUpSqFt * 0.42) : Math.round(builtUpSqFt * 0.08);
  const estMonths = isStructuralBuild ? Math.max(5, Math.ceil(builtUpSqFt / 450)) : Math.max(1, Math.ceil(builtUpSqFt / 2500));

  const activeSpec = CONSTRUCTION_SPEC_TABS.find((t) => t.id === activeSpecTabId) || CONSTRUCTION_SPEC_TABS[0];

  const filteredProjects =
    projectFilter === 'All'
      ? CONSTRUCTION_PROJECTS
      : CONSTRUCTION_PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <>
      {/* 1. Construction Works Hero */}
      <section className="relative min-h-[88vh] pt-28 pb-16 lg:py-32 flex items-center bg-[#F5F3EE] overflow-hidden">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-5 w-fit">
                <HardHat className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Cornerstone Civil &amp; Structural Engineering</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#171717] leading-[1.08] mb-5">
                Built Solid. <br />
                <span className="text-[#F47721]">Engineered to Last.</span>
              </h1>

              <p className="text-lg sm:text-[22px] font-medium text-[#171717] mb-3">
                Turnkey Building Construction, Concrete Rehabilitation &amp; Industrial Civil Works
              </p>

              <p className="text-base text-[#555555] leading-relaxed mb-7">
                Whether raising a new G+3 residential/commercial RCC structure with integral waterproofing or rescuing spalled beams and industrial floors, Cornerstone delivers IS-code compliant civil execution backed by chemical precision.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  onClick={() => openConsultation('Turnkey Residential Construction')}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] px-7 py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(212,85,27,0.38)] transition-all"
                >
                  <span>Request Site Survey &amp; BOQ</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="#estimator"
                  className="flex items-center justify-center gap-2 bg-white text-[#171717] border border-[#D4AF37]/70 hover:bg-[#FAF6EC] font-semibold text-[15px] px-7 py-3.5 rounded-[10px] shadow-xs transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#D4AF37]" />
                  <span>Calculate Civil Estimate</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E2DFD7]">
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#171717]">
                    IS <span className="text-[#D4AF37]">456</span>
                  </div>
                  <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                    RCC Standards
                  </div>
                </div>
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#171717]">Fe550D</div>
                  <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                    Structural Steel
                  </div>
                </div>
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#F47721]">100%</div>
                  <div className="text-xs font-medium uppercase tracking-wider text-[#555555] mt-0.5">
                    Stage-Wise QA
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#171717] text-white rounded-[12px] p-8 sm:p-10 border border-white/10 shadow-sm">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] bg-white/5 border border-white/10 px-3 py-1 rounded-[8px] inline-block mb-4">
                  Construction + Chemical Synergy
                </span>
                <h2 className="text-2xl sm:text-[32px] font-semibold text-white mb-4 leading-[1.2]">
                  Why Civil Works Need Built-In Structural Protection
                </h2>
                <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed mb-6">
                  From day one of footing concrete to terrace finishing, we embed waterproofing admixtures, anti-corrosion rebar protection, and non-shrink grouts into the structural shell — saving lakhs in future repairs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    'Integral Waterproofing in All RCC',
                    'Cube & Slump Quality Testing',
                    'Fosroc / Dr. Fixit Rehab Systems',
                    'Transparent Milestone Billing',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 bg-white/[0.04] border border-white/10 rounded-[8px] p-3">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-[#EAE8E3]">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#999999] block">Engineering Desk</span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-sm font-medium text-[#D4AF37] hover:text-white flex items-center gap-1.5 mt-0.5">
                      <PhoneCall className="w-3.5 h-3.5" />
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href="#specs"
                    className="inline-flex items-center gap-1.5 bg-[#F47721] hover:bg-[#d96312] text-white text-sm font-semibold px-5 py-2.5 rounded-[10px] transition-colors"
                  >
                    <span>View Technical Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Construction Services Grid */}
      <section id="services" className="py-12 sm:py-14 bg-white border-y border-[#E2DFD7] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Civil &amp; Structural Scope
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Comprehensive Construction &amp; Rehabilitation Works
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Full-cycle execution for new builds, structural concrete repair, industrial floors, and load-bearing retrofits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONSTRUCTION_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-[#F5F3EE] rounded-[12px] p-7 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                <span className="font-heading font-semibold text-3xl text-[#E2DFD7] group-hover:text-[#D4AF37]/40 absolute top-5 right-6 transition-colors select-none">
                  {svc.num}
                </span>

                <div>
                  <div className="w-11 h-11 rounded-[8px] bg-white border border-[#E2DFD7] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center mb-5 transition-colors">
                    {constructionIcons[svc.id] || <Building2 className="w-5 h-5" />}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#171717] bg-white border border-[#E2DFD7] px-2.5 py-1 rounded-[8px] mb-3 inline-block">
                    {svc.tag}
                  </span>
                  <h3 className="text-lg font-medium text-[#171717] mb-2 pr-8">{svc.title}</h3>
                  <p className="text-sm text-[#555555] leading-relaxed mb-5">{svc.description}</p>
                </div>

                <button
                  onClick={() => setSelectedService(svc)}
                  className="inline-flex items-center justify-between text-xs font-semibold text-[#171717] hover:text-[#F47721] pt-3.5 border-t border-[#E2DFD7] w-full transition-colors"
                >
                  <span>Inspect Deliverables &amp; Standards</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Engineering & Material Specification Explorer */}
      <section id="specs" className="py-12 sm:py-14 bg-[#F5F3EE] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Engineering Specifications
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Material Grades, Methods &amp; Quality Standards
            </h2>
          </div>

          <div className="flex sm:justify-center items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 mb-10">
            {CONSTRUCTION_SPEC_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSpecTabId(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                  activeSpecTabId === tab.id
                    ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] shadow-sm'
                    : 'bg-white text-[#555555] border border-[#E2DFD7] hover:border-[#D4AF37]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-[12px] border border-[#E2DFD7] shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider bg-[#F5F3EE] text-[#171717] px-3 py-1 rounded-[8px] border border-[#D4AF37] w-fit">
                {activeSpec.label}
              </span>
              <h3 className="text-2xl sm:text-[26px] font-medium text-[#171717]">
                {activeSpec.headline}
              </h3>
              <p className="text-base text-[#555555] leading-relaxed">{activeSpec.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeSpec.specs.map((sp) => (
                  <div key={sp.label} className="p-4 rounded-[8px] bg-[#F5F3EE] border border-[#E2DFD7]">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#555555] block">
                      {sp.label}
                    </span>
                    <span className="text-sm font-semibold text-[#171717] mt-0.5 block">{sp.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#171717] text-white rounded-[12px] p-6 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] block mb-2">
                  Mandatory QA Checklist
                </span>
                <h4 className="text-xl font-medium text-white mb-5">
                  Site Inspection Protocol
                </h4>
                <div className="flex flex-col gap-3 mb-8">
                  {activeSpec.qualityChecks.map((qc) => (
                    <div key={qc} className="flex items-start gap-3 p-3 rounded-[8px] bg-white/[0.04] border border-white/10">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-[#EAE8E3]">{qc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openConsultation(`Engineering Consultation: ${activeSpec.label}`)}
                className="w-full flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#d96312] text-white font-semibold text-sm py-3.5 rounded-[10px] transition-colors"
              >
                <span>Schedule Structural Engineer Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Construction & BOQ Estimator */}
      <section id="estimator" className="py-12 sm:py-14 bg-white border-y border-[#E2DFD7] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.15em] px-4 py-1.5 rounded-[8px] mb-4">
              <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Instant Civil &amp; BOQ Planner</span>
            </div>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Interactive Construction Works &amp; Cost Estimator
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Configure your project scope, built-up area, and package tier for an indicative civil budget and material volume estimate.
            </p>
          </div>

          <div className="bg-[#F5F3EE] rounded-[12px] border border-[#E2DFD7] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white border-b lg:border-b-0 lg:border-r border-[#E2DFD7] flex flex-col gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                  01. Select Civil Project Type
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Turnkey Residential', 'Commercial Complex', 'Industrial Flooring', 'Concrete Rehabilitation'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`p-3 rounded-[8px] border text-xs font-semibold transition-all text-center ${
                        projectType === type
                          ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent shadow-sm'
                          : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                    02. Built-Up / Treatment Area (Sq. Ft.)
                  </label>
                  <span className="font-heading font-semibold text-xl text-[#171717]">
                    {builtUpSqFt.toLocaleString()} Sq.Ft.
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={100}
                  value={builtUpSqFt}
                  onChange={(e) => setBuiltUpSqFt(Number(e.target.value))}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#555555] mt-1">
                  <span>500 Sq.Ft.</span>
                  <span>10,000 Sq.Ft.</span>
                  <span>20,000 Sq.Ft.</span>
                </div>
              </div>

              {isStructuralBuild && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2.5">
                      03. Execution Package
                    </label>
                    <div className="flex flex-col gap-2">
                      {(['Core Civil', 'Classic Turnkey', 'Premium Turnkey'] as const).map((pkg) => (
                        <button
                          key={pkg}
                          type="button"
                          onClick={() => setPackageTier(pkg)}
                          className={`px-3.5 py-2.5 rounded-[8px] border text-xs font-semibold text-left transition-all ${
                            packageTier === pkg
                              ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026]'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {pkg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2.5">
                      04. Structure Elevation
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['G', 'G+1', 'G+2', 'G+3+'] as const).map((fl) => (
                        <button
                          key={fl}
                          type="button"
                          onClick={() => setFloors(fl)}
                          className={`p-3 rounded-[8px] border text-xs font-semibold transition-all ${
                            floors === fl
                              ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {fl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 bg-gradient-to-br from-[#231F1D] via-[#171717] to-[#2B211B] text-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] block mb-2">
                  Indicative Civil Estimate
                </span>
                <div className="font-heading font-semibold text-3xl sm:text-4xl text-white mb-1">
                  ₹{estMin.toLocaleString('en-IN')} &ndash; ₹{estMax.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-[#CCCCCC] mb-6">
                  {projectType} &middot; {builtUpSqFt.toLocaleString()} Sq.Ft.
                  {isStructuralBuild ? ` (${packageTier}, ${floors})` : ''}
                </p>

                <div className="grid grid-cols-3 gap-2.5 mb-6">
                  <div className="bg-white/[0.04] border border-white/10 rounded-[8px] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#999999] block">Timeline</span>
                    <span className="font-heading font-semibold text-base text-white">{estMonths} Mos</span>
                  </div>
                  <div className="bg-white/[0.04] border border-white/10 rounded-[8px] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#999999] block">Est. Steel</span>
                    <span className="font-heading font-semibold text-base text-white">
                      {estSteelTons === 'N/A' ? 'Per Audit' : `${estSteelTons} T`}
                    </span>
                  </div>
                  <div className="bg-white/[0.04] border border-white/10 rounded-[8px] p-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#999999] block">Cement</span>
                    <span className="font-heading font-semibold text-base text-white">{estCementBags} Bags</span>
                  </div>
                </div>

                <div className="space-y-2.5 mb-8">
                  {[
                    'Integral Waterproofing Admixtures Included',
                    'IS 456 Concrete & Rebar Testing Protocol',
                    'Detailed Itemized BOQ After Drawing Review',
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs text-[#CCCCCC]">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  openConsultation(
                    `Civil Estimate: ${projectType} (${builtUpSqFt} Sq.Ft.${isStructuralBuild ? `, ${packageTier}, ${floors}` : ''}) — Est. ₹${estMin.toLocaleString('en-IN')}–₹${estMax.toLocaleString('en-IN')}`
                  )
                }
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(212,85,27,0.4)] transition-all"
              >
                <span>Request Detailed Engineering BOQ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 6-Stage Civil Execution Timeline */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Stage-Wise Execution
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              6-Stage Civil Construction &amp; QA Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {CONSTRUCTION_PROCESS_STEPS.map((st, idx) => {
              const active = activeStageIdx === idx;
              return (
                <button
                  key={st.step}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`text-left p-5 rounded-[12px] border transition-all flex flex-col justify-between ${
                    active
                      ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FAF0D2] to-[#EFE0B0] text-[#171717] border-[#D4AF37] shadow-sm'
                      : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-heading font-semibold text-[11px] px-2.5 py-1 rounded-[8px] inline-block mb-3 ${
                        active ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white' : 'bg-[#F5F3EE] text-[#171717] border border-[#E2DFD7]'
                      }`}
                    >
                      {st.step}
                    </span>
                    <h3 className="font-heading font-medium text-sm mb-1.5 text-[#171717]">
                      {st.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#555555]">
                      {st.description}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold mt-4 pt-3 border-t border-[#D4AF37]/40 text-[#B84116]">
                    {st.deliverable}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Construction Projects */}
      <section id="projects" className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Civil Portfolio
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Completed Builds, Industrial Floors &amp; Structural Repairs
            </h2>
          </div>

          <div className="flex sm:justify-center items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 mb-10">
            {['All', 'Turnkey Build', 'Concrete Repair', 'Industrial', 'Retrofitting'].map((cat) => (
              <button
                key={cat}
                onClick={() => setProjectFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                  projectFilter === cat
                    ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] shadow-sm'
                    : 'bg-[#F5F3EE] text-[#555555] border border-[#E2DFD7] hover:border-[#D4AF37]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-[#F5F3EE] rounded-[12px] border border-[#E2DFD7] overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-36 bg-[#171717] p-6 text-white flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-[8px]">
                        {proj.category}
                      </span>
                      <span className="text-xs font-semibold text-[#D4AF37]">{proj.areaSqFt.toLocaleString()} Sq.Ft.</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#CCCCCC]">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{proj.location}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-[#171717] mb-3 group-hover:text-[#F47721] transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed mb-3">
                      <strong className="text-[#171717]">Engineering System:</strong> {proj.systemUsed}
                    </p>
                    <p className="text-xs text-[#171717] bg-white border border-[#E2DFD7] rounded-[8px] p-3 font-medium">
                      <strong>Outcome:</strong> {proj.outcome}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#E2DFD7] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#171717] bg-white border border-[#E2DFD7] px-3 py-1 rounded-[8px]">
                    {proj.status}
                  </span>
                  <button
                    onClick={() => openConsultation(`Similar Civil Project: ${proj.title}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F47721] hover:text-[#171717]"
                  >
                    <span>Discuss Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QualitySafetySection onOpenConsultation={() => openConsultation('Turnkey Residential Construction')} />

      {/* 7. Construction FAQs */}
      <section className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-[8px] mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Civil &amp; Structural FAQs</span>
              </div>
              <h2 className="text-3xl sm:text-[38px] font-semibold text-[#171717] mb-3 leading-[1.15]">
                Construction Works Questions
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">
                Everything you need to know about turnkey civil execution, structural concrete repair, and itemized BOQs.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3.5">
              {CONSTRUCTION_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[12px] border transition-colors overflow-hidden ${
                      isOpen ? 'bg-[#F5F3EE] border-[#D4AF37]' : 'bg-white border-[#E2DFD7] hover:border-[#D4AF37]'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                    >
                      <span className="font-heading font-medium text-base sm:text-lg text-[#171717]">{faq.question}</span>
                      <div
                        className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen ? 'bg-gradient-to-br from-[#E8C962] to-[#C89F2B] text-[#171717] rotate-180' : 'bg-[#F5F3EE] text-[#171717]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-[#555555] leading-relaxed">
                        <p className="pt-2 border-t border-[#E2DFD7]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[12px] max-w-xl w-full p-6 sm:p-8 relative shadow-lg border border-[#E2DFD7] max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-[8px] bg-[#F5F3EE] hover:bg-[#E2DFD7] flex items-center justify-center text-[#171717]"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#171717] bg-[#F5F3EE] border border-[#D4AF37] px-3 py-1 rounded-[8px] inline-block mb-3">
              {selectedService.tag}
            </span>
            <h3 className="text-2xl font-semibold text-[#171717] mb-2">{selectedService.title}</h3>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-5">{selectedService.description}</p>

            <div className="p-4 rounded-[10px] bg-[#F5F3EE] border border-[#E2DFD7] mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F47721] block">
                  Compliance Standard
                </span>
                <p className="text-xs font-medium text-[#171717] mt-0.5">{selectedService.standards}</p>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F47721] block">
                  Application Area
                </span>
                <p className="text-xs font-medium text-[#171717] mt-0.5">{selectedService.applicationArea}</p>
              </div>
            </div>

            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
              Key Technical Deliverables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {selectedService.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2 text-xs font-medium text-[#171717] bg-[#F5F3EE] p-2.5 rounded-[8px] border border-[#E2DFD7]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const title = selectedService.title;
                setSelectedService(null);
                openConsultation(title);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_18px_rgba(212,85,27,0.35)] transition-all"
            >
              <span>Request Site Inspection &amp; BOQ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
