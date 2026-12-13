'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation?: () => void;
  showMobileBottomBar?: boolean;
}

export default function Navbar({ onOpenConsultation, showMobileBottomBar = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Water Proofing', href: '/' },
    { name: 'Interior', href: '/interior' },
    { name: 'Construction Works', href: '/construction-works' },
  ];

  // /construction-works uses a light ivory (#F5F3EE) hero top; other routes use full-bleed photo heroes
  const isLightHero = pathname === '/construction-works';

  return (
    <>
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-10 transition-all duration-300">
        <div
          className={`max-w-[1500px] mx-auto flex items-center justify-between transition-all duration-300 rounded-full px-4 py-2 backdrop-blur-xl bg-[#171717]/75 border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.28)] ${
            isScrolled
              ? 'xl:bg-[#171717]/75 xl:backdrop-blur-xl xl:border xl:border-white/15 xl:shadow-[0_8px_32px_rgba(0,0,0,0.28)] xl:px-6 xl:py-2'
              : 'xl:bg-transparent xl:backdrop-blur-none xl:border-transparent xl:shadow-none xl:px-2 xl:py-1'
          }`}
        >
          {/* Brand Logo -> Home */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Cornerstone Constructions & Solutions Home">
            <img
              src="/Untitled%20(1000%20x%20200%20px).png"
              alt="Cornerstone Constructions & Solutions"
              className="h-9 sm:h-10 xl:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Middle Navigation — Curved Pill Items */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/' || pathname === '/waterproofing'
                  : pathname === link.href;

              const activeClasses = isScrolled
                ? 'text-[#171717] bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.2)] font-semibold'
                : isLightHero
                ? 'text-[#171717] bg-white border border-[#E2DFD7] shadow-xs font-semibold'
                : 'text-[#171717] bg-white/95 shadow-sm font-semibold';

              const inactiveClasses = isScrolled
                ? 'text-white/85 hover:text-white hover:bg-white/15'
                : isLightHero
                ? 'text-[#171717]/80 hover:text-[#171717] hover:bg-white/70'
                : 'text-white/90 hover:text-white hover:bg-white/15 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]';

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[15px] font-medium px-6 py-2 rounded-full transition-all ${
                    isActive ? activeClasses : inactiveClasses
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`flex items-center gap-2 text-[15px] font-semibold px-6 py-2.5 rounded-full transition-all ${
                isScrolled
                  ? 'bg-white/95 hover:bg-white text-[#171717] border border-white/25 shadow-sm'
                  : 'bg-white/95 hover:bg-white text-[#171717] border border-[#E2DFD7] shadow-sm'
              }`}
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white shadow-xs focus:outline-none shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-4 top-[76px] bg-[#171717]/90 backdrop-blur-xl rounded-[16px] border border-white/15 shadow-2xl px-6 py-6">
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
                    className={`text-[15px] font-medium py-2.5 px-4 rounded-full transition-all ${
                      isActive
                        ? 'bg-white/95 text-[#171717] font-semibold'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/15 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white text-[15px] font-semibold py-3 rounded-full shadow-sm"
                >
                  Contact
                </a>
                {onOpenConsultation && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[15px] font-semibold py-3 rounded-full transition-colors"
                  >
                    Get a Free Consultation
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Dark Glassmorphism Navigation Pill — Revealed After Hero */}
      <nav
        aria-label="Mobile Bottom Navigation"
        aria-hidden={!showMobileBottomBar}
        className={`xl:hidden fixed bottom-3 inset-x-3 z-50 bg-[#171717]/80 backdrop-blur-xl p-1.5 rounded-full border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.32)] grid grid-cols-3 gap-1 transition-all duration-300 ${
          showMobileBottomBar
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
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
                  ? 'text-[#171717] bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.2)] font-semibold'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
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
