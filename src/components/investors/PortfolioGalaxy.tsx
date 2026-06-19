"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, Orbit, Award } from "lucide-react";

interface PortfolioCompany {
  name: string;
  round: "Pre-Seed" | "Seed" | "Series A";
  amount: string;
  industry: string;
  year: number;
  matchFactor: number;
}

interface PortfolioGalaxyProps {
  investorName: string;
  companies: PortfolioCompany[];
}

export default function PortfolioGalaxy({ investorName, companies }: PortfolioGalaxyProps) {
  const [hoveredCompany, setHoveredCompany] = useState<PortfolioCompany | null>(null);

  // Group companies by funding stages to place them on separate orbit rings
  const rounds = {
    "Pre-Seed": companies.filter(c => c.round === "Pre-Seed"),
    "Seed": companies.filter(c => c.round === "Seed"),
    "Series A": companies.filter(c => c.round === "Series A")
  };

  const getOrbitRadius = (round: "Pre-Seed" | "Seed" | "Series A") => {
    switch (round) {
      case "Pre-Seed": return 55;
      case "Seed": return 95;
      case "Series A": return 135;
    }
  };

  const getOrbitSpeed = (round: "Pre-Seed" | "Seed" | "Series A") => {
    switch (round) {
      case "Pre-Seed": return 20; // seconds per rotation
      case "Seed": return 35;
      case "Series A": return 50;
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto text-left">
      
      {/* Visual Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Orbit size={13} className="text-accent-purple animate-spin [animation-duration:10s]" />
          Portfolio Galaxy Model
        </div>
        <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase">
          Orbit Speed: Realtime
        </span>
      </div>

      {/* Galaxy Container Box */}
      <div className="relative w-full h-[360px] bg-[#030308]/60 border border-white/5 rounded-3xl overflow-hidden flex items-center justify-center">
        
        {/* Orbital Blueprint patterns */}
        <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.04]" />
        
        <div className="relative w-[340px] h-[340px] flex items-center justify-center">
          
          {/* 1. Center Core: Investor Node */}
          <div className="absolute w-14 h-14 rounded-full bg-gradient-to-tr from-accent-purple via-accent-cyan to-accent-emerald flex flex-col items-center justify-center p-0.5 shadow-[0_0_35px_rgba(168,85,247,0.35)] z-20">
            <div className="w-full h-full rounded-full bg-[#05050f] flex items-center justify-center text-center px-1">
              <span className="text-[9px] font-black text-white leading-tight truncate">
                {investorName.split(" ")[0]}
              </span>
            </div>
          </div>

          {/* 2. Orbit Rings & Orbiting Nodes */}
          {(["Pre-Seed", "Seed", "Series A"] as const).map((round) => {
            const radius = getOrbitRadius(round);
            const speed = getOrbitSpeed(round);
            const list = rounds[round];

            return (
              <div 
                key={round}
                style={{
                  width: radius * 2,
                  height: radius * 2,
                }}
                className="absolute border border-dashed border-white/5 rounded-full flex items-center justify-center pointer-events-none"
              >
                {/* Orbit track label */}
                <span className="absolute top-[-7px] text-[6.5px] font-mono text-slate-600 font-bold tracking-widest uppercase">
                  {round}
                </span>

                {/* Orbiting Startups Container (Animated rotation) */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full relative pointer-events-auto"
                >
                  {list.map((company, index) => {
                    const total = list.length;
                    const angle = (index * 2 * Math.PI) / total;
                    const cx = radius + radius * Math.cos(angle);
                    const cy = radius + radius * Math.sin(angle);

                    const isHovered = hoveredCompany?.name === company.name;

                    return (
                      <div
                        key={company.name}
                        style={{
                          left: cx - 5,
                          top: cy - 5,
                        }}
                        onMouseEnter={() => setHoveredCompany(company)}
                        onMouseLeave={() => setHoveredCompany(null)}
                        className="absolute w-2.5 h-2.5 rounded-full bg-white/70 hover:bg-accent-cyan hover:scale-130 border border-black cursor-pointer shadow-md transition-all z-10"
                      >
                        {/* Soft visual anchor glow */}
                        {isHovered && (
                          <span className="absolute inset-[-6px] rounded-full border border-accent-cyan/40 bg-accent-cyan/10 animate-ping" />
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* 3. Floating HUD detail card on hover */}
        <AnimatePresence>
          {hoveredCompany && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute bottom-4 left-4 right-4 p-3.5 apple-glass bg-[#05050f]/95 border-white/10 rounded-2xl z-30 font-mono text-[9px]"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-2">
                <div className="flex items-center gap-1">
                  <span className="text-white font-black">{hoveredCompany.name}</span>
                  <span className="px-1.5 py-0.2 rounded bg-white/5 border border-white/5 text-[7px] text-slate-500 font-bold uppercase">
                    {hoveredCompany.round}
                  </span>
                </div>
                <span className="text-accent-emerald font-black">
                  Match: {hoveredCompany.matchFactor}%
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-[8px] text-slate-400">
                <div>
                  <span className="text-slate-500 block text-[6.5px]">EST. TICKET</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredCompany.amount}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[6.5px]">SECTOR</span>
                  <span className="text-white font-bold block mt-0.5 truncate max-w-[80px]">{hoveredCompany.industry}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[6.5px]">ALLOCATION YEAR</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredCompany.year}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
