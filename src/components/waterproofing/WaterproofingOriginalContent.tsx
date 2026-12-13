'use client';

import React, { useState } from 'react';
import { useConsultation } from '@/components/layout/SiteShell';
import {
  MessageCircle,
  ArrowDown,
  CloudRain,
  Droplets,
  Waves,
  Home,
  AlertTriangle,
  ShieldAlert,
  Thermometer,
  Wind,
} from 'lucide-react';

export default function WaterproofingOriginalContent() {
  const { openConsultation } = useConsultation();
  const [activeBrandTab, setActiveBrandTab] = useState<'drfixit' | 'fosroc'>('drfixit');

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

  const activeProducts = activeBrandTab === 'drfixit' ? drFixitProducts : fosrocProducts;
  const activeBrandLabel = activeBrandTab === 'drfixit' ? 'DR. FIXIT' : 'FOSROC';

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen lg:min-h-[104vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero%20bannnn.webp')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/50 via-[#171717]/35 to-[#171717]/55" />

        <div className="relative z-10 max-w-[1400px] mx-auto text-center mt-12 flex flex-col items-center">
          <div className="w-full lg:w-[80%] mx-auto flex flex-col items-center">
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-white mb-6 leading-[1.1]">
              Protecting Your Structures with{' '}
              <span className="text-[#D4AF37]">Advanced Waterproofing</span>
            </h1>
            <p className="mt-4 text-base sm:text-xl text-[#EAE8E3] max-w-3xl mx-auto font-normal leading-relaxed">
              Turn disconnected vulnerabilities into robust, long-lasting defenses. We provide industry-leading solutions to safeguard your buildings against water damage.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white px-8 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-[0_6px_22px_rgba(212,85,27,0.45)] transition-all"
              >
                Get an Estimate
              </a>
              <a
                href="#problems"
                className="bg-white/95 hover:bg-[#FAF6EC] text-[#171717] border border-[#D4AF37] px-8 py-3.5 rounded-[10px] font-semibold text-[15px] shadow-sm transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 bg-[#F5F3EE] relative" id="problems">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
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
                className="bg-gradient-to-b from-white to-[#FAF8F4] rounded-[12px] p-6 border border-[#E2DFD7] hover:border-[#D4AF37] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 group cursor-pointer"
              >
                <div className="w-11 h-11 bg-[#FAF6EC] border border-[#D4AF37]/40 rounded-[8px] flex items-center justify-center mb-5 text-[#B84116] group-hover:bg-gradient-to-br group-hover:from-[#E8C962] group-hover:to-[#B89026] group-hover:text-[#171717] group-hover:border-transparent transition-all">
                  <prob.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-medium text-[#171717] mb-2">{prob.title}</h3>
                <p className="text-sm text-[#555555] leading-relaxed">{prob.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands & Products Section */}
      <section className="py-24 bg-white relative border-t border-[#E2DFD7]" id="products">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-5 leading-[1.15]">
              Our Products for the Above Problems
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              We partner with industry leaders to bring you the most reliable waterproofing chemicals and systems.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-8 py-3 rounded-[10px] text-[15px] font-semibold transition-all ${
                activeBrandTab === 'drfixit'
                  ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                  : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Dr. Fixit
            </button>
            <button
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-8 py-3 rounded-[10px] text-[15px] font-semibold transition-all ${
                activeBrandTab === 'fosroc'
                  ? 'bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] text-white shadow-[0_4px_16px_rgba(212,85,27,0.35)]'
                  : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              Fosroc
            </button>
          </div>

          {/* Tab Content */}
          <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((prod) => (
                <div
                  key={prod.name}
                  className="bg-gradient-to-b from-[#FAF8F4] to-[#F5F3EE] rounded-[12px] p-6 border border-[#E2DFD7] shadow-[0_4px_20px_rgba(23,23,23,0.04)] hover:border-[#D4AF37] hover:shadow-[0_12px_30px_rgba(212,175,55,0.14)] transition-all duration-300 flex flex-col h-full group"
                >
                  <div
                    className={`rounded-[8px] h-36 flex items-center justify-center mb-6 overflow-hidden border ${
                      activeBrandTab === 'drfixit'
                        ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FAF1D6] to-[#F2DFA8] border-[#D4AF37]/40'
                        : 'bg-gradient-to-br from-[#FFF9F5] via-[#FCE8DC] to-[#F6CDB7] border-[#F47721]/35'
                    }`}
                  >
                    <span
                      className={`font-heading font-semibold text-2xl tracking-[0.18em] group-hover:scale-105 transition-transform duration-300 ${
                        activeBrandTab === 'drfixit' ? 'text-[#8C6D14]' : 'text-[#A83812]'
                      }`}
                    >
                      {activeBrandLabel}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#B84116] uppercase tracking-wider mb-2">
                    {prod.category}
                  </span>
                  <h3 className="text-xl font-medium text-[#171717] mb-3">{prod.name}</h3>
                  <p className="text-sm text-[#555555] mb-6 flex-grow leading-relaxed">{prod.desc}</p>
                  <button
                    onClick={() => openConsultation(`Enquiry for ${prod.name}`)}
                    className="inline-flex items-center justify-center gap-2 w-full bg-white hover:bg-gradient-to-r hover:from-[#F47721] hover:to-[#B84116] hover:text-white hover:border-transparent text-[#171717] border border-[#D4AF37]/60 font-semibold text-sm py-3 rounded-[10px] shadow-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B84116] group-hover:text-current" />
                    <span>Enquire</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FAF6EC] to-[#EFE4C4] rounded-[10px] flex items-center justify-center border border-[#D4AF37]/50 mb-6 text-[#8C6D14]">
              <ArrowDown className="w-5 h-5" />
            </div>
            <h4 className="text-xl font-medium text-[#171717] mb-3">
              Need Help Choosing the Right Product?
            </h4>
            <p className="text-base text-[#555555] max-w-lg mx-auto">
              Tell us about your waterproofing requirement and our team can help you enquire about suitable products.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
