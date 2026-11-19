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
    <section id="services" className="py-24 bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Comprehensive Scope</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Complete Waterproofing &amp; Construction Solutions
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            From foundation to terrace, we deploy scientifically proven construction chemicals and precision application techniques.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#B83A20] transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Large Number Watermark */}
              <span className="font-heading font-extrabold text-4xl text-gray-200 group-hover:text-[#F7DFD8] absolute top-4 right-5 transition-colors select-none">
                {service.num}
              </span>

              <div>
                {/* Service Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#FBF1EE] text-[#B83A20] group-hover:bg-[#B83A20] group-hover:text-white flex items-center justify-center mb-5 transition-colors shadow-xs">
                  {serviceIcons[service.iconName] || <Shield className="w-6 h-6" />}
                </div>

                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B83A20] bg-[#FBF1EE] px-2.5 py-1 rounded-md mb-2.5 inline-block">
                  {service.tag}
                </span>

                <h3 className="font-heading font-bold text-lg text-[#0F1012] mb-2 pr-6">
                  {service.title}
                </h3>

                <p className="text-xs text-[#6B7280] leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>
              </div>

              {/* Card Action */}
              <button
                onClick={() => setSelectedService(service)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B83A20] group-hover:text-[#9E2E16] pt-3 border-t border-gray-100 transition-colors w-full justify-between"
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
