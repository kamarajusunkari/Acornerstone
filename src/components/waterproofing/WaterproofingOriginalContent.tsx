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
  Calculator,
  Store,
  Package,
} from 'lucide-react';

const HERO_SLIDES = [
  {
    src: '/images/waterproofing/terrace-cool-roof.jpg',
    label: 'Elastomeric Terrace & Cool-Roof Systems',
  },
  {
    src: '/images/waterproofing/roof-membrane-application.jpg',
    label: 'Mesh-Reinforced Membrane Application',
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
    src: '/images/waterproofing/shop-showroom.jpg',
    label: 'Authorized Waterproofing Shop & Supply',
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

interface WaterproofingProduct {
  name: string;
  desc: string;
  category: string;
  packs: string;
  image: string;
}

const DR_FIXIT_PRODUCTS: WaterproofingProduct[] = [
  {
    name: 'Dr. Fixit Pidiproof LW+',
    desc: 'Integral liquid waterproofing admixture for concrete, plaster, and cement mortar to eliminate dampness from within.',
    category: 'Integral Admixture',
    packs: '200ml · 1L · 5L · 20L · 50L',
    image: '/images/waterproofing/shop-showroom.jpg',
  },
  {
    name: 'Dr. Fixit Pidicrete URP',
    desc: 'Multipurpose SBR latex polymer for waterproofing slurry, concrete repair, cold-joint bonding, and spall screeds.',
    category: 'SBR Latex & Bonding',
    packs: '500g · 1kg · 5kg · 20kg',
    image: '/images/waterproofing/roof-membrane-application.jpg',
  },
  {
    name: 'Dr. Fixit Roofseal & Roofseal Classic',
    desc: 'PU-acrylic hybrid elastomeric seamless terrace waterproofing coating with fiber reinforcement & cool-roof IR reflectivity.',
    category: 'Terrace & Roof Membrane',
    packs: '4L · 10L · 20L',
    image: '/images/waterproofing/terrace-cool-roof.jpg',
  },
  {
    name: 'Dr. Fixit Newcoat / Newcoat Ezee',
    desc: 'Heavy-duty fiber-reinforced elastomeric waterproofing coating engineered to bridge terrace & roof cracks up to 2mm.',
    category: 'Crack-Bridging Roof Coat',
    packs: '4L · 10L · 20L',
    image: '/images/waterproofing/roof-membrane-application.jpg',
  },
  {
    name: 'Dr. Fixit Pidifin 2K',
    desc: 'Two-component flexible acrylic cementitious waterproof coating ideal for sunken bathrooms, kitchens, balconies & water tanks.',
    category: '2K Bathroom & Tank Coat',
    packs: '3kg · 15kg · 30kg Set',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
  },
  {
    name: 'Dr. Fixit Fastflex',
    desc: 'High-build two-component elastomeric polymer-modified cementitious coating for wet zones, podiums & sunken slabs.',
    category: 'Heavy Wet-Zone 2K',
    packs: '12kg · 48kg Combi Pack',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
  },
  {
    name: 'Dr. Fixit Raincoat Classic & Neo',
    desc: 'High-elongation breathable elastomeric exterior wall waterproofing system protecting facades against wind-driven monsoon rain.',
    category: 'Exterior Wall Shield',
    packs: '1L · 4L · 10L · 20L',
    image: '/images/waterproofing/exterior-facade.jpg',
  },
  {
    name: 'Dr. Fixit Primeseal',
    desc: 'Deep-penetrating acrylic waterproofing primer that seals porous plaster & screed prior to Raincoat or Roofseal topcoats.',
    category: 'Penetrating Primer',
    packs: '1L · 4L · 10L · 20L',
    image: '/images/waterproofing/moisture-inspection.jpg',
  },
  {
    name: 'Dr. Fixit Dampguard Classic',
    desc: 'Two-component water-based epoxy internal dampness & efflorescence barrier designed to stop rising damp & paint peeling.',
    category: 'Internal Damp Barrier',
    packs: '1kg · 4kg · 10kg',
    image: '/images/waterproofing/exterior-facade.jpg',
  },
  {
    name: 'Dr. Fixit Bitufix',
    desc: 'Cold-applied rubberized bitumen waterproofing emulsion for below-ground foundations, retaining walls & footings.',
    category: 'Bituminous Foundation',
    packs: '20L · 200L Drum',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'Dr. Fixit Crack-X Shrinkfree / Paste',
    desc: 'Ready-to-use non-shrink elastomeric polymer crack filler paste for sealing wall, parapet & terrace screed fissures.',
    category: 'Crack Filling Compound',
    packs: '500g · 1kg · 5kg',
    image: '/images/waterproofing/moisture-inspection.jpg',
  },
  {
    name: 'Dr. Fixit Torchshield APP Membrane',
    desc: 'Prefabricated 3mm & 4mm SBS/APP plastomeric torch-on waterproofing roll sheet for large commercial roofs & basements.',
    category: 'APP Sheet Membrane',
    packs: '1m x 10m Roll',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
];

const FOSROC_PRODUCTS: WaterproofingProduct[] = [
  {
    name: 'Fosroc Conplast WL Xtra',
    desc: 'Integral liquid waterproofing admixture reducing permeability in RCC roofs, slabs, columns, beams, and cement plaster.',
    category: 'Integral Admixture',
    packs: '200ml · 1L · 5L · 20L · 200L',
    image: '/images/waterproofing/shop-showroom.jpg',
  },
  {
    name: 'Fosroc Brushbond RFX / FX',
    desc: 'High-performance two-component flexible elastomeric cementitious waterproofing slurry for roofs, bathrooms & retaining slabs.',
    category: '2K Elastomeric Slurry',
    packs: '4.5kg · 23kg Pack',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
  },
  {
    name: 'Fosroc Brushbond TGP',
    desc: 'Deep crystalline capillary waterproofing system that crystallizes inside concrete pores to resist high hydrostatic water pressure.',
    category: 'Crystalline Waterproofing',
    packs: '25kg Bag',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'Fosroc Nitoproof 600',
    desc: 'Single-component pitch-free elastomeric polyurethane liquid waterproofing membrane for terraces, podiums & wet decks.',
    category: 'PU Liquid Membrane',
    packs: '20L Pail',
    image: '/images/waterproofing/terrace-cool-roof.jpg',
  },
  {
    name: 'Fosroc Nitoproof 10 / 30',
    desc: 'Liquid applied protective bituminous emulsion & vapour barrier for underground retaining walls, footings & substructures.',
    category: 'Bituminous Membrane',
    packs: '20L · 200L Drum',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'Fosroc Nitocote CM210',
    desc: 'Potable water safe flexible elastomeric cementitious coating certified for drinking water storage tanks & concrete sumps.',
    category: 'Potable Tank Coating',
    packs: '23kg Combi Pack',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'Fosroc Dekguard S / Elastic',
    desc: 'Anti-carbonation, UV-resistant & chloride-blocking elastomeric protective exterior coating for concrete facades.',
    category: 'Facade Protective Armor',
    packs: '20L Pail',
    image: '/images/waterproofing/exterior-facade.jpg',
  },
  {
    name: 'Fosroc Renderoc S2 / Plug',
    desc: 'Polymer-modified structural concrete repair mortar & rapid-setting Renderoc Plug to arrest active gushing leaks in seconds.',
    category: 'Structural Repair & Plug',
    packs: '5kg · 25kg Bag',
    image: '/images/waterproofing/moisture-inspection.jpg',
  },
  {
    name: 'Fosroc Nitoseal PU40',
    desc: 'High-movement one-part polyurethane elastomeric joint sealant for structural expansion joints, parapets & coping seams.',
    category: 'Expansion Joint Sealant',
    packs: '600ml Sausage',
    image: '/images/waterproofing/roof-membrane-application.jpg',
  },
  {
    name: 'Fosroc Proofex Engage / Torchseal',
    desc: 'Heavy-duty pre-applied mechanical bond & torch-on waterproofing sheet membranes for deep basements & lift pits.',
    category: 'Substructure Sheet Membrane',
    packs: '1m x 10m Roll',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'Fosroc Conbextra GP2',
    desc: 'Non-shrink free-flow cementitious precision grout for bathroom pipe sleeves, core cuts, and heavy machinery bases.',
    category: 'Non-Shrink Grouting',
    packs: '25kg Bag',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
  },
  {
    name: 'Fosroc Nitobond SBR / EP',
    desc: 'SBR polymer latex & two-part epoxy concrete bonding agents for zero-leak cold-joint & structural screeds.',
    category: 'Bonding Agent',
    packs: '1L · 5L · 20L',
    image: '/images/waterproofing/shop-showroom.jpg',
  },
];

const MYK_PRODUCTS: WaterproofingProduct[] = [
  {
    name: 'MYK Arment AquArm Coat 2C',
    desc: 'Two-component flexible cementitious waterproofing slurry for bathrooms, terraces & overhead water tanks.',
    category: '2K Cementitious',
    packs: '15kg · 30kg Set',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
  },
  {
    name: 'MYK Arment ArmGrout HSR / PU',
    desc: 'High-strength non-shrink structural grout & polyurethane injection resin for active basement water gushers.',
    category: 'Injection & Grouting',
    packs: '10kg · 25kg',
    image: '/images/waterproofing/basement-retaining.jpg',
  },
  {
    name: 'MYK Arment Latex SBR 45',
    desc: 'Styrene-butadiene polymer bonding and waterproof mortar admixture for sunken slabs & spall repairs.',
    category: 'SBR Admixture',
    packs: '1L · 5L · 20L',
    image: '/images/waterproofing/roof-membrane-application.jpg',
  },
  {
    name: 'MYK Arment TileFix & Epoxy Grout',
    desc: 'Polymer-modified water-resistant tile adhesives and stain-proof 2-part epoxy grouts for zero-seepage bathrooms.',
    category: 'Waterproof Tile & Grout',
    packs: '5kg · 20kg',
    image: '/images/waterproofing/bathroom-wet-area.jpg',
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
    {
      icon: CloudRain,
      title: 'Roof Leakages',
      desc: 'Water dripping from the ceiling during heavy rains.',
      image: '/images/waterproofing/roof-membrane-application.jpg',
    },
    {
      icon: Droplets,
      title: 'Wall Dampness',
      desc: 'Ugly wet patches and peeling paint on interior walls.',
      image: '/images/waterproofing/exterior-facade.jpg',
    },
    {
      icon: Waves,
      title: 'Bathroom Seepage',
      desc: 'Leakage from bathroom floors to the room below.',
      image: '/images/waterproofing/bathroom-wet-area.jpg',
    },
    {
      icon: Home,
      title: 'Basement Flooding',
      desc: 'Groundwater entering the basement walls and floor.',
      image: '/images/waterproofing/basement-retaining.jpg',
    },
    {
      icon: AlertTriangle,
      title: 'Terrace Cracks',
      desc: 'Visible cracks on the terrace allowing water ingress.',
      image: '/images/waterproofing/moisture-inspection.jpg',
    },
    {
      icon: ShieldAlert,
      title: 'Tank Leakages',
      desc: 'Continuous water loss from underground or overhead tanks.',
      image: '/images/waterproofing/basement-retaining.jpg',
    },
    {
      icon: Thermometer,
      title: 'Exterior Peeling',
      desc: 'Exterior paint blistering due to weather exposure.',
      image: '/images/waterproofing/exterior-facade.jpg',
    },
    {
      icon: Wind,
      title: 'Balcony Seepage',
      desc: 'Water pooling and seeping through balcony tiles.',
      image: '/images/waterproofing/terrace-cool-roof.jpg',
    },
  ];

  const activeProducts =
    activeBrandTab === 'drfixit'
      ? DR_FIXIT_PRODUCTS
      : activeBrandTab === 'fosroc'
      ? FOSROC_PRODUCTS
      : MYK_PRODUCTS;

  const activeBrandLogo =
    activeBrandTab === 'drfixit'
      ? '/images/brands/pidilite.svg'
      : activeBrandTab === 'fosroc'
      ? '/images/brands/fosroc.jpg'
      : null;

  const activeBrandLabel =
    activeBrandTab === 'drfixit' ? 'DR. FIXIT' : activeBrandTab === 'fosroc' ? 'FOSROC' : 'MYK ARMENT';

  return (
    <>
      {/* 1. Hero Section with High-Res Architectural Slideshow */}
      <section
        id="hero"
        className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden bg-[#171717]"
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
            <div className="hidden md:inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white/95 text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Cornerstone Waterproofing · Authorized Applicator &amp; Retail Supply</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-white mb-6 leading-[1.1]">
              Protecting Your Structures with{' '}
              <span className="text-[#D4AF37]">Advanced Waterproofing</span>
            </h1>
            <p className="mt-2 text-base sm:text-xl text-[#EAE8E3] max-w-3xl mx-auto font-normal leading-relaxed">
              Turn disconnected vulnerabilities into robust, long-lasting defenses. We provide industry-leading solutions &amp; genuine products at our shop to safeguard your buildings against water damage.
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
                href="#products"
                className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#171717] border border-white/60 px-7 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-sm transition-all"
              >
                <Store className="w-4 h-4 text-[#B84B1D]" />
                <span>Shop Products</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="mt-10 pt-7 border-t border-white/20 grid grid-cols-3 gap-6 sm:gap-12 w-full max-w-2xl">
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
          <div className="mt-8 flex items-center justify-center gap-2">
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

      {/* 2. Problems Section with Real Photos */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] relative" id="problems">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#B84116] uppercase mb-2 block">
              Identify Your Issue
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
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
                className="bg-white rounded-[12px] overflow-hidden border border-[#E2DFD7] hover:border-[#D4AF37] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={prob.image}
                      alt={prob.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/45 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 w-9 h-9 bg-white/95 border border-[#D4AF37]/50 rounded-[8px] flex items-center justify-center text-[#B84116] shadow-xs">
                      <prob.icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-medium text-[#171717] mb-1.5">{prob.title}</h3>
                    <p className="text-sm text-[#555555] leading-relaxed">{prob.desc}</p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-3 border-t border-[#E2DFD7]/80 flex items-center justify-between text-xs font-semibold text-[#B84B1D]">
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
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

      {/* 4. Authorized Retail Shop & Complete Waterproofing Product Catalog */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] relative border-t border-[#E2DFD7]" id="products">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Shop Supply Spotlight Card */}
          <div className="bg-white rounded-[14px] border border-[#E2DFD7] overflow-hidden shadow-sm mb-10 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-60 lg:h-full relative overflow-hidden">
              <img
                src="/images/waterproofing/shop-showroom.jpg"
                alt="Cornerstone Authorized Waterproofing & Chemicals Shop"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#171717] text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-[#D4AF37]/50">
                <Store className="w-3.5 h-3.5 text-[#B84B1D]" />
                <span>Authorized Dealer &amp; Retail Shop</span>
              </div>
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#B84116] uppercase mb-2 block">
                Shop &amp; Direct Supply · Guntur
              </span>
              <h2 className="text-2xl sm:text-[36px] font-semibold text-[#171717] mb-3 leading-[1.15]">
                Complete Waterproofing Products Available at Our Shop
              </h2>
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-5">
                Along with turnkey application, we stock and sell the full range of genuine sealed Dr. Fixit (Pidilite), Fosroc, and MYK Arment waterproofing products for homeowners, contractors, and builders.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  100% Sealed OEM Packs
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] px-3 py-1.5 rounded-full">
                  <Package className="w-3.5 h-3.5 text-[#B84B1D]" />
                  Retail Packs to 200L Drums
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] px-3 py-1.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Free Coverage &amp; Mixing Guidance
                </span>
              </div>
            </div>
          </div>

          {/* Brand Tabs Carousel */}
          <div className="flex sm:justify-center items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 mb-10">
            <button
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-7 py-3 rounded-full text-sm sm:text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'drfixit'
                  ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Dr. Fixit ({DR_FIXIT_PRODUCTS.length} Products)
            </button>
            <button
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-7 py-3 rounded-full text-sm sm:text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'fosroc'
                  ? 'bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white shadow-[0_4px_16px_rgba(184,75,29,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Fosroc ({FOSROC_PRODUCTS.length} Products)
            </button>
            <button
              onClick={() => setActiveBrandTab('myk')}
              className={`px-7 py-3 rounded-full text-sm sm:text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                activeBrandTab === 'myk'
                  ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              MYK Arment ({MYK_PRODUCTS.length} Products)
            </button>
          </div>

          {/* Product Grid */}
          <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {activeProducts.map((prod) => (
                <div
                  key={prod.name}
                  className="bg-white rounded-[12px] overflow-hidden border border-[#E2DFD7] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:border-[#D4AF37] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Real Image + Official Brand Badge */}
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-[#171717]/15 to-transparent" />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-[8px] px-2.5 py-1 border border-white shadow-xs flex items-center justify-center h-8">
                        {activeBrandLogo ? (
                          <img src={activeBrandLogo} alt={activeBrandLabel} className="h-5 w-auto object-contain" />
                        ) : (
                          <span className="font-heading font-bold text-[11px] tracking-wider text-[#171717]">
                            {activeBrandLabel}
                          </span>
                        )}
                      </div>
                      <span className="absolute top-3 right-3 text-[10px] font-semibold bg-[#E8C962] text-[#171717] px-2.5 py-0.5 rounded-full">
                        In Shop Stock
                      </span>
                      <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold uppercase tracking-wider text-white/95">
                        {prod.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="text-base sm:text-lg font-semibold text-[#171717] mb-2">{prod.name}</h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-3">{prod.desc}</p>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] px-2.5 py-1 rounded-[6px]">
                        <Package className="w-3 h-3 text-[#B84B1D]" />
                        <span>Packs: {prod.packs}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      onClick={() => openConsultation(`Shop Enquiry / Order for ${prod.name}`)}
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#FAF8F4] hover:bg-gradient-to-r hover:from-[#D96B27] hover:to-[#B84B1D] hover:text-white hover:border-transparent text-[#171717] border border-[#D4AF37]/60 font-semibold text-xs sm:text-sm py-2.5 rounded-[10px] shadow-xs transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#B84116] group-hover:text-current" />
                      <span>Enquire / Order at Shop</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center flex flex-col items-center bg-white rounded-[12px] p-8 border border-[#E2DFD7] shadow-xs max-w-3xl mx-auto">
            <div className="w-11 h-11 bg-gradient-to-br from-[#FAF6EC] to-[#EFE4C4] rounded-[10px] flex items-center justify-center border border-[#D4AF37]/50 mb-4 text-[#8C6D14]">
              <ArrowDown className="w-5 h-5" />
            </div>
            <h4 className="text-xl sm:text-2xl font-semibold text-[#171717] mb-2">
              Need Help Choosing or Buying the Right Product?
            </h4>
            <p className="text-sm sm:text-base text-[#555555] max-w-lg mx-auto mb-5">
              Visit our shop or talk to our specialists to calculate exact liter/kg quantities and pick the right Dr. Fixit or Fosroc system.
            </p>
            <button
              onClick={() => openConsultation('Shop Product Recommendation & Quantity Quote')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-white font-semibold text-sm px-7 py-3 rounded-[10px] shadow-sm transition-all"
            >
              <span>Check Stock &amp; Pricing at Our Shop</span>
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
      <section className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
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
