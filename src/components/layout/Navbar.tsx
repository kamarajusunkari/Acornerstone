'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation?: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Water Proofing', href: '/' },
    { name: 'Interior', href: '/interior' },
    { name: 'Construction Works', href: '/construction-works' },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* Brand Logo -> Home */}
        <Link href="/" className="flex items-center p-1" aria-label="Cornerstone Constructions & Solutions Home">
          <img
            src="/a CS.png"
            alt="Cornerstone Constructions & Solutions"
            className="h-11 w-auto object-contain rounded-[8px]"
          />
        </Link>

        {/* Desktop Navigation Links — Only 3 Pages in Header */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-1 bg-white/95 backdrop-blur-md p-1.5 rounded-[12px] border border-[#E2DFD7] shadow-[0_4px_20px_rgba(23,23,23,0.06)]"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/' || pathname === '/waterproofing'
                : pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[15px] font-medium px-5 py-2 rounded-[8px] transition-all ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#F47721] via-[#DC5A1B] to-[#B84116] shadow-[0_3px_12px_rgba(212,85,27,0.3)]'
                    : 'text-[#555555] hover:text-[#171717] hover:bg-[#FAF6EC]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Button (Gold Shade -> Orange/Brick on hover, zero black) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="flex items-center gap-2 bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] hover:from-[#F47721] hover:to-[#B84116] text-[#171717] hover:text-white text-[15px] font-semibold px-6 py-2.5 rounded-[10px] shadow-[0_4px_16px_rgba(212,175,55,0.35)] transition-all"
          >
            <span>Contact</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2.5 rounded-[10px] bg-white border border-[#D4AF37]/60 text-[#171717] shadow-sm focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-4 top-[72px] bg-white rounded-[12px] border border-[#E2DFD7] shadow-lg px-6 py-6">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/' || pathname === '/waterproofing'
                  : pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-[15px] font-medium py-2.5 px-3 rounded-[8px] transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white'
                      : 'text-[#171717] hover:bg-[#FAF6EC]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#E2DFD7] flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8C962] to-[#B89026] text-[#171717] text-[15px] font-semibold py-3 rounded-[10px] shadow-sm"
              >
                Contact
              </a>
              {onOpenConsultation && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="flex items-center justify-center gap-2 bg-white hover:bg-[#FAF6EC] text-[#171717] border border-[#D4AF37]/60 text-[15px] font-semibold py-3 rounded-[10px] transition-colors"
                >
                  Get a Free Consultation
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
