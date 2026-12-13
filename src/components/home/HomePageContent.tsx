'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useConsultation } from '@/components/layout/SiteShell';
import { THREE_DIVISIONS } from '@/lib/division-data';
import { COMPANY_INFO } from '@/lib/data';
import AboutSection from '@/components/home/AboutSection';
import ServicesGrid from '@/components/services/ServicesGrid';
import LeakageInspector from '@/components/diagnostic/LeakageInspector';
import ParallaxStory from '@/components/storytelling/ParallaxStory';
import WaterproofingEstimator from '@/components/calculator/WaterproofingEstimator';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import QualitySafetySection from '@/components/home/QualitySafetySection';
import FAQAccordion from '@/components/faq/FAQAccordion';
import BuildingVisualizer from '@/components/3d/BuildingVisualizer';
import {
  CloudRain,
  Droplets,
  Waves,
  Home,
  AlertTriangle,
  ShieldAlert,
  Thermometer,
  Wind,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sofa,
  HardHat,
  CheckCircle2,
} from 'lucide-react';

const divisionIcons: Record<string, React.ReactNode> = {
  waterproofing: <ShieldCheck className="w-5 h-5" />,
  interior: <Sofa className="w-5 h-5" />,
  construction: <HardHat className="w-5 h-5" />,
};

