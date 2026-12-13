'use client';

import React from 'react';

interface BrandLogoItem {
  name: string;
  category: string;
  renderLogo: () => React.ReactNode;
}

const BRAND_LOGOS: BrandLogoItem[] = [
  {
    name: 'CenturyPly',
    category: 'BWP Marine Plywood',
    renderLogo: () => (
      <svg viewBox="0 0 180 42" className="h-7 w-auto" aria-label="CenturyPly">
        <rect x="2" y="6" width="28" height="28" rx="6" fill="#C4161C" />
        <path d="M22 14.5a7 7 0 1 0 0 11" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <text x="38" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.3">
          CENTURY<tspan fill="#C4161C">PLY</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Greenply',
    category: 'IS:710 Waterproof Ply',
    renderLogo: () => (
      <svg viewBox="0 0 170 42" className="h-7 w-auto" aria-label="Greenply">
        <rect x="2" y="6" width="28" height="28" rx="6" fill="#1E7F43" />
        <path d="M10 21c4-7 11-7 13-1-2 6-9 6-13 1z" fill="#FFFFFF" />
        <text x="38" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.2">
          GREEN<tspan fill="#1E7F43">PLY</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Hettich',
    category: 'German Fittings',
    renderLogo: () => (
      <svg viewBox="0 0 155 42" className="h-7 w-auto" aria-label="Hettich">
        <rect x="2" y="7" width="26" height="26" rx="4" fill="#171717" />
        <path d="M9 13v14M21 13v14M9 20h12" stroke="#D4AF37" strokeWidth="2.6" strokeLinecap="round" />
        <text x="36" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.4">
          Hettich
        </text>
      </svg>
    ),
  },
  {
    name: 'Blum',
    category: 'Soft-Close Hinges',
    renderLogo: () => (
      <svg viewBox="0 0 140 42" className="h-7 w-auto" aria-label="Blum">
        <rect x="2" y="7" width="32" height="26" rx="5" fill="#E36C19" />
        <text x="8" y="25" fill="#FFFFFF" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="12">
          b
        </text>
        <text x="42" y="26" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="18" letterSpacing="-0.4">
          blum
        </text>
      </svg>
    ),
  },
  {
    name: 'Saint-Gobain',
    category: 'Gyproc Ceilings',
    renderLogo: () => (
      <svg viewBox="0 0 190 42" className="h-7 w-auto" aria-label="Saint-Gobain">
        <path d="M4 29h26L23 13l-6 9-5-5-8 12z" fill="#0066B2" />
        <path d="M4 32h26" stroke="#E1251B" strokeWidth="2.5" strokeLinecap="round" />
        <text x="38" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="14">
          SAINT-<tspan fill="#0066B2">GOBAIN</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Asian Paints',
    category: 'Damp-Guard Emulsions',
    renderLogo: () => (
      <svg viewBox="0 0 180 42" className="h-7 w-auto" aria-label="Asian Paints">
        <circle cx="16" cy="20" r="12" fill="#D9381E" />
        <path d="M11 20c0-3 2.5-5.5 5-5.5 3.5 0 5.5 2.5 5.5 5.5-2.5-1.5-6.5-1.5-10.5 0z" fill="#F9B233" />
        <text x="36" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="14">
          asian<tspan fill="#D9381E">paints</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Dr. Fixit',
    category: 'Waterproofing Shield',
    renderLogo: () => (
      <svg viewBox="0 0 165 42" className="h-7 w-auto" aria-label="Dr. Fixit">
        <rect x="2" y="7" width="28" height="26" rx="6" fill="#B84B1D" />
        <path d="M16 12c3.5 4.5 5.5 7 5.5 10a5.5 5.5 0 1 1-11 0c0-3 2-5.5 5.5-10z" fill="#FDE68A" />
        <text x="38" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="15">
          Dr. <tspan fill="#B84B1D">Fixit</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Fosroc',
    category: 'Structural Chemicals',
    renderLogo: () => (
      <svg viewBox="0 0 155 42" className="h-7 w-auto" aria-label="Fosroc">
        <polygon points="16,6 29,20 16,34 3,20" fill="#F47721" />
        <polygon points="16,13 22,20 16,27 10,20" fill="#FFFFFF" />
        <text x="37" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.8">
          FOSROC
        </text>
      </svg>
    ),
  },
  {
    name: 'MYK Arment',
    category: 'Epoxy Grouts & Tile Fix',
    renderLogo: () => (
      <svg viewBox="0 0 185 42" className="h-7 w-auto" aria-label="MYK Arment">
        <rect x="2" y="7" width="28" height="26" rx="6" fill="#0F766E" />
        <path d="M9 26V15l7 6 7-6v11" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="38" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="14.5">
          MYK <tspan fill="#0F766E">ARMENT</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Häfele',
    category: 'Architectural Hardware',
    renderLogo: () => (
      <svg viewBox="0 0 155 42" className="h-7 w-auto" aria-label="Hafele">
        <rect x="2" y="7" width="26" height="26" rx="4" fill="#991B1B" />
        <path d="M10 13v14M20 13v14M10 20h10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <text x="36" y="25" fill="#171717" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="15.5" letterSpacing="0.5">
          HÄFELE
        </text>
      </svg>
    ),
  },
];

export default function PartnerBrandLogos() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
      {BRAND_LOGOS.map((brand) => (
        <div
          key={brand.name}
          className="bg-[#FAF8F4] hover:bg-white border border-[#E2DFD7] hover:border-[#D4AF37] rounded-[12px] px-4 py-4 flex flex-col items-center justify-center gap-1.5 shadow-[0_2px_10px_rgba(23,23,23,0.03)] transition-all"
        >
          <div className="flex items-center justify-center w-full overflow-hidden">
            {brand.renderLogo()}
          </div>
          <span className="text-[11px] font-medium text-[#7A7267] tracking-wide">
            {brand.category}
          </span>
        </div>
      ))}
    </div>
  );
}
