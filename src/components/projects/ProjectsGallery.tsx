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
    <section id="projects" className="py-12 sm:py-14 bg-white relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Protecting Structures. Delivering Solutions.
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Explore our completed waterproofing, repair, rehabilitation, and construction chemical projects across Andhra Pradesh.
          </p>
        </div>

        {/* Filter Chips Tabs Carousel */}
        <div className="flex lg:justify-center items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] shadow-xs'
                  : 'bg-[#F5F3EE] text-[#555555] border border-[#E2DFD7] hover:border-[#D4AF37]'
              }`}
            >
              {cat === 'All' ? 'All Projects' : `${cat} Waterproofing`}
            </button>
          ))}
        </div>

        {/* Continuous Works Carousel */}
        <div className="overflow-hidden">
          {(() => {
            const halfLoop =
              filteredProjects.length >= 3
                ? filteredProjects
                : [...filteredProjects, ...filteredProjects, ...filteredProjects];
            const continuousProjects = [...halfLoop, ...halfLoop];
            return (
              <div className="animate-marquee gap-6 py-2">
                {continuousProjects.map((proj, idx) => {
                  const projectImageById: Record<string, string> = {
                    'proj-1': '/images/waterproofing/terrace-cool-roof.jpg',
                    'proj-2': '/images/waterproofing/basement-retaining.jpg',
                    'proj-3': '/images/waterproofing/bathroom-wet-area.jpg',
                    'proj-4': '/images/waterproofing/basement-retaining.jpg',
                    'proj-5': '/images/waterproofing/exterior-facade.jpg',
                    'proj-6': '/images/waterproofing/exterior-facade.jpg',
                  };
                  const cardImage = projectImageById[proj.id] || '/images/waterproofing/terrace-cool-roof.jpg';
                  return (
                    <div
                      key={`${proj.id}-${idx}`}
                      className="w-[310px] sm:w-[380px] lg:w-[410px] shrink-0 bg-[#F5F3EE] rounded-[12px] border border-[#E2DFD7] overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {/* Visual Header with Photo */}
                        <div className="relative h-48 overflow-hidden bg-[#171717] p-5 text-white flex flex-col justify-between">
                          <img
                            src={cardImage}
                            alt={proj.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/30 to-[#171717]/40" />
                          <div className="relative z-10 flex items-center justify-between">
                            <span className="text-[10px] font-semibold uppercase tracking-widest bg-white/20 backdrop-blur-md border border-white/25 px-3 py-1 rounded-full">
                              {proj.category}
                            </span>
                            <span className="text-xs font-semibold bg-white/90 text-[#171717] px-2.5 py-0.5 rounded-full">
                              {proj.areaSqFt.toLocaleString()} Sq.Ft.
                            </span>
                          </div>

                          <div className="relative z-10 flex items-center gap-1.5 text-xs text-white/95 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>{proj.location}</span>
                          </div>
                        </div>

                        {/* Project Details */}
                        <div className="p-6">
                          <h3 className="text-lg font-medium text-[#171717] mb-3 group-hover:text-[#F47721] transition-colors">
                            {proj.title}
                          </h3>

                          <div className="flex flex-col gap-2.5 text-xs text-[#555555] mb-4">
                            <div className="flex items-start gap-2">
                              <Layers className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                              <span><strong className="text-[#171717]">System:</strong> {proj.systemUsed}</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                              <span><strong className="text-[#171717]">Outcome:</strong> {proj.problemSolved}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="px-6 pb-6 pt-3 border-t border-[#E2DFD7] flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#171717] bg-white px-3 py-1 rounded-full border border-[#E2DFD7]">
                          {proj.status}
                        </span>

                        <button
                          onClick={() => onOpenConsultation(`Request details for ${proj.title}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F47721] hover:text-[#171717]"
                        >
                          <span>Inquire Similar</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
