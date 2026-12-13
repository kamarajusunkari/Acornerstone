'use client';

import React, { useEffect, useState } from 'react';
import { useConsultation } from '@/components/layout/SiteShell';
import LeakageInspector from '@/components/diagnostic/LeakageInspector';
import ServicesGrid from '@/components/services/ServicesGrid';
import WaterproofingEstimator from '@/components/calculator/WaterproofingEstimator';
import ProcessTimeline from '@/components/process/ProcessTimeline';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import QualitySafetySection from '@/components/home/QualitySafetySection';
import FAQAccordion from '@/components/faq/FAQAccordion';
import { COMPANY_INFO } from '@/lib/data';
import PartnerBrandLogos from '@/components/ui/PartnerBrandLogos';
import {
  MessageCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CloudRain,
  Droplets,
  Waves,
  Home,
  AlertTriangle,
  ShieldAlert,
  Thermometer,
  Wind,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Calculator,
} from 'lucide-react';

const HERO_SLIDES = [
  {
    src: '/images/waterproofing/terrace-cool-roof.jpg',
    label: 'Elastomeric Terrace & Cool-Roof Systems',
  },
  {
    src: '/images/waterproofing/exterior-facade.jpg',
    label: 'Monsoon-Ready Breathable Facade Coatings',
  },
  {
    src: '/images/waterproofing/basement-retaining.jpg',
    label: 'Crystalline Basement & Retaining Defense',
  },
  {
    src: '/hero%20bannnn.webp',
    label: 'Full-Envelope Structural Waterproofing',
  },
];

const PROTECTION_ENVIRONMENTS = [
  {
    zone: 'Terrace & Flat Roofs',
    title: 'Multi-Layer Elastomeric & Fiber-Mesh Membranes',
    desc: 'Seamless UV-reflective and high-elongation liquid barriers engineered for intense Guntur heat cycles and heavy monsoon ponding.',
    image: '/images/waterproofing/terrace-cool-roof.jpg',
    specs: ['Angle fillet coving', '300%+ crack bridging', '72-hr ponding verified'],
    warranty: 'Up to 10-Yr Warranty',
  },
  {
    zone: 'Bathrooms & Wet Zones',
    title: 'Sunken Slab 2K Flexible Waterproofing',
    desc: 'Non-destructive pressure checking, pipe collar sealing, and dual-coat flexible cementitious membranes beneath every tile layer.',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
    specs: ['Pipe sleeve sealing', 'Epoxy tile grouting', 'Zero lower-floor drip'],
    warranty: 'Zero-Leak Wet Areas',
  },
  {
    zone: 'Basements & Tanks',
    title: 'Hydrostatic & Crystalline Substructure Armor',
    desc: 'Arrest groundwater seepage, construction joint leaks, and overhead/sump tank water loss using PU injection and crystalline slurry.',
    image: '/images/waterproofing/basement-retaining.jpg',
    specs: ['PU resin crack grouting', 'Food-grade tank coat', 'Negative-side barrier'],
    warranty: 'Heavy Substructure Defense',
  },
  {
    zone: 'Exterior Walls & Facades',
    title: 'Weatherproof Breathable Facade Shields',
    desc: 'Prevent wind-driven rain ingress, dampness patches, and exterior paint blistering while preserving masonry breathability.',
    image: '/images/waterproofing/exterior-facade.jpg',
    specs: ['Elastomeric bridging coat', 'Anti-efflorescence primer', 'Silane water repellent'],
    warranty: 'UV & Weather Resistant',
  },
];

