"use client";

import React, { useState } from "react";
import { Check, X, ShieldAlert, Sparkles, Terminal } from "lucide-react";

interface EligibilityCheckerProps {
  startup: {
    name: string;
    stage: string;
    industry: string;
    countryOfOperation: string;
    teamSize: string;
  };
}

export default function EligibilityChecker({ startup }: EligibilityCheckerProps) {
  // Configured inputs for simulator
  const [revenue, setRevenue] = useState(15000); // 15k MRR default
  const [teamCount, setTeamCount] = useState(3);
  const [startupAge, setStartupAge] = useState(8); // months

  // Verification Rules Evaluation
  const rules = [
    {
      id: "r1",
      name: "Operational Geography Node",
      req: "Entity registered in United States / UK / Singapore",
      current: startup.countryOfOperation,
      pass: ["united states", "uk", "united kingdom", "singapore"].includes(startup.countryOfOperation.toLowerCase()),
      type: "Country constraint"
    },
    {
      id: "r2",
      name: "Corporate Team Threshold",
      req: "Minimum 2 active co-founders",
      current: `${teamCount} members`,
      pass: teamCount >= 2,
      type: "Personnel count"
    },
    {
      id: "r3",
      name: "Commercial Revenue Cap",
      req: "Volumetric transactions or SaaS MRR > $5,000",
      current: `$${revenue.toLocaleString()}/mo`,
      pass: revenue >= 5000,
      type: "Revenue benchmark"
    },
    {
      id: "r4",
      name: "Foundational Maturity",
      req: "Corporate entity operational > 6 months",
      current: `${startupAge} months`,
      pass: startupAge >= 6,
      type: "Company age limit"
    },
  ];

  const eligibleCount = rules.filter(r => r.pass).length;
  let eligibilityStatus: "Eligible" | "Nearly Eligible" | "Not Eligible" = "Eligible";
  let statusColor = "text-accent-emerald bg-accent-emerald/10 border-accent-emerald/20";

  if (eligibleCount === rules.length) {
    eligibilityStatus = "Eligible";
    statusColor = "text-accent-emerald bg-accent-emerald/10 border-accent-emerald/20";
  } else if (eligibleCount >= rules.length - 1) {
    eligibilityStatus = "Nearly Eligible";
    statusColor = "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
  } else {
    eligibilityStatus = "Not Eligible";
    statusColor = "text-red-400 bg-red-400/10 border-red-400/20";
  }

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Terminal size={13} className="text-accent-cyan animate-pulse" />
          AI Eligibility Verification
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          Scanner Audit Log: Passed
        </span>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Status & Interactive Simulators */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 text-left">
            <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
              Verification Scan Result
            </span>
            <div className={`px-4 py-2.5 rounded-xl border text-center font-bold text-xs uppercase tracking-wider ${statusColor}`}>
              {eligibilityStatus} ({eligibleCount}/{rules.length} Rules Match)
            </div>
          </div>

          {/* Sliders simulators */}
          <div className="flex flex-col gap-3.5 border-t border-white/5 pt-3 text-left">
            <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
              Simulation Telemetry Controls
            </span>

            {/* MRR Slider */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>SaaS MRR Target</span>
                <span className="text-white">${revenue.toLocaleString()}/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="25000"
                step="1000"
                value={revenue}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>

            {/* Team Size Slider */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>Co-Founder Crew Count</span>
                <span className="text-white">{teamCount} members</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={teamCount}
                onChange={(e) => setTeamCount(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>

            {/* Age Slider */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>Company Maturity Age</span>
                <span className="text-white">{startupAge} months</span>
              </div>
              <input
                type="range"
                min="1"
                max="24"
                step="1"
                value={startupAge}
                onChange={(e) => setStartupAge(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>

          </div>
        </div>

        {/* Right column: Criteria grid checklist */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider text-left block">
            Eligibility Evaluation Parameters
          </span>

          <div className="flex flex-col gap-2.5">
            {rules.map((rule) => (
              <div 
                key={rule.id}
                className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                  rule.pass 
                    ? "bg-[#10b981]/[0.01] border-accent-emerald/10 hover:border-accent-emerald/25" 
                    : "bg-[#ef4444]/[0.01] border-red-500/10 hover:border-red-500/25"
                }`}
              >
                <div className="flex items-start gap-2.5 text-left">
                  <div className={`p-1.5 rounded-lg border shrink-0 mt-0.5 ${
                    rule.pass 
                      ? "bg-accent-emerald/10 border-accent-emerald/20 text-accent-emerald" 
                      : "bg-red-500/10 border-red-500/20 text-red-400"
                  }`}>
                    {rule.pass ? <Check size={11} /> : <X size={11} />}
                  </div>
                  <div>
                    <h5 className="font-extrabold text-white text-[10px] tracking-wide">
                      {rule.name}
                    </h5>
                    <p className="text-[9px] text-slate-500 mt-0.5">
                      Requirement: {rule.req}
                    </p>
                  </div>
                </div>

                <div className="text-right font-mono text-[9px] shrink-0 ml-3">
                  <span className="text-slate-500 uppercase block font-bold text-[7.5px]">{rule.type}</span>
                  <span className={`font-bold block mt-0.5 ${rule.pass ? "text-white" : "text-red-400"}`}>
                    {rule.current}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* AI Recommendation alert */}
          {eligibleCount < rules.length && (
            <div className="p-3 rounded-xl border border-accent-purple/20 bg-accent-purple/[0.02] flex gap-2 items-start text-[9.5px] text-left mt-1.5">
              <Sparkles size={13} className="text-accent-purple shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="text-white font-bold block">AI Optimization Strategy</span>
                <p className="text-slate-400 mt-0.5 leading-normal font-semibold">
                  {teamCount < 2 && "Venture programs demand at least 2 active co-founders to balance execution risks. Consider adding key team members in onboarding profiles."}
                  {revenue < 5000 && "Target non-dilutive government schemes or small innovation stipends first. They do not carry strict transaction MRR requirements."}
                  {startupAge < 6 && "Accelerators will require entity maturity logs. Prioritize pilot contracts integration during incubation months."}
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
