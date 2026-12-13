'use client';

import React from 'react';
import { ShieldCheck, Layers, Wrench } from 'lucide-react';

interface BrandEntry {
  name: string;
  category: string;
  logo: string;
  tileBg?: string;
}

const MATERIALS_AND_CHEMICALS: BrandEntry[] = [
  {
    name: 'CenturyPly',
    category: 'IS:710 BWP Marine Plywood',
    logo: '/images/brands/centuryply.png',
  },
  {
    name: 'Saint-Gobain',
    category: 'Gyproc Ceilings & Glass',
    logo: '/images/brands/saint-gobain.png',
  },
  {
    name: 'Asian Paints',
    category: 'Damp-Guard & Luxury Finishes',
    logo: '/images/brands/asian-paints.jpg',
  },
  {
    name: 'Pidilite (Dr. Fixit)',
    category: 'Dr. Fixit Waterproofing Systems',
    logo: '/images/brands/pidilite.svg',
  },
  {
    name: 'Fosroc',
    category: 'Structural Construction Chemicals',
    logo: '/images/brands/fosroc.jpg',
  },
  {
    name: 'Sika',
    category: 'Industrial Sealants & Membranes',
    logo: '/images/brands/sika.svg',
  },
];

const HARDWARE_AND_BATHWARE: BrandEntry[] = [
  {
    name: 'Hettich',
    category: 'German Modular Systems',
    logo: '/images/brands/hettich.svg',
  },
  {
    name: 'Blum',
    category: 'Soft-Close Hinges & Lift Systems',
    logo: '/images/brands/blum.png',
    tileBg: 'bg-[#EB6909]',
  },
  {
    name: 'Häfele',
    category: 'Architectural Hardware & Lighting',
    logo: '/images/brands/hafele.png',
  },
  {
    name: 'Jaquar Group',
    category: 'Sanitaryware & Luxury Bath Fittings',
    logo: '/images/brands/jaquar.png',
  },
];

function BrandTile({ brand }: { brand: BrandEntry }) {
  return (
    <div className="bg-white rounded-[12px] p-4 border border-[#E2DFD7] hover:border-[#D4AF37] shadow-[0_2px_12px_rgba(23,23,23,0.03)] hover:shadow-[0_10px_24px_rgba(212,175,55,0.14)] transition-all flex flex-col items-center text-center group">
      <div
        className={`w-full h-20 rounded-[8px] px-4 py-3 flex items-center justify-center overflow-hidden border border-[#F0ECE3] ${
          brand.tileBg || 'bg-white'
        }`}
      >
        <img
          src={brand.logo}
          alt={brand.name}
          className="max-h-14 max-w-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-3">
        <div className="font-heading font-semibold text-xs sm:text-sm text-[#171717]">
          {brand.name}
        </div>
        <div className="text-[11px] text-[#555555] mt-0.5 leading-snug">{brand.category}</div>
      </div>
    </div>
  );
}

export default function PartnerBrandLogos() {
  return (
    <div className="space-y-8 text-left">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-[#FAF6EC] border border-[#D4AF37]/50 text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B84B1D]" />
            <span>Authorized Materials &amp; Hardware</span>
          </div>
          <h3 className="text-2xl sm:text-[34px] font-semibold text-[#171717] leading-[1.15]">
            Built Exclusively With Original Certified Brands
          </h3>
        </div>
        <p className="text-sm text-[#555555] max-w-md leading-relaxed">
          Every project uses manufacturer-backed plywood, German modular fittings, waterproofing membranes, and architectural finishes with full batch traceability.
        </p>
      </div>

      {/* Categorized Brand Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Panel 1: Structural Materials, Finishes & Waterproofing (7 cols) */}
        <div className="lg:col-span-7 bg-[#F5F3EE] rounded-[16px] p-5 sm:p-6 border border-[#E2DFD7]">
          <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E2DFD7]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-white border border-[#D4AF37]/50 flex items-center justify-center text-[#B84B1D]">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm sm:text-base text-[#171717]">
                  Plywood, Boards, Paints &amp; Waterproofing
                </h4>
                <p className="text-[11px] text-[#555555]">IS:710 BWP Timber, Gypsum &amp; Construction Chemistry</p>
              </div>
            </div>
            <span className="hidden sm:inline-flex text-[11px] font-semibold bg-white border border-[#E2DFD7] text-[#171717] px-3 py-1 rounded-full">
              6 Authorized Lines
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {MATERIALS_AND_CHEMICALS.map((brand) => (
              <BrandTile key={brand.name} brand={brand} />
            ))}
          </div>
        </div>

        {/* Panel 2: Architectural Hardware, Fittings & Bathware (5 cols) */}
        <div className="lg:col-span-5 bg-[#F5F3EE] rounded-[16px] p-5 sm:p-6 border border-[#E2DFD7]">
          <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E2DFD7]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-white border border-[#D4AF37]/50 flex items-center justify-center text-[#8C6D14]">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm sm:text-base text-[#171717]">
                  Modular Hardware &amp; Bathware
                </h4>
                <p className="text-[11px] text-[#555555]">Precision Soft-Close Hinges, Fittings &amp; Sanitary</p>
              </div>
            </div>
            <span className="hidden sm:inline-flex text-[11px] font-semibold bg-white border border-[#E2DFD7] text-[#171717] px-3 py-1 rounded-full">
              4 OEM Partners
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {HARDWARE_AND_BATHWARE.map((brand) => (
              <BrandTile key={brand.name} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
