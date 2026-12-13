'use client';

import React, { useState } from 'react';
import { SERVICES_DATA } from '@/lib/data';
import { ServiceItem } from '@/lib/types';
import ServiceDetailModal from './ServiceDetailModal';
import {
  Home,
  Sun,
  Droplets,
  Layers,
  FlaskConical,
  Wrench,
  Activity,
  Shield,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const serviceIcons: { [key: string]: React.ReactNode } = {
  Home: <Home className="w-6 h-6" />,
  Sun: <Sun className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  Beaker: <FlaskConical className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
};

interface ServicesGridProps {
  onOpenConsultation: (servicePreset?: string) => void;
}

export default function ServicesGrid({ onOpenConsultation }: ServicesGridProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Our Comprehensive Scope</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Complete Waterproofing &amp; Construction Solutions
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            From foundation to terrace, we deploy scientifically proven construction chemicals and precision application techniques.
          </p>
        </div>

        {/* 8 Services Grid with Real Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => {
            const serviceImageById: Record<string, string> = {
              'roof-waterproofing': '/images/waterproofing/roof-membrane-application.jpg',
              'terrace-waterproofing': '/images/waterproofing/terrace-cool-roof.jpg',
              'bathroom-waterproofing': '/images/waterproofing/bathroom-wet-area.jpg',
              'basement-waterproofing': '/images/waterproofing/basement-retaining.jpg',
              'construction-chemicals': '/images/waterproofing/shop-showroom.jpg',
              'concrete-repair': '/images/waterproofing/moisture-inspection.jpg',
              'crack-repair': '/images/waterproofing/roof-membrane-application.jpg',
              'protective-coatings': '/images/waterproofing/exterior-facade.jpg',
            };
            const cardImg = serviceImageById[service.id] || '/images/waterproofing/terrace-cool-roof.jpg';
            return (
            <div
              key={service.id}
              className="bg-white rounded-[12px] overflow-hidden border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group relative"
            >
              <div>
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={cardImg}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/60 via-[#171717]/15 to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-[8px] bg-white/95 border border-[#D4AF37]/40 text-[#171717] flex items-center justify-center shadow-xs">
                    {serviceIcons[service.iconName] || <Shield className="w-4 h-4" />}
                  </div>
                  <span className="font-heading font-semibold text-xl text-white/90 absolute top-3 right-4 select-none">
                    {service.num}
                  </span>
                  <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold uppercase tracking-wider text-[#171717] bg-white/95 px-2.5 py-0.5 rounded-full">
                    {service.tag}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-medium text-[#171717] mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#555555] leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Action */}
              <div className="px-5 pb-5">
                <button
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#F47721] pt-3 border-t border-[#E2DFD7] transition-colors w-full justify-between"
                >
                  <span>Explore Technical Scope</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectConsultation={(title) => onOpenConsultation(title)}
      />
    </section>
  );
}