export default function HomePageContent() {
  const { openConsultation } = useConsultation();
  const [activeBrandTab, setActiveBrandTab] = useState<'drfixit' | 'fosroc' | 'myk'>('drfixit');

  const problems = [
    { icon: CloudRain, title: 'Roof Leakages', desc: 'Water dripping from the ceiling during heavy rains.' },
    { icon: Droplets, title: 'Wall Dampness', desc: 'Wet patches and peeling paint on interior walls.' },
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
    { name: 'Brushbond FX', desc: 'Acrylic polymer modified cementitious waterproofing coating.', category: 'Cementitious' },
    { name: 'Conplast WL', desc: 'Liquid waterproofing admixture for concrete.', category: 'Admixture' },
    { name: 'Nitoproof 600', desc: 'Liquid applied elastomeric waterproofing membrane.', category: 'Bituminous' },
    { name: 'Renderoc S2', desc: 'High performance concrete repair mortars.', category: 'Repair' },
  ];

  const mykProducts = [
    { name: 'AquArm Coat 2C', desc: 'Flexible two-component cementitious waterproofing system.', category: 'Cementitious' },
    { name: 'ArmGrout HSR', desc: 'High-strength non-shrink structural & machinery grout.', category: 'Grouting' },
    { name: 'Latex SBR 45', desc: 'Bonding agent & repair mortar modifier.', category: 'Repair & Bonding' },
    { name: 'TileFix Superior', desc: 'Polymer-modified waterproof tile & stone adhesive.', category: 'Tile & Stone' },
  ];

  const activeProducts =
    activeBrandTab === 'drfixit'
      ? drFixitProducts
      : activeBrandTab === 'fosroc'
      ? fosrocProducts
      : mykProducts;

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero%20bannnn.webp')` }}
      >
        <div className="absolute inset-0 bg-[#171717]/75" />

        <div className="relative z-10 max-w-[1500px] mx-auto text-center mt-8 flex flex-col items-center">
          <div className="w-full lg:w-[82%] mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 bg-[#171717]/80 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-medium uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Cornerstone Constructions &amp; Solutions &middot; {COMPANY_INFO.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold text-white mb-6 leading-[1.08]">
              Protecting &amp; Building Structures with{' '}
              <span className="text-[#D4AF37]">Engineering Precision</span>
            </h1>

            <p className="mt-2 text-base sm:text-lg text-[#EAE8E3] max-w-3xl mx-auto leading-relaxed">
              Complete Waterproofing, Moisture-Safe Interiors, and Turnkey Civil Construction Works — built on trust and defined by quality.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#estimator"
                className="bg-white text-[#171717] hover:bg-[#F5F3EE] px-7 py-3.5 rounded-[10px] font-semibold text-[15px] transition-colors flex items-center justify-center gap-2"
              >
                <span>Get an Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => openConsultation()}
                className="bg-[#F47721] hover:bg-[#d96312] text-white px-7 py-3.5 rounded-[10px] font-semibold text-[15px] transition-colors flex items-center justify-center gap-2"
              >
                <span>Book Free Site Inspection</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="mt-14 grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-white/15 w-full max-w-2xl">
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-4xl text-white">15+</div>
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#CCCCCC] mt-1">
                  Years Expertise
                </div>
              </div>
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-4xl text-white">
                  {COMPANY_INFO.completedProjects}
                </div>
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#CCCCCC] mt-1">
                  Protected Sites
                </div>
              </div>
              <div>
                <div className="font-heading font-semibold text-2xl sm:text-4xl text-[#D4AF37]">
                  {COMPANY_INFO.leakFreeGuarantee}
                </div>
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#CCCCCC] mt-1">
                  Leak-Free Result
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Divisions Showcase */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] border-b border-[#E2DFD7] relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Our Three Core Divisions
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Explore Our Specialized Pages
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              Select a division below to explore dedicated technical services, interactive estimators, project galleries, and engineering specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {THREE_DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="bg-white rounded-[12px] p-8 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#171717] bg-[#F5F3EE] px-3 py-1 rounded-[8px] border border-[#E2DFD7]">
                      {div.badge}
                    </span>
                    <div className="w-10 h-10 rounded-[8px] bg-[#171717] text-[#D4AF37] flex items-center justify-center">
                      {divisionIcons[div.id]}
                    </div>
                  </div>

                  <h3 className="text-[24px] font-medium text-[#171717] mb-1.5">
                    {div.title}
                  </h3>
                  <p className="text-sm font-medium text-[#D4AF37] mb-4">{div.tagline}</p>
                  <p className="text-base text-[#555555] leading-relaxed mb-6">{div.description}</p>

                  <div className="flex flex-col gap-2.5 mb-8">
                    {div.highlights.map((hl) => (
                      <div key={hl} className="flex items-start gap-2.5 text-sm text-[#555555]">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2DFD7] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#555555]">{div.stats}</span>
                  <Link
                    href={div.href}
                    className="inline-flex items-center gap-2 bg-[#171717] group-hover:bg-[#F47721] text-white text-sm font-semibold px-5 py-2.5 rounded-[10px] transition-colors"
                  >
                    <span>Explore {div.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection onOpenConsultation={() => openConsultation()} />

      {/* Problems Section */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative" id="problems">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#D4AF37] uppercase mb-3 block">
              Identify Your Issue
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-5 leading-[1.15]">
              Facing Leakages or Dampness?
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              Water damage weakens concrete and ruins interiors. Explore the most common problems we solve every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((prob, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => openConsultation(prob.title)}
                className="text-left bg-white rounded-[12px] p-6 border border-[#E2DFD7] hover:border-[#D4AF37] shadow-sm transition-all duration-300 group cursor-pointer"
              >
                <div className="w-11 h-11 bg-[#F5F3EE] border border-[#E2DFD7] rounded-[8px] flex items-center justify-center mb-5 text-[#171717] group-hover:bg-[#171717] group-hover:text-[#D4AF37] transition-colors">
                  <prob.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-[#171717] mb-2">{prob.title}</h3>
                <p className="text-sm text-[#555555] leading-relaxed">{prob.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Structural Visualizer Showcase */}
      <section className="py-12 sm:py-14 bg-white relative">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-3 block">
                Interactive 3D Building Anatomy
              </span>
              <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
                Inspect Every Vulnerability Layer in 3D
              </h2>
              <p className="text-base text-[#555555] leading-relaxed mb-6">
                Rotate, explode layers, and toggle rainfall simulation on our 3D architectural model to see how Cornerstone protects foundations, walls, wet zones, and terraces.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/waterproofing"
                  className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#F47721] text-white text-[15px] font-semibold px-6 py-3 rounded-[10px] transition-colors"
                >
                  <span>Full Waterproofing Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => openConsultation('Roof Waterproofing')}
                  className="inline-flex items-center gap-2 bg-[#F5F3EE] hover:bg-[#E2DFD7] border border-[#E2DFD7] text-[#171717] text-[15px] font-semibold px-6 py-3 rounded-[10px] transition-colors"
                >
                  <span>Book Inspection</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-7 flex justify-center">
              <BuildingVisualizer />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid onOpenConsultation={(serviceTitle) => openConsultation(serviceTitle)} />

      {/* Brands & Products Section */}
      <section className="py-12 sm:py-14 bg-white border-y border-[#E2DFD7] relative" id="products">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Certified Formulations
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Authorized Construction Chemical Systems
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              We partner with industry leaders to supply and apply certified waterproofing chemicals, repair mortars, and coatings.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'drfixit'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              Dr. Fixit
            </button>
            <button
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'fosroc'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              Fosroc
            </button>
            <button
              onClick={() => setActiveBrandTab('myk')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'myk'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              MYK Arment
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeProducts.map((prod) => (
              <div
                key={prod.name}
                className="bg-[#F5F3EE] rounded-[12px] p-6 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all duration-300 flex flex-col h-full group"
              >
                <div className="rounded-[8px] h-28 flex items-center justify-center mb-5 bg-[#171717]">
                  <span className="font-heading font-semibold text-xl tracking-[0.18em] text-[#D4AF37]">
                    {activeBrandTab === 'drfixit' ? 'DR. FIXIT' : activeBrandTab === 'fosroc' ? 'FOSROC' : 'MYK ARMENT'}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#F47721] uppercase tracking-wider mb-1.5">
                  {prod.category}
                </span>
                <h3 className="text-lg font-medium text-[#171717] mb-2">{prod.name}</h3>
                <p className="text-sm text-[#555555] mb-6 flex-grow leading-relaxed">{prod.desc}</p>
                <button
                  onClick={() => openConsultation(`Product Enquiry: ${prod.name}`)}
                  className="inline-flex items-center justify-center gap-2 w-full bg-white hover:bg-[#171717] hover:text-white text-[#171717] border border-[#E2DFD7] font-semibold py-3 rounded-[10px] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                  <span>Enquire System</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeakageInspector onOpenConsultation={(problemTitle) => openConsultation(problemTitle)} />

      <ParallaxStory />

      <WaterproofingEstimator onOpenConsultation={(details) => openConsultation(details)} />

      <ProjectsGallery onOpenConsultation={(projectTitle) => openConsultation(projectTitle)} />

      <QualitySafetySection onOpenConsultation={() => openConsultation()} />

      <FAQAccordion />
    </>
  );
}
