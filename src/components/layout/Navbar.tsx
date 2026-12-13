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
    <>
      <header className="fixed top-4 left-0 right-0 z-50 transition-all duration-300">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Logo -> Home */}
          <Link href="/" className="flex items-center p-1" aria-label="Cornerstone Constructions & Solutions Home">
            <img
              src="/a CS.png"
              alt="Cornerstone Constructions & Solutions"
              className="h-11 w-auto object-contain rounded-[8px]"
            />
          </Link>

          {/* Desktop Middle Header — Transparent Glassmorphism Curved Pill */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-1 bg-white/35 backdrop-blur-xl px-2 py-1.5 rounded-full border border-white/45 shadow-[0_8px_32px_rgba(23,23,23,0.08)]"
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
                  className={`text-[15px] font-medium px-6 py-2 rounded-full transition-all ${
                    isActive
                      ? 'text-[#171717] bg-white/90 shadow-[0_2px_8px_rgba(23,23,23,0.06)] font-semibold'
                      : 'text-[#171717]/80 hover:text-[#171717] hover:bg-white/40'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Button — Clean Low-Color White/Gold */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="flex items-center gap-2 bg-white/85 hover:bg-white backdrop-blur-md text-[#171717] border border-white/60 text-[15px] font-semibold px-6 py-2.5 rounded-full shadow-[0_4px_16px_rgba(23,23,23,0.08)] transition-all"
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-[10px] bg-white/75 backdrop-blur-md border border-white/60 text-[#171717] shadow-sm focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-4 top-[72px] bg-white/90 backdrop-blur-xl rounded-[12px] border border-white/60 shadow-lg px-6 py-6">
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
                        ? 'bg-[#F5F3EE] text-[#171717] font-semibold border border-[#E2DFD7]'
                        : 'text-[#555555] hover:bg-[#F5F3EE]'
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
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white text-[15px] font-semibold py-3 rounded-[10px] shadow-sm"
                >
                  Contact
                </a>
                {onOpenConsultation && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="flex items-center justify-center gap-2 bg-white hover:bg-[#F5F3EE] text-[#171717] border border-[#E2DFD7] text-[15px] font-semibold py-3 rounded-[10px] transition-colors"
                  >
                    Get a Free Consultation
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Glassmorphism Navigation Pill */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="xl:hidden fixed bottom-3 inset-x-3 z-50 bg-white/45 backdrop-blur-xl p-1.5 rounded-full border border-white/55 shadow-[0_8px_32px_rgba(23,23,23,0.12)] grid grid-cols-3 gap-1"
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
              className={`text-[12px] sm:text-[13px] font-medium py-2.5 px-3 rounded-full text-center truncate transition-all ${
                isActive
                  ? 'text-[#171717] bg-white/90 shadow-[0_2px_8px_rgba(23,23,23,0.08)] font-semibold'
                  : 'text-[#171717]/80 hover:text-[#171717] hover:bg-white/40'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
