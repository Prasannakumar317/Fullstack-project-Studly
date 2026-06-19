"use client";

import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { TrendingUp, BarChart2, Globe } from "lucide-react";

const trendsData = [
  { month: "Jan", searchVolume: 420 },
  { month: "Feb", searchVolume: 510 },
  { month: "Mar", searchVolume: 490 },
  { month: "Apr", searchVolume: 630 },
  { month: "May", searchVolume: 780 },
  { month: "Jun", searchVolume: 920 },
];

export default function MarketDashboard() {
  const tam = 12.4; // Billions
  const sam = 4.8;  // Billions
  const som = 1.2;  // Billions

  // Concentric circle percentages
  const samPct = (sam / tam) * 100;
  const somPct = (som / tam) * 100;

  return (
    <div className="w-full flex flex-col gap-5 select-none">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-4">
        
        <div className="apple-glass p-3.5 bg-[#08080f]/45 text-center flex flex-col justify-center gap-1 border-white/5">
          <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">TAM</span>
          <div className="text-sm font-black text-white">${tam}B</div>
          <p className="text-[9px] text-slate-500">Total Market Cap</p>
        </div>

        <div className="apple-glass p-3.5 bg-[#08080f]/45 text-center flex flex-col justify-center gap-1 border-white/5">
          <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">SAM</span>
          <div className="text-sm font-black text-accent-blue">${sam}B</div>
          <p className="text-[9px] text-slate-500">{samPct.toFixed(0)}% Serviceable</p>
        </div>

        <div className="apple-glass p-3.5 bg-[#08080f]/45 text-center flex flex-col justify-center gap-1 border-white/5">
          <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">SOM</span>
          <div className="text-sm font-black text-accent-cyan">${som}B</div>
          <p className="text-[9px] text-slate-500">{somPct.toFixed(0)}% Obtainable</p>
        </div>

      </div>

      {/* Grid: Concentric rings and Trend charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        
        {/* Concentric Circle visualizer */}
        <div className="apple-glass p-5 bg-[#08080f]/45 flex flex-col items-center justify-center min-h-[200px] border-white/5">
          <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
            {/* TAM Ring */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" className="stroke-white/5" strokeWidth="4.5" fill="transparent" />
              <circle cx="50" cy="50" r="42" className="stroke-slate-500" strokeWidth="4.5" fill="transparent" strokeDasharray="263.8" strokeDashoffset="0" opacity="0.3" />
              
              {/* SAM Ring */}
              <circle cx="50" cy="50" r="32" className="stroke-white/5" strokeWidth="4.5" fill="transparent" />
              <circle cx="50" cy="50" r="32" className="stroke-accent-blue" strokeWidth="4.5" fill="transparent" strokeDasharray="201" strokeDashoffset={201 - (201 * samPct) / 100} strokeLinecap="round" />

              {/* SOM Ring */}
              <circle cx="50" cy="50" r="22" className="stroke-white/5" strokeWidth="4.5" fill="transparent" />
              <circle cx="50" cy="50" r="22" className="stroke-accent-cyan" strokeWidth="4.5" fill="transparent" strokeDasharray="138" strokeDashoffset={138 - (138 * somPct) / 100} strokeLinecap="round" />
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Globe className="w-5 h-5 text-slate-400 animate-pulse" />
              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Market Scale</span>
            </div>
          </div>

          <div className="flex gap-4 mt-3 text-[9px] font-mono text-slate-500 font-bold uppercase">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-slate-500" /> TAM</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue" /> SAM</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" /> SOM</span>
          </div>
        </div>

        {/* Search Trend Area Chart */}
        <div className="apple-glass p-5 bg-[#08080f]/45 min-h-[200px] flex flex-col justify-between border-white/5">
          <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <TrendingUp size={12} className="text-accent-cyan" /> Keyword Search Volume
            </div>
            <div className="text-[9px] font-mono text-accent-emerald font-bold uppercase tracking-wider bg-accent-emerald/10 px-2 py-0.5 rounded border border-accent-emerald/20">
              YoY +18%
            </div>
          </div>

          <div className="h-[120px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendsData}>
                <defs>
                  <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" fontSize={8.5} stroke="#475569" axisLine={false} tickLine={false} />
                <YAxis fontSize={8.5} stroke="#475569" axisLine={false} tickLine={false} hide />
                <Tooltip contentStyle={{ background: "#06060c", border: "1px solid rgba(255,255,255,0.05)", fontSize: "9px" }} />
                <Area type="monotone" dataKey="searchVolume" stroke="var(--accent-cyan)" strokeWidth={1.8} fillOpacity={1} fill="url(#trendAreaGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
            Index: "Compliance API automation"
          </div>
        </div>

      </div>

    </div>
  );
}
