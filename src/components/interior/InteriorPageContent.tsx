'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useConsultation } from '@/components/layout/SiteShell';
import PartnerBrandLogos from '@/components/ui/PartnerBrandLogos';
import CustomDropdown from '@/components/ui/CustomDropdown';
import {
  INTERIOR_OFFERINGS,
  INTERIOR_INSPIRATIONS,
  INTERIOR_SERVICES,
  INTERIOR_PROCESS_STEPS,
  INTERIOR_PROJECTS,
  INTERIOR_TESTIMONIALS,
  INTERIOR_FAQS,
  InteriorService,
  InteriorInspirationItem,
} from '@/lib/division-data';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  Calculator,
  MapPin,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  MessageSquare,
  X,
  Maximize2,
  Layers,
  LampCeiling,
  Paintbrush,
  Grid,
  Bath,
  Building2,
  BadgeCheck,
} from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/images/interior/hero-living.jpg',
    tag: 'Living & Dining Interiors',
  },
  {
    image: '/images/interior/modular-kitchen.jpg',
    tag: 'IS:710 BWP Modular Kitchens',
  },
  {
    image: '/images/interior/master-bedroom.jpg',
    tag: 'Master Suites & Wardrobes',
  },
];

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'modular-kitchens': <Layers className="w-5 h-5" />,
  'false-ceilings': <LampCeiling className="w-5 h-5" />,
  'wall-finishes': <Paintbrush className="w-5 h-5" />,
  'flooring-tiling': <Grid className="w-5 h-5" />,
  'bathroom-interiors': <Bath className="w-5 h-5" />,
  'commercial-fitouts': <Building2 className="w-5 h-5" />,
};

