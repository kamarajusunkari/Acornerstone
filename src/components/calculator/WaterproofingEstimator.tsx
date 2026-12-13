'use client';

import React, { useState, useEffect } from 'react';
import { EstimationRequest, EstimationResult } from '@/lib/types';
import CustomDropdown from '@/components/ui/CustomDropdown';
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
    <section id="estimator" className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Instant Technical &amp; Cost Estimation</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Interactive Waterproofing &amp; Chemical Estimator
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Customize your building parameters below to calculate estimated project budget, chemical volumes, application timeframe, and guaranteed warranty.
          </p>
        </div>

        {/* Calculator Main Container */}
        <div className="bg-white rounded-[12px] border border-[#E2DFD7] shadow-sm grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Form (Left) */}
          <div className="lg:col-span-7 p-6 sm:p-10 bg-white rounded-t-[12px] lg:rounded-tr-none lg:rounded-l-[12px] border-b lg:border-b-0 lg:border-r border-[#E2DFD7]">
            <div className="flex flex-col gap-6">
              {/* 1. Area Type Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
                  01. Select Application Zone
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(['Terrace', 'Roof', 'Bathroom', 'Basement', 'External Wall', 'Water Tank'] as const).map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setAreaType(zone)}
                      className={`p-3 rounded-[8px] border text-xs font-semibold transition-all text-center ${
                        areaType === zone
                          ? 'bg-gradient-to-r from-[#F47721] to-[#B84116] text-white border-transparent shadow-xs'
                          : 'bg-[#F5F3EE] text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                    02. Estimated Treatment Area (Sq. Ft.)
                  </label>
                  <span className="font-heading font-semibold text-xl text-[#171717]">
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
                  className="w-full h-2 bg-[#E2DFD7] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
                <div className="flex justify-between text-xs text-[#555555] mt-1">
                  <span>200 sq.ft</span>
                  <span>5,000 sq.ft</span>
                  <span>10,000 sq.ft</span>
                </div>
              </div>

              {/* 3. Severity & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2">
                    03. Current Leakage Condition
                  </label>
                  <CustomDropdown
                    value={leakageSeverity}
                    onChange={(val) => setLeakageSeverity(val as EstimationRequest['leakageSeverity'])}
                    ariaLabel="Current Leakage Condition"
                    options={[
                      { value: 'Preventive Protection', label: 'Preventive Protection (New/Healthy)' },
                      { value: 'Minor Dampness', label: 'Minor Dampness & Paint Peeling' },
                      { value: 'Active Water Seepage', label: 'Active Water Seepage & Drops' },
                      { value: 'Severe Structural Cracks', label: 'Severe Structural Cracks & Rust' },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2">
                    04. Structure Age
                  </label>
                  <CustomDropdown
                    value={structureAge}
                    onChange={(val) => setStructureAge(val as EstimationRequest['structureAge'])}
                    ariaLabel="Structure Age"
                    options={[
                      { value: 'New Construction', label: 'New Construction Underway' },
                      { value: '1-5 Years', label: '1 – 5 Years Old' },
                      { value: '5-15 Years', label: '5 – 15 Years Old' },
                      { value: '15+ Years', label: '15+ Years (Old Structure)' },
                    ]}
                  />
                </div>
              </div>

              {/* 4. Chemical Brand Preference */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2">
                  05. Preferred Chemical Formulation Brand
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Expert Recommended', 'Dr. Fixit', 'Fosroc', 'MYK Arment'] as const).map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setBrandPreference(brand)}
                      className={`p-2.5 rounded-[8px] border text-xs font-medium transition-all text-center ${
                        brandPreference === brand
                          ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026] font-semibold'
                          : 'bg-[#F5F3EE] text-[#555555] border-[#E2DFD7] hover:border-[#D4AF37]'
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
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#171717] rounded-b-[12px] lg:rounded-bl-none lg:rounded-r-[12px] text-white flex flex-col justify-between">
            <div>
              {/* Zone Photo Preview */}
              {(() => {
                const zonePhotos: Record<string, string> = {
                  Terrace: '/images/waterproofing/terrace-cool-roof.jpg',
                  Roof: '/images/waterproofing/roof-membrane-application.jpg',
                  Bathroom: '/images/waterproofing/bathroom-wet-area.jpg',
                  Basement: '/images/waterproofing/basement-retaining.jpg',
                  'External Wall': '/images/waterproofing/exterior-facade.jpg',
                  'Water Tank': '/images/waterproofing/basement-retaining.jpg',
                };
                return (
                  <div className="relative h-28 rounded-[10px] overflow-hidden mb-5 border border-white/10">
                    <img
                      src={zonePhotos[areaType] || '/images/waterproofing/terrace-cool-roof.jpg'}
                      alt={`${areaType} waterproofing`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-white/95">
                      Selected Zone: {areaType}
                    </span>
                  </div>
                );
              })()}

              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-[0.16em] text-[#D4AF37] block">
                    Calculated Estimate
                  </span>
                  <h3 className="text-xl font-medium text-white">
                    Project Cost &amp; System Specs
                  </h3>
                </div>
                <span className="text-xs font-semibold bg-[#D4AF37] text-[#171717] px-3 py-1 rounded-[8px]">
                  {result.warrantyYears}-Year Warranty
                </span>
              </div>

              {/* Primary Cost Bracket */}
              <div className="bg-white/[0.04] border border-white/10 rounded-[10px] p-5 mb-6">
                <span className="text-xs text-[#CCCCCC] block mb-1">
                  Estimated Turnkey Investment Range:
                </span>
                <div className="font-heading font-semibold text-3xl sm:text-4xl text-white">
                  ₹{result.estimatedCostRange.min.toLocaleString()} &ndash; ₹{result.estimatedCostRange.max.toLocaleString()}
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10 text-xs text-[#CCCCCC]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    ~{result.estimatedDurationDays} Working Days
                  </span>
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
                    100% Tested
                  </span>
                </div>
              </div>

              {/* Material Estimate Breakdown */}
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#999999] block mb-2.5">
                  Estimated Chemical Consumption:
                </span>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-white/[0.04] p-3 rounded-[8px] border border-white/10">
                    <span className="text-[#999999] block">Primer Base:</span>
                    <span className="font-semibold text-white">{result.materialRequirement.primerKg} Kg</span>
                  </div>
                  <div className="bg-white/[0.04] p-3 rounded-[8px] border border-white/10">
                    <span className="text-[#999999] block">Core Membrane:</span>
                    <span className="font-semibold text-white">{result.materialRequirement.membraneLiters} Liters</span>
                  </div>
                  <div className="bg-white/[0.04] p-3 rounded-[8px] border border-white/10">
                    <span className="text-[#999999] block">PU Joint Sealant:</span>
                    <span className="font-semibold text-white">{result.materialRequirement.sealantTubes} Cartridges</span>
                  </div>
                  <div className="bg-white/[0.04] p-3 rounded-[8px] border border-white/10">
                    <span className="text-[#999999] block">UV Top Armor:</span>
                    <span className="font-semibold text-white">{result.materialRequirement.topCoatLiters} Liters</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lock in CTA */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() =>
                  onOpenConsultation(
                    `Estimator Quotation: ${areaType} (${squareFeet} sq.ft) - Approx ₹${result.estimatedCostRange.min.toLocaleString()} to ₹${result.estimatedCostRange.max.toLocaleString()}`
                  )
                }
                className="w-full flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#d96312] text-white font-semibold text-[15px] py-3.5 rounded-[10px] transition-colors"
              >
                <span>Lock In Estimate &amp; Book Site Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center text-[#999999] mt-2">
                *Final quotation confirmed post physical site inspection in Guntur &amp; AP region.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
