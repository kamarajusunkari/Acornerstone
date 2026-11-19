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
    <section id="diagnostic" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#FBF1EE] border border-[#F7DFD8] text-[#B83A20] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
            <Search className="w-3.5 h-3.5" />
            <span>Interactive Building Health Audit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1012] tracking-tight mb-4">
            Is Your Building Facing These Problems?
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            Select any symptom below to inspect the underlying root cause, structural risk severity, and Cornerstone&apos;s tailored chemical solution.
          </p>
        </div>

        {/* Diagnostic Grid System */}
        <div className="bg-[#FDF9F6] rounded-3xl border border-[#F0E6DE] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Problem Selector (12 chips) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
            <h3 className="font-heading font-extrabold text-lg text-[#0F1012] mb-1">
              Select Observed Issue
            </h3>
            <p className="text-xs text-gray-500 mb-5">Click on a symptom to analyze</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
              {DIAGNOSTIC_PROBLEMS.map((prob) => {
                const isSelected = selectedId === prob.id;
                return (
                  <button
                    key={prob.id}
                    onClick={() => handleSelectProblem(prob)}
                    className={`text-left p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#B83A20] text-white border-[#B83A20] shadow-md shadow-[#B83A20]/25'
                        : 'bg-[#F8F9FA] text-[#2F323D] border-gray-200 hover:border-[#B83A20] hover:bg-[#FBF1EE]'
                    }`}
                  >
                    <span className="leading-snug">{prob.title}</span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        prob.severity === 'Critical'
                          ? isSelected ? 'bg-white' : 'bg-red-500'
                          : prob.severity === 'High'
                          ? isSelected ? 'bg-white' : 'bg-amber-500'
                          : isSelected ? 'bg-white' : 'bg-blue-500'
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
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Risk Index</span>
                  <span className="font-heading font-extrabold text-lg text-[#B83A20]">
                    {analysisData.riskScore}/100
                  </span>
                </div>
              </div>

              {/* Title & Short Desc */}
              <h3 className="font-heading font-extrabold text-2xl text-[#0F1012] mb-2">
                {currentProblem.title}
              </h3>
              <p className="text-sm text-[#4B4F5E] mb-6">
                {currentProblem.shortDesc}
              </p>

              {/* Root Causes & Structural Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F1012] mb-2.5 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#B83A20]" />
                    Probable Root Causes
                  </h4>
                  <ul className="flex flex-col gap-1.5">
                    {currentProblem.commonCauses.map((cause) => (
                      <li key={cause} className="text-xs text-gray-600 flex items-start gap-2">
                        <span className="text-[#B83A20] font-bold">•</span>
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-50/60 p-4 rounded-xl border border-red-100">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-red-900 mb-2.5 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                    Structural Degradation Risk
                  </h4>
                  <p className="text-xs text-red-800 leading-relaxed">
                    {currentProblem.impactRisk}
                  </p>
                </div>
              </div>

              {/* Recommended Chemical Solution */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm mb-6">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#B83A20] mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#B83A20]" />
                  Recommended Polymer/Chemical System
                </h4>
                <p className="text-sm font-bold text-[#0F1012] mb-3">
                  {currentProblem.recommendedSystem}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-400">Authorized Formulations:</span>
                  {currentProblem.chemicalBrands.map((brand) => (
                    <span key={brand} className="text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Remediation CTA */}
            <div className="pt-4 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#0F1012]">
                  Don&apos;t Wait for a Small Leakage to Become a Major Repair.
                </p>
                <p className="text-[11px] text-gray-500">
                  Recommended response timeframe: <span className="font-bold text-[#B83A20]">{analysisData.estimatedTimeframe}</span>
                </p>
              </div>

              <button
                onClick={() => onOpenConsultation(currentProblem.title)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C84B31] to-[#9E2E16] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all"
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
