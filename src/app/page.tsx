'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { MessageCircle, ArrowDown, CloudRain, Droplets, Waves, Home, AlertTriangle, ShieldAlert, Thermometer, Wind } from 'lucide-react';

export default function HomePage() {
  const [activeBrandTab, setActiveBrandTab] = useState('drfixit');

  const problems = [
    { icon: CloudRain, title: "Roof Leakages", desc: "Water dripping from the ceiling during heavy rains." },
    { icon: Droplets, title: "Wall Dampness", desc: "Ugly wet patches and peeling paint on interior walls." },
    { icon: Waves, title: "Bathroom Seepage", desc: "Leakage from bathroom floors to the room below." },
    { icon: Home, title: "Basement Flooding", desc: "Groundwater entering the basement walls and floor." },
    { icon: AlertTriangle, title: "Terrace Cracks", desc: "Visible cracks on the terrace allowing water ingress." },
    { icon: ShieldAlert, title: "Tank Leakages", desc: "Continuous water loss from underground or overhead tanks." },
    { icon: Thermometer, title: "Exterior Peeling", desc: "Exterior paint blistering due to weather exposure." },
    { icon: Wind, title: "Balcony Seepage", desc: "Water pooling and seeping through balcony tiles." }
  ];

  const drFixitProducts = [
    { name: "LW+ (Liquid Waterproofing)", desc: "Integral waterproofing liquid for concrete and mortar.", category: "Admixture" },
    { name: "URP (SBR Latex)", desc: "Multipurpose SBR latex for waterproofing and repairs.", category: "Repair & Waterproofing" },
    { name: "Roofseal", desc: "Elastomeric liquid applied waterproofing membrane for roofs.", category: "Roof Coating" },
    { name: "Pidifin 2K", desc: "Acrylic cementitious waterproof coating for bathrooms and wet areas.", category: "Cementitious" },
    { name: "Raincoat", desc: "Elastomeric waterproof coating for exterior walls.", category: "Exterior Coating" },
    { name: "Bitufix", desc: "Emulsified bitumen for foundations and retaining walls.", category: "Bituminous" }
  ];

  const fosrocProducts = [
    { name: "Brushbond", desc: "Acrylic polymer modified cementitious waterproofing coating.", category: "Cementitious" },
    { name: "Conplast WL", desc: "Liquid waterproofing admixture for concrete.", category: "Admixture" },
    { name: "Nitoproof", desc: "Liquid applied bituminous waterproofing membrane.", category: "Bituminous" },
    { name: "Renderoc", desc: "High performance concrete repair mortars.", category: "Repair" }
  ];

  return (
    <main className="min-h-screen bg-white text-[#17181C] relative selection:bg-[#B83A20] selection:text-white">
      {/* Top Header & Navbar */}
      <Navbar onOpenConsultation={() => {}} />

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero%20bannnn.webp')` }}
      >
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-[1400px] mx-auto text-center mt-12 flex flex-col items-center">
          <div className="w-full lg:w-[80%] mx-auto flex flex-col items-center">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-lg leading-tight">
              Protecting Your Structures with <span className="text-green-300">Advanced Waterproofing</span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md font-light leading-relaxed">
              Turn disconnected vulnerabilities into robust, long-lasting defenses. We provide industry-leading solutions to safeguard your buildings against water damage.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3.5 rounded-full font-medium text-lg transition-all shadow-lg hover:shadow-xl"
              >
                Get an Estimate
              </a>
              <a 
                href="#services" 
                className="bg-transparent text-white border border-white/50 hover:bg-white/10 px-8 py-3.5 rounded-full font-medium text-lg backdrop-blur-sm transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 bg-white relative" id="problems">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-bold tracking-widest text-[#B83A20] uppercase mb-3 block">
              Identify Your Issue
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Facing Leakages or Dampness?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Water damage can weaken your structure and ruin interiors. Explore the most common problems we solve every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((prob, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#B83A20]/30 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-5 text-[#B83A20] group-hover:scale-110 transition-transform">
                  <prob.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{prob.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {prob.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands & Products Section */}
      <section className="py-24 bg-[#F8FAFC] relative" id="products">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Our Products for the Above Problems
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We partner with industry leaders to bring you the most reliable waterproofing chemicals and systems.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            <button 
              onClick={() => setActiveBrandTab('drfixit')}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${activeBrandTab === 'drfixit' ? 'bg-[#FFCC00] text-black shadow-md scale-105' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'}`}
            >
              Dr. Fixit
            </button>
            <button 
              onClick={() => setActiveBrandTab('fosroc')}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${activeBrandTab === 'fosroc' ? 'bg-[#E3000F] text-white shadow-md scale-105' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'}`}
            >
              Fosroc
            </button>
          </div>

          {/* Tab Content */}
          <div className="w-full">
             {activeBrandTab === 'drfixit' && (
               <div className="animate-in fade-in duration-500">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                   {drFixitProducts.map((prod, idx) => (
                     <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                       <div className="bg-[#FFF8DD] rounded-xl h-40 flex items-center justify-center mb-6 overflow-hidden border border-yellow-100 relative">
                         <span className="font-black text-[#FFCC00] text-3xl tracking-tight opacity-40 group-hover:scale-110 transition-transform duration-500">DR. FIXIT</span>
                       </div>
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{prod.category}</span>
                       <h3 className="text-xl font-bold text-gray-900 mb-3">{prod.name}</h3>
                       <p className="text-sm text-gray-600 mb-6 flex-grow">{prod.desc}</p>
                       <a href="#whatsapp" className="inline-flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-[#FFCC00] hover:text-black text-gray-700 font-medium py-3 rounded-full transition-all duration-300">
                         <MessageCircle className="w-4 h-4" /> Enquire
                       </a>
                     </div>
                   ))}
                 </div>
               </div>
             )}

             {activeBrandTab === 'fosroc' && (
               <div className="animate-in fade-in duration-500">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                   {fosrocProducts.map((prod, idx) => (
                     <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                       <div className="bg-[#FFF0F0] rounded-xl h-40 flex items-center justify-center mb-6 overflow-hidden border border-red-50 relative">
                         <span className="font-black text-[#E3000F] text-3xl tracking-widest opacity-40 group-hover:scale-110 transition-transform duration-500">FOSROC</span>
                       </div>
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{prod.category}</span>
                       <h3 className="text-xl font-bold text-gray-900 mb-3">{prod.name}</h3>
                       <p className="text-sm text-gray-600 mb-6 flex-grow">{prod.desc}</p>
                       <a href="#whatsapp" className="inline-flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-[#E3000F] hover:text-white text-gray-700 font-medium py-3 rounded-full transition-all duration-300">
                         <MessageCircle className="w-4 h-4" /> Enquire
                       </a>
                     </div>
                   ))}
                 </div>
               </div>
             )}
          </div>
          
          {/* Bottom CTA */}
          <div className="mt-20 text-center flex flex-col items-center">
             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-6 text-gray-400">
               <ArrowDown className="w-5 h-5" />
             </div>
             <h4 className="text-xl font-bold text-gray-900 mb-3">Need Help Choosing the Right Product?</h4>
             <p className="text-gray-500 max-w-lg mx-auto">
               Tell us about your waterproofing requirement and our team can help you enquire about suitable products.
             </p>
          </div>
        </div>
      </section>
    </main>
  );
}
