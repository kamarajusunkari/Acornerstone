'use client';

import React, { useState, useEffect } from 'react';
import { EstimationRequest, EstimationResult } from '@/lib/types';
import { Calculator, Check, ArrowRight, Shield, Clock, FileSpreadsheet, Sparkles } from 'lucide-react';

interface WaterproofingEstimatorProps {
  onOpenConsultation: (details: string) => void;
}

export default function WaterproofingEstimator({ onOpenConsultation }: WaterproofingEstimatorProps) {
  const [areaType, setAreaType] = useState<EstimationRequest['areaType']>('Terrace');
  const [squareFeet, setSquareFeet] = useState<number>(1200);
  const [structureAge, setStructureAge] = useState<EstimationRequest['structureAge']>('1-5 Years');
  const [leakageSeverity, setLeakageSeverity] = useState<EstimationRequest['leakageSeverity']>('Minor Dampness');
  const [brandPreference, setBrandPreference] = useState<EstimationRequest['brandPreference']>('Expert Recommended');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  const [result, setResult] = useState<EstimationResult>({
    estimatedCostRange: { min: 65000, max: 81000, currency: 'INR (₹)' },
    recommendedLayers: [
      { layerName: '01. Substrate Conditioning & Primer', chemicalSystem: 'Penetrating Acrylic Primer', coveragePerSqFt: '0.12 kg / sq.ft' },
      { layerName: '02. Crack Sealing & Joint Fillet', chemicalSystem: 'Polyurethane Elastomeric Joint Mastic', coveragePerSqFt: '100% of all fissures' },
      { layerName: '03. Primary Waterproofing Membrane', chemicalSystem: 'High-Elongation Membrane + Fiber Glass Scrim', coveragePerSqFt: '0.35 L / sq.ft' },
      { layerName: '04. Protective Top Coat', chemicalSystem: 'Aliphatic Weather-Resistant Polymer Armor', coveragePerSqFt: '0.22 L / sq.ft' }
    ],
    materialRequirement: {
      primerKg: 144,
      membraneLiters: 420,
      sealantTubes: 5,
      topCoatLiters: 264
    },
    estimatedDurationDays: 3,
    warrantyYears: 7,
    recommendedBrand: 'Fosroc / Dr. Fixit Dual Specification'
  });

  const calculateEstimate = async () => {
    setIsCalculating(true);
    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          areaType,
          squareFeet,
          structureAge,
          leakageSeverity,
          brandPreference
        })
      });
      const data = await response.json();
      if (data.success && data.data) {
        setResult(data.data);
      }
    } catch (e) {
      // Keep state
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      calculateEstimate();
    }, 150);
    return () => clearTimeout(timer);
  }, [areaType, squareFeet, structureAge, leakageSeverity, brandPreference]);

  return (
    <section id="estimator" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Technical &amp; Cost Estimation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Interactive Waterproofing &amp; Chemical Estimator
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            Customize your building parameters below to calculate estimated project budget, chemical volumes, application timeframe, and guaranteed warranty.
          </p>
        </div>

        {/* Calculator Main Container */}
        <div className="bg-[#F8F9FA] rounded-3xl border border-gray-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Form (Left) */}
          <div className="lg:col-span-7 p-6 sm:p-10 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
            <div className="flex flex-col gap-6">
              {/* 1. Area Type Selection */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-3">
                  01. Select Application Zone
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(['Terrace', 'Roof', 'Bathroom', 'Basement', 'External Wall', 'Water Tank'] as const).map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setAreaType(zone)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        areaType === zone
                          ? 'bg-[#B83A20] text-white border-[#B83A20] shadow-md shadow-[#B83A20]/20'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Square Footage Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012]">
                    02. Estimated Treatment Area (Sq. Ft.)
                  </label>
                  <span className="font-heading font-extrabold text-lg text-[#B83A20]">
                    {squareFeet.toLocaleString()} sq.ft
                  </span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  value={squareFeet}
                  onChange={(e) => setSquareFeet(Number(e.target.value))}
                  className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#B83A20]"
                />
                <div className="flex justify-between text-[11px] font-bold text-gray-400 mt-1">
                  <span>200 sq.ft</span>
                  <span>5,000 sq.ft</span>
                  <span>10,000 sq.ft</span>
                </div>
              </div>

              {/* 3. Severity & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-2">
                    03. Current Leakage Condition
                  </label>
                  <select
                    value={leakageSeverity}
                    onChange={(e) => setLeakageSeverity(e.target.value as EstimationRequest['leakageSeverity'])}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#B83A20]"
                  >
                    <option value="Preventive Protection">Preventive Protection (New/Healthy)</option>
                    <option value="Minor Dampness">Minor Dampness &amp; Paint Peeling</option>
                    <option value="Active Water Seepage">Active Water Seepage &amp; Drops</option>
                    <option value="Severe Structural Cracks">Severe Structural Cracks &amp; Rust</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-2">
                    04. Structure Age
                  </label>
                  <select
                    value={structureAge}
                    onChange={(e) => setStructureAge(e.target.value as EstimationRequest['structureAge'])}
                    className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#B83A20]"
                  >
                    <option value="New Construction">New Construction Underway</option>
                    <option value="1-5 Years">1 – 5 Years Old</option>
                    <option value="5-15 Years">5 – 15 Years Old</option>
                    <option value="15+ Years">15+ Years (Old Structure)</option>
                  </select>
                </div>
              </div>

              {/* 4. Chemical Brand Preference */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-2">
                  05. Preferred Chemical Formulation Brand
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Expert Recommended', 'Dr. Fixit', 'Fosroc', 'MYK Arment'] as const).map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setBrandPreference(brand)}
                      className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center ${
                        brandPreference === brand
                          ? 'bg-[#17181C] text-white border-[#17181C]'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Display Panel (Right) */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#17181C] text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#B83A20]/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#EEB5A5] block">
                    Calculated Estimate
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-white">
                    Project Cost &amp; System Specs
                  </h3>
                </div>
                <span className="text-xs font-bold bg-[#B83A20] text-white px-2.5 py-1 rounded-md">
                  {result.warrantyYears}-Year Warranty
                </span>
              </div>

              {/* Primary Cost Bracket */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
                <span className="text-xs text-gray-400 block mb-1">
                  Estimated Turnkey Investment Range:
                </span>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                  ₹{result.estimatedCostRange.min.toLocaleString()} – ₹{result.estimatedCostRange.max.toLocaleString()}
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10 text-xs text-gray-300">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#EEB5A5]" />
                    ~{result.estimatedDurationDays} Working Days
                  </span>
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                    100% Tested
                  </span>
                </div>
              </div>

              {/* Material Estimate Breakdown */}
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                  Estimated Chemical Consumption:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                    <span className="text-gray-400 block">Primer Base:</span>
                    <span className="font-bold text-white">{result.materialRequirement.primerKg} Kg</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                    <span className="text-gray-400 block">Core Membrane:</span>
                    <span className="font-bold text-white">{result.materialRequirement.membraneLiters} Liters</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                    <span className="text-gray-400 block">PU Joint Sealant:</span>
                    <span className="font-bold text-white">{result.materialRequirement.sealantTubes} Cartridges</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                    <span className="text-gray-400 block">UV Top Armor:</span>
                    <span className="font-bold text-white">{result.materialRequirement.topCoatLiters} Liters</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lock in CTA */}
            <div className="pt-4 border-t border-gray-800">
              <button
                onClick={() =>
                  onOpenConsultation(
                    `Estimator Quotation: ${areaType} (${squareFeet} sq.ft) - Approx ₹${result.estimatedCostRange.min.toLocaleString()} to ₹${result.estimatedCostRange.max.toLocaleString()}`
                  )
                }
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-[#B83A20]/30 hover:shadow-[#B83A20]/50 transition-all"
              >
                <span>Lock In Estimate &amp; Book Site Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center text-gray-400 mt-2">
                *Final quotation confirmed post physical site inspection in Guntur &amp; AP region.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
