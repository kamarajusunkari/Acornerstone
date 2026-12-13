'use client';

import React, { useState } from 'react';
import { useConsultation } from '@/components/layout/SiteShell';
import Hero from '@/components/home/Hero';
import ServicesGrid from '@/components/services/ServicesGrid';
import ParallaxStory from '@/components/storytelling/ParallaxStory';
import LeakageInspector from '@/components/diagnostic/LeakageInspector';
import WaterproofingEstimator from '@/components/calculator/WaterproofingEstimator';
import ProcessTimeline from '@/components/process/ProcessTimeline';
import BrandShowcase from '@/components/products/BrandShowcase';
import ApplicationAreasSection from '@/components/home/ApplicationAreasSection';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import QualitySafetySection from '@/components/home/QualitySafetySection';
import FAQAccordion from '@/components/faq/FAQAccordion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const BRAND_PRODUCTS = {
  drfixit: [
    { name: 'LW+ (Liquid Waterproofing)', desc: 'Integral waterproofing liquid for concrete and mortar.', category: 'Admixture' },
    { name: 'URP (SBR Latex)', desc: 'Multipurpose SBR latex for waterproofing and repairs.', category: 'Repair & Waterproofing' },
    { name: 'Roofseal', desc: 'Elastomeric liquid applied waterproofing membrane for roofs.', category: 'Roof Coating' },
    { name: 'Pidifin 2K', desc: 'Acrylic cementitious waterproof coating for bathrooms and wet areas.', category: 'Cementitious' },
    { name: 'Raincoat', desc: 'Elastomeric waterproof coating for exterior walls.', category: 'Exterior Coating' },
    { name: 'Bitufix', desc: 'Emulsified bitumen for foundations and retaining walls.', category: 'Bituminous' },
  ],
  fosroc: [
    { name: 'Brushbond FX', desc: 'Acrylic polymer modified flexible cementitious waterproofing coating.', category: 'Cementitious' },
    { name: 'Conplast WL', desc: 'Liquid integral waterproofing admixture for concrete & screeds.', category: 'Admixture' },
    { name: 'Nitoproof 600', desc: 'Elastomeric polyurethane & bituminous waterproofing membrane.', category: 'Membrane' },
    { name: 'Renderoc S2', desc: 'High-performance polymer-modified concrete repair mortar.', category: 'Repair' },
    { name: 'Conbextra GP2', desc: 'Non-shrink free-flow cementitious precision grout.', category: 'Grouting' },
    { name: 'Dekguard', desc: 'Anti-carbonation & chloride-resistant protective façade coating.', category: 'Protective Coating' },
  ],
  myk: [
    { name: 'AquArm Coat 2C', desc: 'Two-component flexible cementitious waterproofing slurry.', category: 'Cementitious' },
    { name: 'ArmGrout HSR', desc: 'High-strength non-shrink structural & machinery grout.', category: 'Grouting' },
    { name: 'Latex SBR 45', desc: 'Styrene butadiene polymer bonding & repair admixture.', category: 'Repair & Bonding' },
    { name: 'TileFix Superior', desc: 'Polymer-modified water-resistant tile & stone adhesive.', category: 'Tile & Stone' },
  ],
};

export default function WaterproofingPageContent() {
  const { openConsultation } = useConsultation();
  const [activeBrandTab, setActiveBrandTab] = useState<'drfixit' | 'fosroc' | 'myk'>('drfixit');

  const currentCatalog = BRAND_PRODUCTS[activeBrandTab];

  return (
    <>
      <Hero onOpenConsultation={() => openConsultation('Roof Waterproofing')} />

      <LeakageInspector onOpenConsultation={(problemTitle) => openConsultation(problemTitle)} />

      <ServicesGrid onOpenConsultation={(serviceTitle) => openConsultation(serviceTitle)} />

      <ParallaxStory />

      {/* Product Formulations Explorer */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative" id="product-catalog">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Authorized Chemical Catalog
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Certified Systems for Every Leakage Zone
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Browse technical product lines from Dr. Fixit, Fosroc, and MYK Arment applied by our trained engineering team.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'drfixit'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              Dr. Fixit
            </button>
            <button
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'fosroc'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              Fosroc
            </button>
            <button
              onClick={() => setActiveBrandTab('myk')}
              className={`px-7 py-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${
                activeBrandTab === 'myk'
                  ? 'bg-[#171717] text-[#D4AF37]'
                  : 'bg-white text-[#555555] hover:text-[#171717] border border-[#E2DFD7]'
              }`}
            >
              MYK Arment
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCatalog.map((prod) => (
              <div
                key={prod.name}
                className="bg-white rounded-[12px] p-6 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all duration-300 flex flex-col h-full group"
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
                <p className="text-sm text-[#555555] leading-relaxed mb-6 flex-grow">{prod.desc}</p>
                <button
                  onClick={() => openConsultation(`Enquiry for ${prod.name}`)}
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#F5F3EE] hover:bg-[#171717] hover:text-white text-[#171717] border border-[#E2DFD7] font-semibold text-sm py-3 rounded-[10px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                  <span>Enquire System</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandShowcase onOpenConsultation={(brandName) => openConsultation(`Brand Consultation: ${brandName}`)} />

      <WaterproofingEstimator onOpenConsultation={(details) => openConsultation(details)} />

      <ProcessTimeline />

      <ApplicationAreasSection />

      <ProjectsGallery onOpenConsultation={(projectTitle) => openConsultation(projectTitle)} />

      <QualitySafetySection onOpenConsultation={() => openConsultation('Roof Waterproofing')} />

      <FAQAccordion />
    </>
  );
}