export default function InteriorPageContent() {
  const { openConsultation } = useConsultation();

  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [heroForm, setHeroForm] = useState({
    floorplan: '2 BHK',
    purpose: 'Move In',
    fullName: '',
    phone: '',
  });
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSubmitted, setHeroSubmitted] = useState<{ referenceId: string; whatsappUrl: string } | null>(null);

  const [offeringFilter, setOfferingFilter] = useState<string>('All');
  const [activeRoomTab, setActiveRoomTab] = useState<string>('All');

  const offeringTabsRef = useRef<HTMLDivElement>(null);
  const inspTabsRef = useRef<HTMLDivElement>(null);
  const inspCardsRef = useRef<HTMLDivElement>(null);
  const calcTabsRef = useRef<HTMLDivElement>(null);
  const projectTabsRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement | null>, dir: 'left' | 'right', step = 360) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };
  const [lightboxItem, setLightboxItem] = useState<InteriorInspirationItem | null>(null);
  const [selectedService, setSelectedService] = useState<InteriorService | null>(null);

  const [calcTab, setCalcTab] = useState<'full-home' | 'kitchen' | 'wardrobe'>('full-home');
  const [bhk, setBhk] = useState<'1 BHK' | '2 BHK' | '3 BHK' | '4 BHK+'>('2 BHK');
  const [homePackage, setHomePackage] = useState<'Essential' | 'Comfort' | 'Luxury'>('Comfort');
  const [selectedRooms, setSelectedRooms] = useState<string[]>([
    'Modular Kitchen',
    'Wardrobes',
    'False Ceiling',
    'TV Unit',
    'Bathroom Waterproofing',
  ]);
  const [kitchenLayout, setKitchenLayout] = useState<'L-Shaped' | 'U-Shaped' | 'Parallel' | 'Straight'>('L-Shaped');
  const [kitchenSize, setKitchenSize] = useState<'Compact (8x8)' | 'Standard (10x10)' | 'Spacious (12x12+)'>('Standard (10x10)');
  const [kitchenFinish, setKitchenFinish] = useState<'Laminate' | 'Acrylic' | 'PU Matte'>('Acrylic');
  const [wardrobeType, setWardrobeType] = useState<'Sliding' | 'Swing'>('Sliding');
  const [wardrobeHeight, setWardrobeHeight] = useState<'7 ft Standard' | 'Floor-to-Ceiling + Loft'>('Floor-to-Ceiling + Loft');
  const [wardrobeFinish, setWardrobeFinish] = useState<'Laminate' | 'Fluted Wood + Glass' | 'Acrylic'>('Fluted Wood + Glass');
  const [wardrobeCount, setWardrobeCount] = useState<number>(2);

  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [projectFilter, setProjectFilter] = useState('All');
  const [openFaqId, setOpenFaqId] = useState('int-faq-1');

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroSubmitting(true);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: heroForm.fullName,
          phone: heroForm.phone,
          propertyType: heroForm.floorplan === 'Commercial' ? 'Commercial' : 'Residential',
          serviceCategory: 'Full Home Interior Design',
          problemDescription: `Floorplan: ${heroForm.floorplan}, Purpose: ${heroForm.purpose}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setHeroSubmitted({ referenceId: data.referenceId, whatsappUrl: data.whatsappUrl });
      }
    } catch {
      // ignore fallback
    } finally {
      setHeroSubmitting(false);
    }
  };

  const toggleRoom = (room: string) => {
    setSelectedRooms((prev) =>
      prev.includes(room) ? (prev.length > 1 ? prev.filter((r) => r !== room) : prev) : [...prev, room]
    );
  };

  let calcMin = 0;
  let calcMax = 0;
  let calcSummary = '';

  if (calcTab === 'full-home') {
    const bhkBase: Record<typeof bhk, number> = {
      '1 BHK': 320000,
      '2 BHK': 540000,
      '3 BHK': 780000,
      '4 BHK+': 1120000,
    };
    const pkgFactor: Record<typeof homePackage, number> = {
      Essential: 0.85,
      Comfort: 1.0,
      Luxury: 1.38,
    };
    const roomFactor = 0.55 + selectedRooms.length * 0.09;
    calcMin = Math.round((bhkBase[bhk] * pkgFactor[homePackage] * roomFactor) / 5000) * 5000;
    calcMax = Math.round((calcMin * 1.18) / 5000) * 5000;
    calcSummary = `${bhk} Full Home (${homePackage} Package, ${selectedRooms.join(', ')})`;
  } else if (calcTab === 'kitchen') {
    const layoutBase: Record<typeof kitchenLayout, number> = {
      Straight: 135000,
      'L-Shaped': 185000,
      Parallel: 225000,
      'U-Shaped': 275000,
    };
    const sizeFactor: Record<typeof kitchenSize, number> = {
      'Compact (8x8)': 0.85,
      'Standard (10x10)': 1.0,
      'Spacious (12x12+)': 1.25,
    };
    const finishFactor: Record<typeof kitchenFinish, number> = {
      Laminate: 1.0,
      Acrylic: 1.22,
      'PU Matte': 1.35,
    };
    calcMin = Math.round((layoutBase[kitchenLayout] * sizeFactor[kitchenSize] * finishFactor[kitchenFinish]) / 5000) * 5000;
    calcMax = Math.round((calcMin * 1.15) / 5000) * 5000;
    calcSummary = `${kitchenLayout} Modular Kitchen (${kitchenSize}, ${kitchenFinish} Finish)`;
  } else {
    const typeBase = wardrobeType === 'Sliding' ? 98000 : 82000;
    const heightFactor = wardrobeHeight === 'Floor-to-Ceiling + Loft' ? 1.25 : 1.0;
    const finishFactor: Record<typeof wardrobeFinish, number> = {
      Laminate: 1.0,
      'Fluted Wood + Glass': 1.28,
      Acrylic: 1.22,
    };
    calcMin = Math.round((typeBase * wardrobeCount * heightFactor * finishFactor[wardrobeFinish]) / 5000) * 5000;
    calcMax = Math.round((calcMin * 1.15) / 5000) * 5000;
    calcSummary = `${wardrobeCount}x ${wardrobeType} Wardrobes (${wardrobeHeight}, ${wardrobeFinish})`;
  }

  const filteredOfferings =
    offeringFilter === 'All'
      ? INTERIOR_OFFERINGS
      : offeringFilter === 'Residential' || offeringFilter === 'Commercial'
      ? INTERIOR_OFFERINGS.filter((item) => item.segment === offeringFilter)
      : INTERIOR_OFFERINGS.filter((item) => item.id === offeringFilter);

  const filteredInspirations =
    activeRoomTab === 'All'
      ? INTERIOR_INSPIRATIONS
      : INTERIOR_INSPIRATIONS.filter((item) => item.room === activeRoomTab);

  const filteredProjects =
    projectFilter === 'All'
      ? INTERIOR_PROJECTS
      : INTERIOR_PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <>
      {/* 1. EDITORIAL HERO WITH INLINE CONSULTATION CARD */}
      <section className="relative min-h-screen lg:min-h-[106vh] pt-28 sm:pt-32 pb-24 flex items-center overflow-hidden bg-[#171717]">
        {HERO_SLIDES.map((sl, idx) => (
          <img
            key={sl.tag}
            src={sl.image}
            alt={sl.tag}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              heroSlide === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
        {/* Lighter translucent mask so interior photography remains rich & visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/45 via-[#171717]/22 to-[#171717]/10" />

        <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Editorial Copy - First on Mobile & Desktop */}
            <div className="lg:col-span-7 text-white order-1">
              <div className="hidden md:inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white/95 text-xs font-medium uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-6">
                <Sparkles className="w-3.5 h-3.5 text-white/90" />
                <span>Cornerstone Interiors &middot; Architectural Design Studio</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-semibold text-white leading-[1.08] mb-4 sm:mb-5 drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)]">
                Home to timeless,{' '}
                <span className="text-[#E8C962]">moisture-safe</span> interiors.
              </h1>

              <p className="text-sm sm:text-lg text-white/95 max-w-2xl leading-relaxed mb-6 sm:mb-8 drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]">
                Bespoke modular kitchens, custom wardrobes, architectural ceilings, and full-home turnkey execution &mdash; engineered over damp-proof foundations with a 10-year warranty.
              </p>

              <div className="grid grid-cols-2 sm:inline-flex sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-white font-semibold text-[13px] sm:text-[15px] px-3 sm:px-7 py-3 sm:py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(184,75,29,0.35)] transition-all whitespace-nowrap"
                >
                  <span className="sm:hidden">Calculate Cost</span>
                  <span className="hidden sm:inline">Calculate Interior Cost</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
                <a
                  href="#inspirations"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white/90 hover:bg-white border border-white/60 text-[#171717] font-semibold text-[13px] sm:text-[15px] px-3 sm:px-7 py-3 sm:py-3.5 rounded-[10px] shadow-sm transition-all whitespace-nowrap"
                >
                  <span className="sm:hidden">Explore Gallery</span>
                  <span className="hidden sm:inline">Explore Design Gallery</span>
                </a>
              </div>
            </div>

            {/* Clean Premium Floating Lead Form Card - Below Copy on Mobile, Right on Desktop */}
            <div className="lg:col-span-5 order-2">
              <div className="bg-white/95 backdrop-blur-md rounded-[12px] p-6 sm:p-8 shadow-[0_24px_60px_-12px_rgba(23,23,23,0.28)] border border-white/70 text-[#171717]">
                {heroSubmitted ? (
                  <div className="py-10 text-center flex flex-col items-center">
                    <div className="w-14 h-14 rounded-[10px] bg-[#F5F3EE] text-[#171717] flex items-center justify-center mb-4 border border-[#E2DFD7]">
                      <CheckCircle2 className="w-7 h-7 text-[#C89F2B]" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#555555] bg-[#F5F3EE] border border-[#E2DFD7] px-3 py-1 rounded-[8px] mb-2">
                      REF: {heroSubmitted.referenceId}
                    </span>
                    <h3 className="text-2xl font-semibold text-[#171717] mb-2">
                      Design Consultation Booked
                    </h3>
                    <p className="text-sm text-[#555555] mb-6 leading-relaxed">
                      Our interior architect will call you shortly to schedule your free site visit &amp; 3D floorplan walkthrough.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2.5 w-full">
                      <a
                        href={heroSubmitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white text-sm font-semibold py-3 rounded-[10px]"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <button
                        onClick={() => setHeroSubmitted(null)}
                        className="flex-1 bg-white border border-[#E2DFD7] text-[#171717] text-sm font-semibold py-3 rounded-[10px]"
                      >
                        Book Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleHeroSubmit} className="flex flex-col gap-4">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A7267] block mb-1">
                        Private Design Session
                      </span>
                      <h2 className="text-2xl sm:text-[26px] font-semibold text-[#171717]">
                        Designs for Every Budget
                      </h2>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        Property Type
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {['1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Commercial'].map((fp) => (
                          <button
                            key={fp}
                            type="button"
                            onClick={() => setHeroForm({ ...heroForm, floorplan: fp })}
                            className={`px-3.5 py-1.5 rounded-[8px] text-xs font-medium border transition-all ${
                              heroForm.floorplan === fp
                                ? 'bg-[#F5F3EE] text-[#171717] border-[#B89026]/60 font-semibold shadow-xs'
                                : 'bg-white text-[#555555] border-[#E6E4DF] hover:border-[#CFCBC2]'
                            }`}
                          >
                            {fp}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        Purpose
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Move In', 'Rent Out', 'Renovate'].map((purp) => (
                          <button
                            key={purp}
                            type="button"
                            onClick={() => setHeroForm({ ...heroForm, purpose: purp })}
                            className={`py-2 rounded-[8px] text-xs font-medium border transition-all ${
                              heroForm.purpose === purp
                                ? 'bg-[#F5F3EE] text-[#171717] border-[#B89026]/60 font-semibold shadow-xs'
                                : 'bg-white text-[#555555] border-[#E6E4DF] hover:border-[#CFCBC2]'
                            }`}
                          >
                            {purp}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={heroForm.fullName}
                        onChange={(e) => setHeroForm({ ...heroForm, fullName: e.target.value })}
                        className="w-full p-3.5 rounded-[8px] border border-[#E6E4DF] bg-[#F8F7F4] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#B89026]/70"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number *"
                        value={heroForm.phone}
                        onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                        className="w-full p-3.5 rounded-[8px] border border-[#E6E4DF] bg-[#F8F7F4] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#B89026]/70"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={heroSubmitting}
                      className="w-full bg-gradient-to-r from-[#D96B27] to-[#B84B1D] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_18px_rgba(184,75,29,0.28)] transition-all flex items-center justify-center gap-2 mt-1"
                    >
                      <span>{heroSubmitting ? 'Booking Session...' : 'Get Free Quote'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-xs text-center text-[#7A7267]">
                      Includes complimentary laser measurement &amp; moisture audit.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Carousel Dots */}
        <div
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-[#171717]/30 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/20"
          role="tablist"
          aria-label="Hero showcase slides"
        >
          {HERO_SLIDES.map((sl, idx) => (
            <button
              key={sl.tag}
              type="button"
              onClick={() => setHeroSlide(idx)}
              aria-label={`Show ${sl.tag}`}
              aria-selected={heroSlide === idx}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                heroSlide === idx
                  ? 'w-8 bg-gradient-to-r from-[#E8C962] to-[#D4AF37]'
                  : 'w-2.5 bg-white/65 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. TRUST & GUARANTEE STRIP */}
      <section className="bg-[#F5F3EE] border-b border-[#E2DFD7] py-9">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { icon: Clock, title: '45-Day Move-In*', sub: 'Guaranteed turnkey delivery' },
              { icon: ShieldCheck, title: 'Flat 10-Yr Warranty*', sub: 'On modular ply & hardware' },
              { icon: BadgeCheck, title: '146 Quality Checks', sub: 'Includes dampness & plumbing test' },
              { icon: Award, title: 'No Hidden Costs', sub: 'Itemized transparent BOQ' },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-2 sm:gap-3.5 min-w-0">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-[8px] sm:rounded-[10px] bg-white border border-[#E2DFD7] flex items-center justify-center text-[#171717] shrink-0">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                </div>
                <div className="min-w-0">
                  <div className="font-heading font-semibold text-[11px] sm:text-base text-[#171717] whitespace-nowrap leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[10.5px] sm:text-xs text-[#555555] leading-snug mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ONE-STOP SHOP FOR RESIDENTIAL & COMMERCIAL INTERIORS */}
      <section id="services" className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] mb-2 block">
              What We Offer &middot; Homes &amp; All Commercials
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
              One-stop shop for residential &amp; commercial interiors
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              From homes, modular kitchens, and villas to shopping malls, showrooms, office rooms, clinics, and hotels &mdash; we design and execute every interior space under one roof.
            </p>
          </div>

          {/* Offering Tabs Carousel */}
          <div className="relative flex items-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => scrollCarousel(offeringTabsRef, 'left', 220)}
              aria-label="Previous offering category"
              className="w-8 h-8 rounded-full bg-[#F5F3EE] hover:bg-white border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div
              ref={offeringTabsRef}
              className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 flex-1"
            >
              {[
                { id: 'All', label: 'All Spaces' },
                { id: 'Residential', label: 'Homes & Villas' },
                { id: 'Commercial', label: 'All Commercials' },
                { id: 'modular-interiors', label: 'Modular Kitchens & Wardrobes' },
                { id: 'office-interiors', label: 'Corporate Offices & Workspaces' },
                { id: 'showroom-retail', label: 'Showrooms & Retail' },
                { id: 'shopping-malls', label: 'Shopping Malls & Multiplexes' },
                { id: 'hospitality-clinics', label: 'Hotels, Clinics & Suites' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOfferingFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all shrink-0 snap-start whitespace-nowrap ${
                    offeringFilter === tab.id
                      ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026] shadow-xs'
                      : 'bg-[#F5F3EE] text-[#555555] border-[#E2DFD7] hover:border-[#D4AF37] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollCarousel(offeringTabsRef, 'right', 220)}
              aria-label="Next offering category"
              className="w-8 h-8 rounded-full bg-[#F5F3EE] hover:bg-white border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Offering Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredOfferings.map((offer) => (
              <div
                key={offer.id}
                onClick={() => openConsultation(`Interior Enquiry: ${offer.title}`)}
                className="group cursor-pointer bg-[#F5F3EE] rounded-[12px] overflow-hidden border border-[#E2DFD7] hover:border-[#D4AF37] shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-[#171717] text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                        {offer.tag}
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          offer.segment === 'Commercial'
                            ? 'bg-gradient-to-r from-[#D96B27] to-[#B84B1D] text-white'
                            : 'bg-[#E8C962]/95 text-[#171717]'
                        }`}
                      >
                        {offer.segment}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-[#171717] mb-1">
                      {offer.title}
                    </h3>
                    <p className="text-xs font-medium text-[#B84B1D] mb-2">{offer.subtitle}</p>
                    <p className="text-sm text-[#555555] leading-relaxed">{offer.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 flex items-center justify-between border-t border-[#E2DFD7]">
                  <span className="text-xs font-semibold text-[#171717]">{offer.startingLabel}</span>
                  <span className="w-8 h-8 rounded-[8px] bg-white border border-[#D4AF37]/50 group-hover:bg-gradient-to-br group-hover:from-[#F47721] group-hover:to-[#B84116] group-hover:text-white group-hover:border-transparent flex items-center justify-center transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSPIRATION FOR HOME & COMMERCIAL INTERIOR DESIGNS */}
      <section id="inspirations" className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] mb-2 block">
                Design Ideas &amp; Room Gallery
              </span>
              <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] leading-[1.15]">
                Inspiration for home &amp; commercial interior designs
              </h2>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                onClick={() => openConsultation('Custom Interior Design')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#F47721] transition-colors"
              >
                <span>Talk to a Designer</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(inspCardsRef, 'left', 420)}
                  aria-label="Scroll design gallery left"
                  className="w-10 h-10 rounded-full bg-white border border-[#E2DFD7] hover:border-[#D4AF37] text-[#171717] flex items-center justify-center shadow-xs transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(inspCardsRef, 'right', 420)}
                  aria-label="Scroll design gallery right"
                  className="w-10 h-10 rounded-full bg-white border border-[#E2DFD7] hover:border-[#D4AF37] text-[#171717] flex items-center justify-center shadow-xs transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Room Tabs Carousel */}
          <div className="relative flex items-center gap-2 mb-7">
            <button
              type="button"
              onClick={() => scrollCarousel(inspTabsRef, 'left', 220)}
              aria-label="Previous room category"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FAF6EC] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div
              ref={inspTabsRef}
              className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 flex-1"
            >
              {['All', 'Living Room', 'Modular Kitchen', 'Bedroom', 'Wardrobe', 'Dining & Pooja', 'Bathroom', 'Commercial'].map(
                (room) => (
                  <button
                    key={room}
                    type="button"
                    onClick={() => {
                      setActiveRoomTab(room);
                      inspCardsRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all shrink-0 snap-start whitespace-nowrap ${
                      activeRoomTab === room
                        ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026] shadow-xs'
                        : 'bg-white text-[#555555] border-[#E2DFD7] hover:border-[#D4AF37] hover:text-[#171717]'
                    }`}
                  >
                    {room}
                  </button>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => scrollCarousel(inspTabsRef, 'right', 220)}
              aria-label="Next room category"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FAF6EC] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Inspiration Cards Carousel */}
          <div
            ref={inspCardsRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
          >
            {filteredInspirations.map((item) => (
              <div
                key={item.id}
                className="w-[84%] sm:w-[47%] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)] shrink-0 snap-start bg-white rounded-[12px] overflow-hidden border border-[#E2DFD7] shadow-sm hover:border-[#D4AF37] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Preview ${item.title}`}
                      className="absolute top-3 right-3 w-8 h-8 rounded-[8px] bg-[#171717]/75 hover:bg-[#171717] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="absolute bottom-3 left-3 bg-[#171717]/85 text-white text-[10px] font-medium px-2.5 py-1 rounded-[8px]">
                      {item.room} &middot; {item.dimensions}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B84B1D]">
                      {item.style}
                    </span>
                    <h3 className="font-heading font-medium text-base text-[#171717] mt-1 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#555555]">{item.highlight}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    onClick={() => openConsultation(`Design Quote: ${item.title}`)}
                    className="w-full py-2.5 rounded-[10px] bg-white hover:bg-gradient-to-r hover:from-[#F47721] hover:to-[#B84116] text-[#171717] hover:text-white border border-[#D4AF37]/60 hover:border-transparent text-xs font-semibold transition-all"
                  >
                    Get Free Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3-TAB INTERACTIVE PRICE CALCULATOR */}
      <section id="estimator" className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.15em] px-4 py-1.5 rounded-[8px] mb-4">
              <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Interior Price Calculators</span>
            </div>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
              Get the estimate for your dream home
            </h2>
            <p className="text-base text-[#555555]">
              Choose Full Home, Modular Kitchen, or Modular Wardrobe to calculate an instant approximate budget.
            </p>
          </div>

          <div className="relative flex items-center justify-center gap-2 mb-10 max-w-2xl mx-auto">
            <button
              type="button"
              onClick={() => scrollCarousel(calcTabsRef, 'left', 180)}
              aria-label="Previous calculator tab"
              className="sm:hidden w-8 h-8 rounded-full bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div
              ref={calcTabsRef}
              className="flex sm:justify-center items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 flex-1"
            >
              {[
                { id: 'full-home', label: 'Full Home Interior' },
                { id: 'kitchen', label: 'Modular Kitchen' },
                { id: 'wardrobe', label: 'Modular Wardrobe' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCalcTab(tab.id as typeof calcTab)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-[15px] font-semibold transition-all shrink-0 snap-start whitespace-nowrap ${
                    calcTab === tab.id
                      ? 'bg-gradient-to-r from-[#E8C962] via-[#D4AF37] to-[#B89026] text-[#171717] shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                      : 'bg-white text-[#555555] border border-[#E2DFD7] hover:border-[#D4AF37] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollCarousel(calcTabsRef, 'right', 180)}
              aria-label="Next calculator tab"
              className="sm:hidden w-8 h-8 rounded-full bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-[#F5F3EE] rounded-[12px] border border-[#E2DFD7] shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white rounded-t-[12px] lg:rounded-tr-none lg:rounded-l-[12px] border-b lg:border-b-0 lg:border-r border-[#E2DFD7] flex flex-col gap-6">
              {calcTab === 'full-home' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      01. Select Your BHK Configuration
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={bhk}
                      onChange={(val) => setBhk(val as typeof bhk)}
                      ariaLabel="Select Your BHK Configuration"
                      options={(['1 BHK', '2 BHK', '3 BHK', '4 BHK+'] as const).map((item) => ({
                        value: item,
                        label: item,
                      }))}
                    />
                    <div className="hidden sm:grid sm:grid-cols-4 gap-2.5">
                      {(['1 BHK', '2 BHK', '3 BHK', '4 BHK+'] as const).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setBhk(item)}
                          className={`py-3 rounded-[8px] border text-sm font-semibold transition-all ${
                            bhk === item
                              ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent shadow-sm'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      02. Select Scopes to Include
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={
                        selectedRooms.length === 6
                          ? 'all-6'
                          : selectedRooms.length === 5 && !selectedRooms.includes('Wall Painting')
                          ? 'core-5'
                          : selectedRooms.length === 2 && selectedRooms.includes('Modular Kitchen') && selectedRooms.includes('Wardrobes')
                          ? 'kitchen-wardrobe'
                          : selectedRooms.length === 3 && selectedRooms.includes('Bathroom Waterproofing') && selectedRooms.includes('Wall Painting')
                          ? 'kitchen-bath'
                          : 'core-5'
                      }
                      onChange={(val) => {
                        if (val === 'all-6') {
                          setSelectedRooms(['Modular Kitchen', 'Wardrobes', 'False Ceiling', 'TV Unit', 'Wall Painting', 'Bathroom Waterproofing']);
                        } else if (val === 'core-5') {
                          setSelectedRooms(['Modular Kitchen', 'Wardrobes', 'False Ceiling', 'TV Unit', 'Bathroom Waterproofing']);
                        } else if (val === 'kitchen-wardrobe') {
                          setSelectedRooms(['Modular Kitchen', 'Wardrobes']);
                        } else if (val === 'kitchen-bath') {
                          setSelectedRooms(['Modular Kitchen', 'Wall Painting', 'Bathroom Waterproofing']);
                        }
                      }}
                      ariaLabel="Select Scopes to Include"
                      options={[
                        { value: 'core-5', label: 'Core 5 Scopes', description: 'Kitchen, Wardrobes, Ceiling, TV & Bath' },
                        { value: 'all-6', label: 'All 6 Turnkey Scopes', description: 'Includes full interior wall painting' },
                        { value: 'kitchen-wardrobe', label: 'Modular Kitchen & Wardrobes', description: 'Essential modular woodwork only' },
                        { value: 'kitchen-bath', label: 'Kitchen, Paint & Bath Waterproofing', description: 'Wet-zone + paint upgrade' },
                      ]}
                    />
                    <div className="hidden sm:flex flex-wrap gap-2">
                      {[
                        'Modular Kitchen',
                        'Wardrobes',
                        'False Ceiling',
                        'TV Unit',
                        'Wall Painting',
                        'Bathroom Waterproofing',
                      ].map((rm) => {
                        const active = selectedRooms.includes(rm);
                        return (
                          <button
                            key={rm}
                            type="button"
                            onClick={() => toggleRoom(rm)}
                            className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                              active
                                ? 'bg-gradient-to-r from-[#FAF6EC] to-[#F2DFA8] text-[#171717] border-[#D4AF37]'
                                : 'bg-white text-[#555555] border-[#E2DFD7] hover:border-[#D4AF37]'
                            }`}
                          >
                            <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-[#B84116]' : 'text-[#999999]'}`} />
                            <span>{rm}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      03. Pick Your Package
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={homePackage}
                      onChange={(val) => setHomePackage(val as typeof homePackage)}
                      ariaLabel="Pick Your Package"
                      options={[
                        { value: 'Essential', label: 'Essential', description: 'Smart, durable laminate essentials' },
                        { value: 'Comfort', label: 'Comfort', description: 'IS:710 BWP ply + soft-close + acrylic' },
                        { value: 'Luxury', label: 'Luxury', description: 'Bespoke veneers, PU matte & stone' },
                      ]}
                    />
                    <div className="hidden sm:grid sm:grid-cols-3 gap-3">
                      {[
                        { name: 'Essential', desc: 'Smart, durable laminate essentials' },
                        { name: 'Comfort', desc: 'IS:710 BWP ply + soft-close + acrylic' },
                        { name: 'Luxury', desc: 'Bespoke veneers, PU matte & stone' },
                      ].map((pkg) => (
                        <button
                          key={pkg.name}
                          type="button"
                          onClick={() => setHomePackage(pkg.name as typeof homePackage)}
                          className={`p-4 rounded-[10px] border text-left transition-all ${
                            homePackage === pkg.name
                              ? 'bg-gradient-to-br from-[#FBF5E2] to-[#EFE0B0] text-[#171717] border-[#D4AF37] shadow-sm'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          <div className="text-sm font-semibold text-[#171717]">{pkg.name}</div>
                          <div className="text-xs mt-1 text-[#555555]">
                            {pkg.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {calcTab === 'kitchen' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      01. Select Kitchen Layout
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={kitchenLayout}
                      onChange={(val) => setKitchenLayout(val as typeof kitchenLayout)}
                      ariaLabel="Select Kitchen Layout"
                      options={(['L-Shaped', 'U-Shaped', 'Parallel', 'Straight'] as const).map((layout) => ({
                        value: layout,
                        label: layout,
                      }))}
                    />
                    <div className="hidden sm:grid sm:grid-cols-4 gap-2.5">
                      {(['L-Shaped', 'U-Shaped', 'Parallel', 'Straight'] as const).map((layout) => (
                        <button
                          key={layout}
                          type="button"
                          onClick={() => setKitchenLayout(layout)}
                          className={`py-3 rounded-[8px] border text-sm font-semibold transition-all ${
                            kitchenLayout === layout
                              ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {layout}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      02. Kitchen Dimensions
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={kitchenSize}
                      onChange={(val) => setKitchenSize(val as typeof kitchenSize)}
                      ariaLabel="Kitchen Dimensions"
                      options={(['Compact (8x8)', 'Standard (10x10)', 'Spacious (12x12+)'] as const).map((sz) => ({
                        value: sz,
                        label: sz,
                      }))}
                    />
                    <div className="hidden sm:grid sm:grid-cols-3 gap-2.5">
                      {(['Compact (8x8)', 'Standard (10x10)', 'Spacious (12x12+)'] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setKitchenSize(sz)}
                          className={`py-3 rounded-[8px] border text-xs font-semibold transition-all ${
                            kitchenSize === sz
                              ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026]'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      03. Shutter Finish (Over IS:710 BWP Marine Ply)
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={kitchenFinish}
                      onChange={(val) => setKitchenFinish(val as typeof kitchenFinish)}
                      ariaLabel="Shutter Finish"
                      options={(['Laminate', 'Acrylic', 'PU Matte'] as const).map((fin) => ({
                        value: fin,
                        label: fin,
                      }))}
                    />
                    <div className="hidden sm:grid grid-cols-3 gap-2.5">
                      {(['Laminate', 'Acrylic', 'PU Matte'] as const).map((fin) => (
                        <button
                          key={fin}
                          type="button"
                          onClick={() => setKitchenFinish(fin)}
                          className={`py-3 rounded-[8px] border text-sm font-semibold transition-all ${
                            kitchenFinish === fin
                              ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {fin}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {calcTab === 'wardrobe' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      01. Door Type &amp; Number of Wardrobes
                    </label>
                    <div className="sm:hidden grid grid-cols-2 gap-2.5">
                      <CustomDropdown
                        value={wardrobeType}
                        onChange={(val) => setWardrobeType(val as typeof wardrobeType)}
                        ariaLabel="Door Type"
                        options={[
                          { value: 'Sliding', label: 'Sliding Door' },
                          { value: 'Swing', label: 'Swing Door' },
                        ]}
                      />
                      <CustomDropdown
                        value={String(wardrobeCount)}
                        onChange={(val) => setWardrobeCount(Number(val))}
                        ariaLabel="Number of Wardrobes"
                        options={[1, 2, 3, 4].map((num) => ({
                          value: String(num),
                          label: `${num} Wardrobe${num > 1 ? 's' : ''}`,
                        }))}
                      />
                    </div>
                    <div className="hidden sm:block">
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        {(['Sliding', 'Swing'] as const).map((wt) => (
                          <button
                            key={wt}
                            type="button"
                            onClick={() => setWardrobeType(wt)}
                            className={`py-3 rounded-[8px] border text-sm font-semibold transition-all ${
                              wardrobeType === wt
                                ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent'
                                : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                            }`}
                          >
                            {wt} Door Wardrobe
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between bg-[#F5F3EE] p-3.5 rounded-[8px] border border-[#E2DFD7]">
                        <span className="text-sm font-medium text-[#171717]">Number of Wardrobes</span>
                        <div className="flex items-center gap-2.5">
                          {[1, 2, 3, 4].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setWardrobeCount(num)}
                              className={`w-8 h-8 rounded-[8px] text-xs font-semibold transition-all ${
                                wardrobeCount === num
                                  ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717]'
                                  : 'bg-white border border-[#E2DFD7] text-[#555555]'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      02. Height &amp; Storage
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={wardrobeHeight}
                      onChange={(val) => setWardrobeHeight(val as typeof wardrobeHeight)}
                      ariaLabel="Height & Storage"
                      options={(['7 ft Standard', 'Floor-to-Ceiling + Loft'] as const).map((wh) => ({
                        value: wh,
                        label: wh,
                      }))}
                    />
                    <div className="hidden sm:grid grid-cols-2 gap-3">
                      {(['7 ft Standard', 'Floor-to-Ceiling + Loft'] as const).map((wh) => (
                        <button
                          key={wh}
                          type="button"
                          onClick={() => setWardrobeHeight(wh)}
                          className={`py-3 rounded-[8px] border text-xs font-semibold transition-all ${
                            wardrobeHeight === wh
                              ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026]'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {wh}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      03. Shutter Finish
                    </label>
                    <CustomDropdown
                      className="sm:hidden"
                      value={wardrobeFinish}
                      onChange={(val) => setWardrobeFinish(val as typeof wardrobeFinish)}
                      ariaLabel="Wardrobe Shutter Finish"
                      options={(['Laminate', 'Fluted Wood + Glass', 'Acrylic'] as const).map((wf) => ({
                        value: wf,
                        label: wf,
                      }))}
                    />
                    <div className="hidden sm:grid grid-cols-3 gap-2.5">
                      {(['Laminate', 'Fluted Wood + Glass', 'Acrylic'] as const).map((wf) => (
                        <button
                          key={wf}
                          type="button"
                          onClick={() => setWardrobeFinish(wf)}
                          className={`py-3 rounded-[8px] border text-xs font-semibold transition-all ${
                            wardrobeFinish === wf
                              ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent'
                              : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                          }`}
                        >
                          {wf}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 bg-gradient-to-br from-[#231F1D] via-[#171717] to-[#2B211B] rounded-b-[12px] lg:rounded-bl-none lg:rounded-r-[12px] text-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] block mb-2">
                  Estimated Interior Investment
                </span>
                <div className="font-heading font-semibold text-3xl sm:text-4xl text-white mb-2">
                  ₹{(calcMin / 100000).toFixed(2)}L &ndash; ₹{(calcMax / 100000).toFixed(2)}L
                </div>
                <p className="text-xs text-[#CCCCCC] mb-6 leading-relaxed">{calcSummary}</p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/[0.04] border border-white/10 rounded-[10px] p-3.5">
                    <span className="text-[10px] uppercase tracking-wider text-[#999999] block">Warranty</span>
                    <span className="font-heading font-semibold text-base text-white">Flat 10 Years</span>
                  </div>
                  <div className="bg-white/[0.04] border border-white/10 rounded-[10px] p-3.5">
                    <span className="text-[10px] uppercase tracking-wider text-[#999999] block">Delivery</span>
                    <span className="font-heading font-semibold text-base text-[#D4AF37]">45 Days*</span>
                  </div>
                </div>

                <div className="space-y-2.5 mb-8">
                  {[
                    'IS:710 BWP Marine Plywood & Moisture Check',
                    'Soft-Close Hettich / Blum Hardware',
                    '146-Point Quality Inspection Included',
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs text-[#CCCCCC]">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  openConsultation(
                    `Interior Estimate: ${calcSummary} — ₹${calcMin.toLocaleString('en-IN')}–₹${calcMax.toLocaleString('en-IN')}`
                  )
                }
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_20px_rgba(212,85,27,0.4)] transition-all"
              >
                <span>Get Free Detailed Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
              Five refined steps to your finished home
            </h2>
            <p className="text-base text-[#555555]">
              Seamless design, moisture-safe civil preparation, factory precision, and guaranteed handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INTERIOR_PROCESS_STEPS.map((st, idx) => {
              const active = activeProcessIdx === idx;
              return (
                <button
                  key={st.step}
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`text-left p-6 rounded-[12px] border transition-all flex flex-col justify-between ${
                    active
                      ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FAF0D2] to-[#EFE0B0] text-[#171717] border-[#D4AF37] shadow-sm'
                      : 'bg-white text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-heading font-semibold text-[11px] px-3 py-1 rounded-[8px] inline-block mb-4 ${
                        active ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white' : 'bg-[#F5F3EE] text-[#171717] border border-[#E2DFD7]'
                      }`}
                    >
                      STEP {st.step}
                    </span>
                    <h3 className="text-lg font-medium mb-2 text-[#171717]">
                      {st.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#555555]">
                      {st.description}
                    </p>
                  </div>
                  <div className="text-xs font-semibold mt-4 pt-3 border-t border-[#D4AF37]/40 text-[#B84116]">
                    {st.deliverable}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. SPECIALIZED INTERIOR CAPABILITIES */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Technical Craftsmanship
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
              Engineered Interior Capabilities
            </h2>
            <p className="text-base text-[#555555]">
              Click any discipline below to view board grades, hardware standards, and Cornerstone&apos;s moisture-safe substrate prep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERIOR_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-[#F5F3EE] rounded-[12px] p-7 border border-[#E2DFD7] hover:border-[#D4AF37] shadow-sm transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-[8px] bg-white border border-[#E2DFD7] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#D4AF37] flex items-center justify-center transition-colors">
                      {SERVICE_ICONS[svc.id] || <Layers className="w-5 h-5" />}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#171717] bg-white px-3 py-1 rounded-[8px] border border-[#E2DFD7]">
                      {svc.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-[#171717] mb-2">{svc.title}</h3>
                  <p className="text-sm text-[#555555] leading-relaxed mb-5">{svc.description}</p>
                </div>

                <button
                  onClick={() => setSelectedService(svc)}
                  className="inline-flex items-center justify-between text-xs font-semibold text-[#171717] hover:text-[#F47721] pt-3.5 border-t border-[#E2DFD7] w-full transition-colors"
                >
                  <span>View Specs &amp; Materials ({svc.timeline})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR WORKS — CONTINUOUS PROJECT CAROUSEL */}
      <section id="projects" className="py-12 sm:py-14 bg-[#F5F3EE] border-y border-[#E2DFD7] overflow-hidden">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] mb-2 block">
              Our Works &middot; Real Home &amp; Commercial Tours
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-3 leading-[1.15]">
              Homes &amp; Workspaces Delivered
            </h2>
          </div>

          {/* Works Tabs Carousel */}
          <div className="relative flex items-center justify-center gap-2 mb-10 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => scrollCarousel(projectTabsRef, 'left', 200)}
              aria-label="Previous project category"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FAF6EC] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div
              ref={projectTabsRef}
              className="flex sm:justify-center items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x py-1 flex-1"
            >
              {['All', 'Residential', 'Modular Kitchen', 'Commercial', 'Renovation'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all shrink-0 snap-start whitespace-nowrap ${
                    projectFilter === cat
                      ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026] shadow-xs'
                      : 'bg-white text-[#555555] border-[#E2DFD7] hover:border-[#D4AF37] hover:text-[#171717]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollCarousel(projectTabsRef, 'right', 200)}
              aria-label="Next project category"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FAF6EC] border border-[#E2DFD7] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Continuous Auto-Scrolling Works Marquee */}
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="overflow-hidden">
            {(() => {
              const halfLoop =
                filteredProjects.length >= 3
                  ? filteredProjects
                  : [...filteredProjects, ...filteredProjects, ...filteredProjects];
              const continuousItems = [...halfLoop, ...halfLoop];
              return (
                <div className="animate-marquee gap-6 py-2">
                  {continuousItems.map((proj, idx) => (
                    <div
                      key={`${proj.id}-${idx}`}
                      className="w-[310px] sm:w-[420px] lg:w-[460px] shrink-0 bg-white rounded-[12px] border border-[#E2DFD7] overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="aspect-[16/10] overflow-hidden relative">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-[#171717]/35" />
                          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-white text-[#171717] px-3 py-1 rounded-full">
                              {proj.category}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#E8C962] text-[#171717] px-3 py-1 rounded-full">
                              {proj.budgetTag}
                            </span>
                          </div>
                          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
                            <span className="flex items-center gap-1.5 font-medium">
                              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {proj.location}
                            </span>
                            <span className="font-semibold">{proj.areaSqFt.toLocaleString()} Sq.Ft.</span>
                          </div>
                        </div>
                        <div className="p-5 sm:p-6">
                          <h3 className="text-lg font-medium text-[#171717] mb-2">
                            {proj.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-3 line-clamp-2">
                            <strong className="text-[#171717]">Scope:</strong> {proj.scope}
                          </p>
                          <p className="text-xs text-[#171717] bg-[#F5F3EE] border border-[#E2DFD7] rounded-[8px] p-3 font-medium">
                            <strong>Result:</strong> {proj.outcome}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E2DFD7] flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#171717] bg-[#F5F3EE] border border-[#E2DFD7] px-3 py-1 rounded-full">
                          {proj.status}
                        </span>
                        <button
                          onClick={() => openConsultation(`Similar Interior Project: ${proj.title}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#B84B1D] hover:text-[#171717]"
                        >
                          <span>Book Similar Design</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 9. TRUSTED BRANDS & TESTIMONIALS */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-16 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B84B1D] block mb-2">
              Authorized Materials &amp; Hardware
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#171717] mb-8">
              Trusted Brands We Build With
            </h3>
            <PartnerBrandLogos />
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2 block">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] leading-[1.15]">
              What Homeowners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTERIOR_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#F5F3EE] rounded-[12px] p-7 border border-[#E2DFD7] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base text-[#171717] leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="pt-4 border-t border-[#E2DFD7]">
                  <div className="font-heading font-semibold text-sm text-[#171717]">{t.name}</div>
                  <div className="text-xs text-[#555555]">
                    {t.project} &middot; {t.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INTERIOR FAQS */}
      <section className="py-12 sm:py-14 bg-[#F5F3EE] border-t border-[#E2DFD7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 bg-white border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-[8px] mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>FAQs</span>
              </div>
              <h2 className="text-3xl sm:text-[38px] font-semibold text-[#171717] mb-3 leading-[1.15]">
                Frequently Asked Interior Questions
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">
                Clear answers about our BWP marine ply specifications, damp-proof substrate preparation, timelines, and warranties.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3.5">
              {INTERIOR_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[12px] border transition-colors overflow-hidden bg-white ${
                      isOpen ? 'border-[#D4AF37]' : 'border-[#E2DFD7] hover:border-[#D4AF37]'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                    >
                      <span className="font-heading font-medium text-base sm:text-lg text-[#171717]">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen ? 'bg-gradient-to-br from-[#E8C962] to-[#C89F2B] text-[#171717] rotate-180' : 'bg-[#F5F3EE] text-[#171717]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-[#555555] leading-relaxed">
                        <p className="pt-2 border-t border-[#E2DFD7]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Inspiration Photos */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-[#171717]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[12px] max-w-3xl w-full overflow-hidden shadow-lg relative border border-[#E2DFD7]">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-[8px] bg-[#171717]/80 hover:bg-[#171717] text-white flex items-center justify-center"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[65vh] object-cover"
            />
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {lightboxItem.room} &middot; {lightboxItem.style} &middot; {lightboxItem.dimensions}
                </span>
                <h3 className="text-xl font-semibold text-[#171717] mt-0.5">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#555555] mt-1">{lightboxItem.highlight}</p>
              </div>
              <button
                onClick={() => {
                  const title = lightboxItem.title;
                  setLightboxItem(null);
                  openConsultation(`Design Quote: ${title}`);
                }}
                className="bg-[#F47721] hover:bg-[#d96312] text-white font-semibold text-sm px-6 py-3 rounded-[10px] shrink-0 transition-colors"
              >
                Get Quote for This Look
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Specification Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[12px] max-w-xl w-full p-6 sm:p-8 relative shadow-lg border border-[#E2DFD7] max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-[8px] bg-[#F5F3EE] hover:bg-[#E2DFD7] flex items-center justify-center text-[#171717]"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#171717] bg-[#F5F3EE] border border-[#D4AF37] px-3 py-1 rounded-[8px] inline-block mb-3">
              {selectedService.tag} &middot; {selectedService.timeline}
            </span>
            <h3 className="text-2xl font-semibold text-[#171717] mb-2">{selectedService.title}</h3>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-5">{selectedService.description}</p>

            <div className="p-4 rounded-[10px] bg-[#F5F3EE] border border-[#E2DFD7] mb-5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F47721] block mb-1">
                Moisture-Safe Protocol
              </span>
              <p className="text-sm font-medium text-[#171717]">{selectedService.moistureProtection}</p>
            </div>

            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
              Standard Material Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {selectedService.materials.map((m) => (
                <div
                  key={m}
                  className="flex items-center gap-2 text-xs font-medium text-[#171717] bg-[#F5F3EE] p-2.5 rounded-[8px] border border-[#E2DFD7]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{m}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const title = selectedService.title;
                setSelectedService(null);
                openConsultation(title);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F47721] via-[#DF5D1C] to-[#B84116] hover:brightness-105 text-white font-semibold text-[15px] py-3.5 rounded-[10px] shadow-[0_6px_18px_rgba(212,85,27,0.35)] transition-all"
            >
              <span>Book Free Site Measurement</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
