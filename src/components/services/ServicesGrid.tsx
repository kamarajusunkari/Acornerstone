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

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-[12px] p-6 border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Large Number Watermark */}
              <span className="font-heading font-semibold text-3xl text-[#E2DFD7] group-hover:text-[#D4AF37]/40 absolute top-4 right-5 transition-colors select-none">
                {service.num}
              </span>

              <div>
                {/* Service Icon */}
                <div className="w-11 h-11 rounded-[8px] bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center mb-5 transition-colors">
                  {serviceIcons[service.iconName] || <Shield className="w-5 h-5" />}
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#171717] bg-[#F5F3EE] border border-[#E2DFD7] px-2.5 py-1 rounded-[8px] mb-2.5 inline-block">
                  {service.tag}
                </span>

                <h3 className="text-lg font-medium text-[#171717] mb-2 pr-6">
                  {service.title}
                </h3>

                <p className="text-sm text-[#555555] leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>
              </div>

              {/* Card Action */}
              <button
                onClick={() => setSelectedService(service)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#F47721] pt-3 border-t border-[#E2DFD7] transition-colors w-full justify-between"
              >
                <span>Explore Technical Scope</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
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
