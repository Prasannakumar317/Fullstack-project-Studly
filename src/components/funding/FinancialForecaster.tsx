"use client";

import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Calculator, Sparkles, TrendingUp, Info } from "lucide-react";

export default function FinancialForecaster() {
  // Simulator parameters state
  const [fundingTarget, setFundingTarget] = useState(500000); // 500k default
  const [valuationCap, setValuationCap] = useState(5000000); // 5M default
  const [monthlyBurn, setMonthlyBurn] = useState(25000); // 25k default

  // Calculate parameters
  const calculatedRunway = monthlyBurn > 0 ? Math.round(fundingTarget / monthlyBurn) : 0;
  const dilutionPercent = valuationCap > 0 ? Math.round((fundingTarget / valuationCap) * 100) : 0;
  const founderEquity = Math.max(0, 100 - dilutionPercent);

  // Generate Recharts model forecast data for cash runway
  // 6-month steps showing cash balance with funding vs without funding
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const month = i * 4;
    const cashWithout = Math.max(0, 200000 - monthlyBurn * month);
    const cashWith = Math.max(0, (200000 + fundingTarget) - monthlyBurn * month);
    return {
      month: `M0${month}`,
      "Without Funding": Math.round(cashWithout / 1000),
      "With Funding": Math.round(cashWith / 1000),
    };
  });

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Calculator size={13} className="text-accent-cyan animate-pulse" />
          AI Financial Forecast Simulator
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          Simulating Pre-Seed SAFE note terms
        </span>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Sliders Simulator parameters (col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-4 text-left">
          
          <div className="flex flex-col gap-3">
            <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
              SAFE note Simulation Inputs
            </span>

            {/* Slider 1: Funding Target */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>Target Funding Target</span>
                <span className="text-white">${(fundingTarget / 1000).toFixed(0)}k</span>
              </div>
              <input
                type="range"
                min="100000"
                max="2500000"
                step="50000"
                value={fundingTarget}
                onChange={(e) => setFundingTarget(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>

            {/* Slider 2: Valuation Cap */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>Valuation Cap Limit</span>
                <span className="text-white">${(valuationCap / 1000000).toFixed(1)}M</span>
              </div>
              <input
                type="range"
                min="2000000"
                max="20000000"
                step="500000"
                value={valuationCap}
                onChange={(e) => setValuationCap(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>

            {/* Slider 3: Monthly Burn */}
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 uppercase">
                <span>Monthly Operating Burn</span>
                <span className="text-white">${(monthlyBurn / 1000).toFixed(0)}k/mo</span>
              </div>
              <input
                type="range"
                min="10000"
                max="100000"
                step="5000"
                value={monthlyBurn}
                onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
              />
            </div>
          </div>

          {/* Dilution results parameters */}
          <div className="border-t border-white/5 pt-4 mt-1 grid grid-cols-3 gap-2 font-mono text-[9px] font-bold">
            <div>
              <span className="text-slate-500 block uppercase text-[7.5px]">Dilution Share</span>
              <span className="text-accent-purple block mt-0.5">~{dilutionPercent}%</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[7.5px]">Founder Share</span>
              <span className="text-accent-emerald block mt-0.5">{founderEquity}% Split</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[7.5px]">Runway Gain</span>
              <span className="text-accent-cyan block mt-0.5">+{calculatedRunway} months</span>
            </div>
          </div>

        </div>

        {/* Right Column: Recharts runway extension graph (col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider text-left block">
              Valuation runway impact projections ($k)
            </span>
            <span className="text-[8.5px] font-mono text-accent-cyan font-bold uppercase flex items-center gap-1">
              <TrendingUp size={11} /> Models Projected
            </span>
          </div>

          {/* Runway Chart container */}
          <div className="w-full h-[180px] bg-white/[0.005] border border-white/5 rounded-2xl p-2 select-none">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis 
                  dataKey="month" 
                  stroke="rgba(255,255,255,0.25)" 
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 8.5 }} 
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.25)" 
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 8.5 }} 
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#05050b", 
                    borderColor: "rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    fontSize: "9px",
                    color: "#fff"
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="Without Funding" 
                  stroke="#ef4444" 
                  strokeWidth="2" 
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="With Funding" 
                  stroke="var(--accent-cyan)" 
                  strokeWidth="2" 
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-4 text-[8.5px] font-mono font-bold uppercase">
            <span className="flex items-center gap-1.5 text-red-400">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Without matched capital
            </span>
            <span className="flex items-center gap-1.5 text-accent-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              With simulated funding
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
