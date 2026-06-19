"use client";

import React from "react";
import { ArrowRight, Sparkles, Scale, Info } from "lucide-react";

interface StrategyStep {
  step: number;
  title: string;
  source: string;
  amount: string;
  equityDilution: string;
  timeline: string;
  priority: string;
  reason: string;
}

const strategyManifest: StrategyStep[] = [
  {
    step: 1,
    title: "Government Innovation Grants",
    source: "NSF SBIR Phase I / MAS Sandbox",
    amount: "$150k - $275k",
    equityDilution: "0% (Non-Dilutive)",
    timeline: "Month 1 - Month 3",
    priority: "Primary target",
    reason: "Secure pre-seed engineering burn without sacrificing early cap table equity. Extends runway by 8-12 months."
  },
  {
    step: 2,
    title: "Ecosystem Incubators / Accelerators",
    source: "Y Combinator / Techstars",
    amount: "$120k - $500k",
    equityDilution: "7% - 9% Equity",
    timeline: "Month 4 - Month 6",
    priority: "Secondary target",
    reason: "Unlocks tier 1 pilot networks, sponsor banks access, and validates co-founder execution benchmarks."
  },
  {
    step: 3,
    title: "Angels SAFE Syndicates",
    source: "Pre-Seed MFN SAFEs",
    amount: "$250k - $500k",
    equityDilution: "8% - 10% Dilution",
    timeline: "Month 7 - Month 9",
    priority: "Tactical target",
    reason: "Fund isolated API sandbox databases development and security SOC2 compliance auditing."
  },
  {
    step: 4,
    title: "Institutional Seed Equity Round",
    source: "Gradient / Sequoia Ventures",
    amount: "$1.5M - $2.5M",
    equityDilution: "15% - 20% Dilution",
    timeline: "Month 12 - Month 15",
    priority: "Strategic target",
    reason: "Scale outbound commercial API transactions volumes, expanding multi-cloud infrastructure."
  },
];

export default function StrategyEngine() {
  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Sparkles size={13} className="text-accent-purple animate-pulse" />
          AI Sequential Fundraising Strategy
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          CSO Engine: Confirmed
        </span>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl flex flex-col gap-6 text-left">
        
        {/* Cumulative Dilution card */}
        <div className="p-4 rounded-xl border border-accent-purple/20 bg-accent-purple/[0.02] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-2.5 items-start">
            <Info size={14} className="text-accent-purple shrink-0 mt-0.5" />
            <div>
              <h4 className="text-[11px] font-black text-white uppercase tracking-wider">
                Fundraising Dilution Estimate
              </h4>
              <p className="text-[9.5px] text-slate-400 mt-1 leading-normal font-semibold">
                Following this sequential timeline preserves founder control, retaining up to <span className="text-white font-bold">72% - 75% equity</span> at Seed completion compared to standard paths (usually 55%).
              </p>
            </div>
          </div>

          <div className="flex gap-4 font-mono text-[9px] font-bold text-right shrink-0">
            <div>
              <span className="text-slate-500 block uppercase text-[7.5px]">Total Dilution</span>
              <span className="text-accent-emerald block mt-0.5">~25% Cumulative</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[7.5px]">Target Runway</span>
              <span className="text-accent-cyan block mt-0.5">32+ Months Extended</span>
            </div>
          </div>
        </div>

        {/* Timeline flowchart steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
          {strategyManifest.map((step, idx) => (
            <div key={step.step} className="flex flex-col gap-3 relative h-full">
              
              {/* Box card */}
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.005] flex-1 flex flex-col justify-between gap-4 hover:border-white/12 transition-all duration-300">
                <div>
                  {/* Phase index header */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-2 font-mono text-[9px] font-bold uppercase">
                    <span className="text-accent-cyan">Stage 0{step.step}</span>
                    <span className="text-slate-500">{step.priority}</span>
                  </div>

                  <h5 className="text-[10.5px] font-black text-white tracking-wide">
                    {step.title}
                  </h5>
                  <span className="text-[8px] font-mono font-bold text-slate-400 block mt-1">
                    {step.source}
                  </span>

                  <p className="text-[9.5px] text-slate-500 mt-2.5 leading-relaxed font-semibold">
                    {step.reason}
                  </p>
                </div>

                {/* Specs footer */}
                <div className="border-t border-white/5 pt-2.5 grid grid-cols-2 gap-2 font-mono text-[8.5px] font-bold">
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px]">Target Amount</span>
                    <span className="text-white block mt-0.5">{step.amount}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[7px]">Cap Impact</span>
                    <span className="text-accent-purple block mt-0.5">{step.equityDilution}</span>
                  </div>
                  <div className="col-span-2 border-t border-white/[0.02] pt-1.5 mt-1">
                    <span className="text-slate-500 block uppercase text-[7px]">Target Horizon</span>
                    <span className="text-slate-300 block mt-0.5">{step.timeline}</span>
                  </div>
                </div>
              </div>

              {/* Connecting arrow for larger screens */}
              {idx < strategyManifest.length - 1 && (
                <div className="hidden lg:flex absolute right-[-14px] top-1/2 -translate-y-1/2 z-20 p-1 bg-[#05050b] rounded-full border border-white/5 text-slate-600">
                  <ArrowRight size={10} />
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
