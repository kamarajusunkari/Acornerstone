'use client';

import React from 'react';
import { COMPANY_INFO } from '@/lib/data';
import { ShieldCheck, MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: '3D Anatomy', href: '#storytelling' },
    { name: 'Diagnostic', href: '#diagnostic' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Products', href: '#products' },
    { name: 'Projects', href: '#projects' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const serviceLinks = [
    'Roof Waterproofing',
    'Terrace Waterproofing',
    'Bathroom Waterproofing',
    'Basement Waterproofing',
    'Concrete Repair',
    'Construction Chemicals',
    'Protective Coatings',
    'Crack Repair & Seepage'
  ];

  return (
    <footer className="bg-[#0F1012] text-white pt-20 pb-10 border-t border-gray-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Info Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C84B31] to-[#9E2E16] flex items-center justify-center shadow-md">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg text-white tracking-tight">
                  CORNERSTONE <span className="text-[#B83A20]">SOLUTIONS</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
                  Build. Protect. Enhance.
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              Complete waterproofing, construction chemical, repair, rehabilitation, and protective solutions for residential, commercial, and industrial projects.
            </p>

            <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 text-xs text-[#EEB5A5]">
              <strong>Motto:</strong> Waterproofing Today. Safety Tomorrow.
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#EEB5A5] mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#EEB5A5] mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    className="text-xs text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Hub Info */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#EEB5A5] mb-5">
              Headquarters
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B83A20] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B83A20] shrink-0 mt-0.5" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B83A20] shrink-0 mt-0.5" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B83A20] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} Cornerstone Constructions &amp; Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] text-gray-400 font-semibold">
              Authorized Applicator: Dr. Fixit | Fosroc | MYK Arment
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
