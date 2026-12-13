'use client';

import React, { useState, useEffect } from 'react';
import { DIAGNOSTIC_PROBLEMS } from '@/lib/data';
import { DiagnosticProblem } from '@/lib/types';
import {
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Flame,
  Activity,
  Layers,
  Wrench,
  Search
} from 'lucide-react';

interface LeakageInspectorProps {
  onOpenConsultation: (problemTitle: string) => void;
}

export default function LeakageInspector({ onOpenConsultation }: LeakageInspectorProps) {
  const [selectedId, setSelectedId] = useState<string>('terrace-leakage');
  const [currentProblem, setCurrentProblem] = useState<DiagnosticProblem>(DIAGNOSTIC_PROBLEMS[0]);
  const [analysisData, setAnalysisData] = useState<{
    riskScore: number;
    riskClassification: string;
    estimatedTimeframe: string;
  }>({
    riskScore: 85,
    riskClassification: 'Immediate Action Required',
    estimatedTimeframe: 'Immediate (24-48 Hours)'
  });

  const handleSelectProblem = async (problem: DiagnosticProblem) => {
    setSelectedId(problem.id);
    setCurrentProblem(problem);

    try {
      const res = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: problem.id, areaSqFt: 1200, ageYears: 6 })
      });
      const json = await res.json();
      if (json.success && json.analysis) {
        setAnalysisData(json.analysis);
      }
    } catch (e) {
      // Fallback
    }
  };

  return (
    <section id="diagnostic" className="py-12 sm:py-14 bg-white border-t border-[#E2DFD7] relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
            <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Interactive Building Health Audit</span>
          </div>
          <h2 className="text-3xl sm:text-[40px] font-semibold text-[#171717] mb-4 leading-[1.15]">
            Is Your Building Facing These Problems?
          </h2>
          <p className="text-base text-[#555555] leading-relaxed">
            Select any symptom below to inspect the underlying root cause, structural risk severity, and Cornerstone&apos;s tailored chemical solution.
          </p>
        </div>

        {/* Diagnostic Grid System */}
        <div className="bg-white rounded-[12px] border border-[#E2DFD7] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Problem Selector (12 chips) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-white border-b lg:border-b-0 lg:border-r border-[#E2DFD7]">
            <h3 className="text-xl font-medium text-[#171717] mb-1">
              Select Observed Issue
            </h3>
            <p className="text-xs text-[#555555] mb-5">Click on a symptom to analyze</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
              {DIAGNOSTIC_PROBLEMS.map((prob) => {
                const isSelected = selectedId === prob.id;
                return (
                  <button
                    key={prob.id}
                    onClick={() => handleSelectProblem(prob)}
                    className={`text-left p-3 rounded-[8px] border text-xs font-medium transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] border-[#B89026] shadow-xs font-semibold'
                        : 'bg-[#F5F3EE] text-[#171717] border-[#E2DFD7] hover:border-[#D4AF37]'
                    }`}
                  >
                    <span className="leading-snug">{prob.title}</span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        prob.severity === 'Critical'
                          ? isSelected ? 'bg-[#171717]' : 'bg-red-500'
                          : prob.severity === 'High'
                          ? isSelected ? 'bg-[#171717]' : 'bg-amber-500'
                          : isSelected ? 'bg-[#171717]' : 'bg-blue-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" /> Critical</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> High</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> Moderate</span>
            </div>
          </div>

          {/* Right Diagnostic Analysis Result */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Real Symptom Visual Strip */}
              {(() => {
                const symptomImageById: Record<string, string> = {
                  'terrace-leakage': '/images/waterproofing/terrace-cool-roof.jpg',
                  'roof-seepage': '/images/waterproofing/roof-membrane-application.jpg',
                  'bathroom-leakage': '/images/waterproofing/bathroom-wet-area.jpg',
                  'damp-walls': '/images/waterproofing/exterior-facade.jpg',
                  'basement-seepage': '/images/waterproofing/basement-retaining.jpg',
                  'concrete-cracks': '/images/waterproofing/moisture-inspection.jpg',
                  'ceiling-dampness': '/images/waterproofing/bathroom-wet-area.jpg',
                  'terrace-cracks': '/images/waterproofing/roof-membrane-application.jpg',
                  'water-penetration': '/images/waterproofing/exterior-facade.jpg',
                  'paint-peeling': '/images/waterproofing/exterior-facade.jpg',
                  'concrete-deterioration': '/images/waterproofing/moisture-inspection.jpg',
                  'joint-leakage': '/images/waterproofing/basement-retaining.jpg',
                };
                const visualSrc = symptomImageById[currentProblem.id] || '/images/waterproofing/moisture-inspection.jpg';
                return (
                  <div className="relative h-44 rounded-[10px] overflow-hidden mb-5 border border-[#E2DFD7]">
                    <img
                      src={visualSrc}
                      alt={currentProblem.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-[#171717]/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="font-semibold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/25">
                        Target Zone: {currentProblem.applicationArea}
                      </span>
                      <span className="font-semibold text-[#E8C962]">
                        Severity: {currentProblem.severity}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${
                      currentProblem.severity === 'Critical'
                        ? 'bg-red-100 text-red-700 border-red-200'
                        : currentProblem.severity === 'High'
                        ? 'bg-amber-100 text-amber-800 border-amber-200'
                        : 'bg-blue-100 text-blue-800 border-blue-200'
                    }`}
                  >
                    {currentProblem.severity} Risk Level
                  </span>
                  <span className="text-xs font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                    {currentProblem.applicationArea}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-semibold text-[#555555] block">Risk Index</span>
                  <span className="font-heading font-semibold text-xl text-[#F47721]">
                    {analysisData.riskScore}/100
                  </span>
                </div>
              </div>

              {/* Title & Short Desc */}
              <h3 className="text-2xl font-semibold text-[#171717] mb-2">
                {currentProblem.title}
              </h3>
              <p className="text-base text-[#555555] mb-6">
                {currentProblem.shortDesc}
              </p>

              {/* Root Causes & Structural Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#F5F3EE] p-4 rounded-[10px] border border-[#E2DFD7]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2.5 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Probable Root Causes
                  </h4>
                  <ul className="flex flex-col gap-1.5">
                    {currentProblem.commonCauses.map((cause) => (
                      <li key={cause} className="text-xs text-[#555555] flex items-start gap-2">
                        <span className="text-[#F47721] font-bold">&bull;</span>
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F5F3EE] p-4 rounded-[10px] border border-[#E2DFD7]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-2.5 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#F47721]" />
                    Structural Degradation Risk
                  </h4>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    {currentProblem.impactRisk}
                  </p>
                </div>
              </div>

              {/* Recommended Chemical Solution */}
              <div className="bg-[#171717] text-white p-5 rounded-[10px] mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D4AF37]" />
                  Recommended Polymer/Chemical System
                </h4>
                <p className="text-sm font-medium text-white mb-3">
                  {currentProblem.recommendedSystem}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium text-[#CCCCCC]">Authorized Formulations:</span>
                  {currentProblem.chemicalBrands.map((brand) => (
                    <span key={brand} className="text-xs font-medium bg-white/10 border border-white/15 text-[#D4AF37] px-2.5 py-1 rounded-[8px]">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Remediation CTA */}
            <div className="pt-4 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#171717]">
                  Don&apos;t Wait for a Small Leakage to Become a Major Repair.
                </p>
                <p className="text-xs text-[#555555]">
                  Recommended response timeframe: <span className="font-semibold text-[#F47721]">{analysisData.estimatedTimeframe}</span>
                </p>
              </div>

              <button
                onClick={() => onOpenConsultation(currentProblem.title)}
                className="inline-flex items-center gap-2 bg-[#F47721] hover:bg-[#d96312] text-white text-sm font-semibold px-6 py-3 rounded-[10px] transition-colors"
              >
                <span>Fix This Problem</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
