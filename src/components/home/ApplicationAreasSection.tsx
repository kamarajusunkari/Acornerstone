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
    <section className="py-24 bg-[#FDF9F6] border-y border-[#F0E6DE] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Application Areas Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>APPLICATION AREAS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Solutions for Every Part of Your Building
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            Whether engineering initial defenses for new construction or rehabilitating decades-old infrastructure.
          </p>
        </div>

        {/* 5 Area Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {APPLICATION_AREAS.map((area) => (
            <div
              key={area.category}
              className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#B83A20] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FBF1EE] text-[#B83A20] group-hover:bg-[#B83A20] group-hover:text-white flex items-center justify-center mb-5 transition-colors shadow-xs">
                  {areaIcons[area.icon]}
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#0F1012] mb-2">
                  {area.category}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-6">
                  {area.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B83A20]" />
                <span className="text-xs font-bold text-[#0F1012]">{area.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* OUR EXPERTISE Segment */}
        <div className="bg-[#17181C] text-white rounded-3xl p-8 sm:p-12 border border-gray-800 shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EEB5A5] bg-white/10 px-3 py-1 rounded-full inline-block mb-3">
              OUR EXPERTISE
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Complete Construction Protection
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE_LIST.map((exp) => (
              <div
                key={exp.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#B83A20] transition-all"
              >
                <h4 className="font-heading font-bold text-lg text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#B83A20]" />
                  {exp.title}
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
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
