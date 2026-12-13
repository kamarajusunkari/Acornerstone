'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/data';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const pageLinks = [
    { name: 'Home', href: '/' },
    { name: 'Water Proofing', href: '/waterproofing' },
    { name: 'Interior', href: '/interior' },
    { name: 'Construction Works', href: '/construction-works' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const divisionHighlights = [
    { name: 'Roof & Terrace Waterproofing', href: '/waterproofing#services' },
    { name: 'Basement & Tank Sealing', href: '/waterproofing#diagnostic' },
    { name: 'Modular Kitchens & Wardrobes', href: '/interior#services' },
    { name: 'False Ceilings & Damp-Proof Finishes', href: '/interior#inspirations' },
    { name: 'Turnkey Building Construction', href: '/construction-works#services' },
    { name: 'Concrete Repair & Retrofitting', href: '/construction-works#specs' },
  ];

  return (
    <footer className="bg-[#171717] text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Info Column â€” Original Approved Logo on Dark Background */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-5">
              <img
                src="/a CS (1).png"
                alt="Cornerstone Constructions & Solutions"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[#CCCCCC] leading-relaxed mb-6 max-w-sm">
              Complete waterproofing, interior design, civil construction works, structural rehabilitation, and protective solutions for residential, commercial, and industrial projects.
            </p>

            <div className="p-3.5 bg-white/[0.04] rounded-[10px] border border-white/10 text-xs text-[#D4AF37]">
              <strong className="font-semibold">Built on Trust. Defined by Quality.</strong>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-5">
              Pages
            </h4>
            <ul className="flex flex-col gap-3">
              {pageLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#CCCCCC] hover:text-[#D4AF37] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-5">
              Core Capabilities
            </h4>
            <ul className="flex flex-col gap-3">
              {divisionHighlights.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#CCCCCC] hover:text-[#D4AF37] transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Hub Info */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-5">
              Headquarters
            </h4>
            <div className="flex flex-col gap-3.5 text-sm text-[#CCCCCC]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#D4AF37]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#D4AF37]">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{COMPANY_INFO.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#999999]">
          <p>&copy; {currentYear} Cornerstone Constructions &amp; Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-[#CCCCCC] font-medium">
              Authorized Applicator: Dr. Fixit | Fosroc | MYK Arment
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
