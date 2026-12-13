'use client';

import React from 'react';
import { APPLICATION_AREAS } from '@/lib/data';
import { Home, Building2, Factory, Construction, RefreshCw, CheckCircle2, Shield, Sparkles } from 'lucide-react';

const areaIcons: { [key: string]: React.ReactNode } = {
  Home: <Home className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Factory: <Factory className="w-6 h-6" />,
  Construction: <Construction className="w-6 h-6" />,
  RefreshCw: <RefreshCw className="w-6 h-6" />,
};

const EXPERTISE_LIST = [
  {
    title: 'Waterproofing',
    description: 'Protection against water penetration, seepage, and dampness.',
    icon: 'Shield'
  },
  {
    title: 'Concrete Repair',
    description: 'Solutions for damaged and deteriorated concrete surfaces.',
    icon: 'Wrench'
  },
  {
    title: 'Construction Chemicals',
    description: 'Products and systems for construction, repair, bonding, grouting, and protection.',
    icon: 'Layers'
  },
  {
    title: 'Leakage Treatment',
    description: 'Identification and treatment of common water leakage and seepage problems.',
    icon: 'Droplets'
  },
  {
    title: 'Protective Coatings',
    description: 'Surface protection against moisture and environmental exposure.',
    icon: 'Sun'
  },
  {
    title: 'Building Rehabilitation',
    description: 'Repair and restoration solutions for existing structures.',
    icon: 'Building'
  }
];

export default function ApplicationAreasSection() {
  return (
    <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Application Areas Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Application Areas</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Solutions for Every Part of Your Building
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Whether engineering initial defenses for new construction or rehabilitating decades-old infrastructure.
          </p>
        </div>

        {/* 5 Area Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {APPLICATION_AREAS.map((area) => (
            <div
              key={area.category}
              className="bg-white rounded-[12px] p-7 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-[8px] bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center mb-5 transition-colors">
                  {areaIcons[area.icon]}
                </div>
                <h3 className="text-xl font-medium text-[#171717] mb-2">
                  {area.category}
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed mb-6">
                  {area.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2DFD7] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-semibold text-[#171717]">{area.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* OUR EXPERTISE Segment */}
        <div className="bg-[#171717] text-white rounded-[12px] p-8 sm:p-12 border border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] bg-white/5 border border-white/10 px-3.5 py-1 rounded-[8px] inline-block mb-3">
              Our Expertise
            </span>
            <h3 className="text-2xl sm:text-[36px] font-semibold text-white">
              Complete Construction Protection
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE_LIST.map((exp) => (
              <div
                key={exp.title}
                className="bg-white/[0.04] border border-white/10 rounded-[10px] p-6 hover:border-[#D4AF37] transition-colors"
              >
                <h4 className="font-heading font-medium text-lg text-white mb-2 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  {exp.title}
                </h4>
                <p className="text-sm text-[#CCCCCC] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