export default function WaterproofingOriginalContent() {
  const { openConsultation } = useConsultation();
  const [activeBrandTab, setActiveBrandTab] = useState<'drfixit' | 'fosroc' | 'myk'>('drfixit');
  const [heroIndex, setHeroIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const problems = [
    { icon: CloudRain, title: 'Roof Leakages', desc: 'Water dripping from the ceiling during heavy rains.' },
    { icon: Droplets, title: 'Wall Dampness', desc: 'Ugly wet patches and peeling paint on interior walls.' },
    { icon: Waves, title: 'Bathroom Seepage', desc: 'Leakage from bathroom floors to the room below.' },
    { icon: Home, title: 'Basement Flooding', desc: 'Groundwater entering the basement walls and floor.' },
    { icon: AlertTriangle, title: 'Terrace Cracks', desc: 'Visible cracks on the terrace allowing water ingress.' },
    { icon: ShieldAlert, title: 'Tank Leakages', desc: 'Continuous water loss from underground or overhead tanks.' },
    { icon: Thermometer, title: 'Exterior Peeling', desc: 'Exterior paint blistering due to weather exposure.' },
    { icon: Wind, title: 'Balcony Seepage', desc: 'Water pooling and seeping through balcony tiles.' },
  ];

  const drFixitProducts = [
    { name: 'LW+ (Liquid Waterproofing)', desc: 'Integral waterproofing liquid for concrete and mortar.', category: 'Admixture' },
    { name: 'URP (SBR Latex)', desc: 'Multipurpose SBR latex for waterproofing and repairs.', category: 'Repair & Waterproofing' },
    { name: 'Roofseal', desc: 'Elastomeric liquid applied waterproofing membrane for roofs.', category: 'Roof Coating' },
    { name: 'Pidifin 2K', desc: 'Acrylic cementitious waterproof coating for bathrooms and wet areas.', category: 'Cementitious' },
    { name: 'Raincoat', desc: 'Elastomeric waterproof coating for exterior walls.', category: 'Exterior Coating' },
    { name: 'Bitufix', desc: 'Emulsified bitumen for foundations and retaining walls.', category: 'Bituminous' },
  ];

  const fosrocProducts = [
    { name: 'Brushbond', desc: 'Acrylic polymer modified cementitious waterproofing coating.', category: 'Cementitious' },
    { name: 'Conplast WL', desc: 'Liquid waterproofing admixture for concrete.', category: 'Admixture' },
    { name: 'Nitoproof', desc: 'Liquid applied bituminous waterproofing membrane.', category: 'Bituminous' },
    { name: 'Renderoc', desc: 'High performance concrete repair mortars.', category: 'Repair' },
  ];

  const mykProducts = [
    { name: 'AquArm Coat 2C', desc: 'Two-component flexible cementitious waterproofing slurry.', category: 'Cementitious' },
    { name: 'ArmGrout HSR', desc: 'High-strength non-shrink structural and machinery grout.', category: 'Grouting' },
    { name: 'Latex SBR 45', desc: 'Styrene butadiene polymer bonding and repair admixture.', category: 'Repair & Bonding' },
    { name: 'TileFix Superior', desc: 'Polymer-modified water-resistant tile and stone adhesive.', category: 'Tile & Stone' },
  ];

  const activeProducts =
    activeBrandTab === 'drfixit'
      ? drFixitProducts
      : activeBrandTab === 'fosroc'
      ? fosrocProducts
      : mykProducts;

  const activeBrandLabel =
    activeBrandTab === 'drfixit' ? 'DR. FIXIT' : activeBrandTab === 'fosroc' ? 'FOSROC' : 'MYK ARMENT';

  return (
    <>
      {/* 1. Hero Section with High-Res Architectural Slideshow */}
      <section
        id="hero"
        className="relative min-h-[92vh] lg:min-h-[104vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-10 overflow-hidden bg-[#171717]"
      >
        {/* Slideshow Images */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              idx === heroIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{ backgroundImage: `url('${slide.src}')` }}
          />
        ))}
        {/* Clean Light Mask for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/45 via-[#171717]/30 to-[#171717]/60" />

        <div className="relative z-10 max-w-[1500px] mx-auto w-full text-center mt-8 flex flex-col items-center">
          <div className="w-full lg:w-[78%] mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white/95 text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Cornerstone Waterproofing · Authorized Applicator</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-white mb-6 leading-[1.1]">
              Protecting Your Structures with{' '}
              <span className="text-[#D4AF37]">Advanced Waterproofing</span>
            </h1>
            <p className="mt-2 text-base sm:text-xl text-[#EAE8E3] max-w-3xl mx-auto font-normal leading-relaxed">
              Turn disconnected vulnerabilities into robust, long-lasting defenses. We provide industry-leading solutions to safeguard your buildings against water damage.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5 justify-center">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-white px-8 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-[0_6px_22px_rgba(184,75,29,0.45)] transition-all"
              >
                <Calculator className="w-4 h-4" />
                <span>Get an Estimate</span>
              </a>
              <button
                onClick={() => openConsultation('Roof Waterproofing')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E8C962] to-[#C89F2B] hover:brightness-105 text-[#171717] px-7 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-sm transition-all"
              >
                <span>Request Site Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#problems"
                className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#171717] border border-white/60 px-7 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-sm transition-all"
              >
                <span>Learn More</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="mt-12 pt-8 border-t border-white/20 grid grid-cols-3 gap-6 sm:gap-12 w-full max-w-2xl">
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-white">15+</div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-white/80 mt-0.5">Years Expertise</div>
              </div>
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-[#D4AF37]">
                  {COMPANY_INFO.completedProjects}
                </div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-white/80 mt-0.5">Protected Sites</div>
              </div>
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-3xl text-white">
                  {COMPANY_INFO.leakFreeGuarantee}
                </div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-white/80 mt-0.5">Leak-Free Focus</div>
              </div>
            </div>
          </div>

          {/* Minimal Dots Carousel Indicator */}
          <div className="mt-10 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === heroIndex ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Problems Section (Present Content Preserved) */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] relative" id="problems">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#B84116] uppercase mb-3 block">
              Identify Your Issue
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-5 leading-[1.15]">
              Facing Leakages or Dampness?
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              Water damage can weaken your structure and ruin interiors. Explore the most common problems we solve every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((prob, idx) => (
              <div
                key={idx}
                onClick={() => openConsultation(prob.title)}
                className="bg-gradient-to-b from-white to-[#FAF8F4] rounded-[12px] p-6 border border-[#E2DFD7] hover:border-[#D4AF37] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 bg-[#FAF6EC] border border-[#D4AF37]/40 rounded-[8px] flex items-center justify-center mb-5 text-[#B84116] group-hover:bg-gradient-to-br group-hover:from-[#E8C962] group-hover:to-[#B89026] group-hover:text-[#171717] group-hover:border-transparent transition-all">
                    <prob.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-medium text-[#171717] mb-2">{prob.title}</h3>
                  <p className="text-sm text-[#555555] leading-relaxed">{prob.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E2DFD7]/80 flex items-center justify-between text-xs font-semibold text-[#B84B1D]">
                  <span>Request Inspection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Visual Showcase: Engineered Protection by Zone */}
      <section className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7] relative" id="environments">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] mb-2 block">
                Visual Systems Gallery
              </span>
              <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] leading-[1.15]">
                Complete Protection Across Every Building Zone
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#555555] max-w-md">
              Real-world waterproofing assemblies engineered for roofs, sunken bathrooms, basements, and exterior facades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROTECTION_ENVIRONMENTS.map((env) => (
              <div
                key={env.zone}
                onClick={() => openConsultation(env.zone)}
                className="bg-[#F5F3EE] rounded-[12px] overflow-hidden border border-[#E2DFD7] hover:border-[#D4AF37] shadow-sm transition-all group cursor-pointer flex flex-col"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={env.image}
                    alt={env.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/15 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-sm text-[#171717] px-3 py-1 rounded-full">
                      {env.zone}
                    </span>
                    <span className="text-[11px] font-semibold bg-[#E8C962] text-[#171717] px-3 py-1 rounded-full">
                      {env.warranty}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="text-xl sm:text-2xl font-semibold leading-snug">{env.title}</h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <p className="text-sm text-[#555555] leading-relaxed mb-5">{env.desc}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2DFD7]">
                    <div className="flex flex-wrap gap-2">
                      {env.specs.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1 text-[11px] font-medium bg-white border border-[#E2DFD7] text-[#171717] px-2.5 py-1 rounded-full"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                          {spec}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B84B1D]">
                      <span>Get Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brands & Products Section (Present Content Preserved & Extended) */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] relative border-t border-[#E2DFD7]" id="products">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#B84116] uppercase mb-3 block">
              Authorized Chemical Systems
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-5 leading-[1.15]">
              Our Products for the Above Problems
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              We partner with industry leaders to bring you the most reliable waterproofing chemicals and systems.
            </p>
          </div>

          {/* Tabs Carousel */}
          <div className="flex sm:justify-center items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 mb-12">
            <button
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-8 py-3 rounded-full text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'drfixit'
                  ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Dr. Fixit
            </button>
            <button
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-8 py-3 rounded-full text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'fosroc'
                  ? 'bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white shadow-[0_4px_16px_rgba(184,75,29,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Fosroc
            </button>
            <button
              onClick={() => setActiveBrandTab('myk')}
              className={`px-8 py-3 rounded-full text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'myk'
                  ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              MYK Arment
            </button>
          </div>

          {/* Tab Content */}
          <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((prod) => (
                <div
                  key={prod.name}
                  className="bg-white rounded-[12px] p-6 border border-[#E2DFD7] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:border-[#D4AF37] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 flex flex-col h-full group"
                >
                  <div
                    className={`rounded-[8px] h-32 flex items-center justify-between px-6 mb-6 overflow-hidden border ${
                      activeBrandTab === 'drfixit'
                        ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FAF1D6] to-[#F2DFA8] border-[#D4AF37]/40'
                        : activeBrandTab === 'fosroc'
                        ? 'bg-gradient-to-br from-[#FFF9F5] via-[#FCE8DC] to-[#F6CDB7] border-[#F47721]/35'
                        : 'bg-gradient-to-br from-[#FAF9F6] via-[#F3EFE6] to-[#EAE3D2] border-[#D4AF37]/35'
                    }`}
                  >
                    <span
                      className={`font-heading font-semibold text-xl sm:text-2xl tracking-[0.16em] group-hover:scale-105 transition-transform duration-300 ${
                        activeBrandTab === 'fosroc' ? 'text-[#A83812]' : 'text-[#8C6D14]'
                      }`}
                    >
                      {activeBrandLabel}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center border border-white">
                      <Layers className="w-4 h-4 text-[#171717]" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#B84116] uppercase tracking-wider mb-2">
                    {prod.category}
                  </span>
                  <h3 className="text-xl font-medium text-[#171717] mb-3">{prod.name}</h3>
                  <p className="text-sm text-[#555555] mb-6 flex-grow leading-relaxed">{prod.desc}</p>
                  <button
                    onClick={() => openConsultation(`Enquiry for ${prod.name}`)}
                    className="inline-flex items-center justify-center gap-2 w-full bg-[#FAF8F4] hover:bg-gradient-to-r hover:from-[#D96B27] hover:to-[#B84B1D] hover:text-white hover:border-transparent text-[#171717] border border-[#D4AF37]/60 font-semibold text-sm py-3 rounded-[10px] shadow-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B84116] group-hover:text-current" />
                    <span>Enquire</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center flex flex-col items-center bg-white rounded-[12px] p-8 sm:p-10 border border-[#E2DFD7] shadow-xs max-w-3xl mx-auto">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FAF6EC] to-[#EFE4C4] rounded-[10px] flex items-center justify-center border border-[#D4AF37]/50 mb-5 text-[#8C6D14]">
              <ArrowDown className="w-5 h-5" />
            </div>
            <h4 className="text-xl sm:text-2xl font-semibold text-[#171717] mb-3">
              Need Help Choosing the Right Product?
            </h4>
            <p className="text-base text-[#555555] max-w-lg mx-auto mb-6">
              Tell us about your waterproofing requirement and our team can help you enquire about suitable products.
            </p>
            <button
              onClick={() => openConsultation('Product Recommendation & Site Audit')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-white font-semibold text-sm px-7 py-3 rounded-[10px] shadow-sm transition-all"
            >
              <span>Consult Our Technical Specialist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Interactive Building Health & Leakage Diagnostic */}
      <LeakageInspector onOpenConsultation={(problemTitle) => openConsultation(problemTitle)} />

      {/* 6. Complete 8-Service Waterproofing Scope */}
      <ServicesGrid onOpenConsultation={(serviceTitle) => openConsultation(serviceTitle)} />

      {/* 7. Interactive Waterproofing & Chemical Cost Estimator */}
      <WaterproofingEstimator onOpenConsultation={(details) => openConsultation(details)} />

      {/* 8. 7-Step Systematic Execution & Ponding QA */}
      <ProcessTimeline />

      {/* 9. Completed Waterproofing Projects Visual Portfolio */}
      <ProjectsGallery onOpenConsultation={(projectTitle) => openConsultation(projectTitle)} />

      {/* Trusted Material & Chemical Brand Logos */}
      <section className="py-14 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] block mb-2">
            Authorized Brands &amp; Specifications
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#171717] mb-8">
            Trusted Partners We Work With
          </h3>
          <PartnerBrandLogos />
        </div>
      </section>

      {/* 10. Quality, Safety & Commitment */}
      <QualitySafetySection onOpenConsultation={() => openConsultation('Roof Waterproofing')} />

      {/* 11. Frequently Asked Questions */}
      <FAQAccordion />
    </>
  );
}
