'use client';

import React, { useState } from 'react';
import { PROJECTS_DATA } from '@/lib/data';
import { ProjectItem } from '@/lib/types';
import { Building, MapPin, Layers, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';

interface ProjectsGalleryProps {
  onOpenConsultation: (projectTitle: string) => void;
}

export default function ProjectsGallery({ onOpenConsultation }: ProjectsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Residential',
    'Commercial',
    'Bathroom',
    'Concrete Repair',
    'Protective Coatings',
    'Industrial'
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Building className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Protecting Structures. Delivering Solutions.
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            Explore our completed waterproofing, repair, rehabilitation, and construction chemical projects across Andhra Pradesh.
          </p>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#B83A20] text-white shadow-md shadow-[#B83A20]/25'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat === 'All' ? 'All Projects' : `${cat} Waterproofing`}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B83A20] transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Visual Header / Badge Pattern */}
                <div className="h-44 bg-gradient-to-br from-[#17181C] to-[#2F323D] p-6 text-white flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-[#B83A20]/30 blur-xl" />
                  
                  <div className="flex items-center justify-between relative z-10">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md">
                      {proj.category}
                    </span>
                    <span className="text-xs font-bold text-[#EEB5A5]">
                      {proj.areaSqFt.toLocaleString()} Sq.Ft.
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-gray-300 relative z-10">
                    <MapPin className="w-3.5 h-3.5 text-[#B83A20]" />
                    <span>{proj.location}</span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <h3 className="font-heading font-extrabold text-lg text-[#0F1012] mb-3 group-hover:text-[#B83A20] transition-colors">
                    {proj.title}
                  </h3>

                  <div className="flex flex-col gap-2.5 text-xs text-[#6B7280] mb-4">
                    <div className="flex items-start gap-2">
                      <Layers className="w-4 h-4 text-[#B83A20] shrink-0 mt-0.5" />
                      <span><strong>System:</strong> {proj.systemUsed}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Outcome:</strong> {proj.problemSolved}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  {proj.status}
                </span>

                <button
                  onClick={() => onOpenConsultation(`Request details for ${proj.title}`)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#B83A20] hover:text-[#9E2E16]"
                >
                  <span>Inquire Similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
