"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, Orbit, Award, Info } from "lucide-react";

export interface PlanetNode {
  id: string;
  name: string;
  color: string;
  radius: number;
  speed: number; // seconds per orbit rotation
  stats: {
    documentsCount: number;
    checklistsCount: number;
    schemesCount: number;
  };
  recommendedGuide: string;
}

export const categoryPlanets: PlanetNode[] = [
  { id: "cat_ai", name: "AI", color: "#34d399", radius: 55, speed: 20, stats: { documentsCount: 12, checklistsCount: 4, schemesCount: 2 }, recommendedGuide: "Multi-Agent State persistence loops" },
  { id: "cat_tech", name: "Technology", color: "#06b6d4", radius: 90, speed: 30, stats: { documentsCount: 24, checklistsCount: 8, schemesCount: 3 }, recommendedGuide: "Delaware Sandbox API check guides" },
  { id: "cat_fundraising", name: "Fundraising", color: "#a855f7", radius: 125, speed: 40, stats: { documentsCount: 18, checklistsCount: 6, schemesCount: 5 }, recommendedGuide: "Post-money SAFE dilution cap sheet" },
  { id: "cat_legal", name: "Legal", color: "#f59e0b", radius: 160, speed: 50, stats: { documentsCount: 15, checklistsCount: 5, schemesCount: 4 }, recommendedGuide: "Delaware incorporation certification checklists" },
  { id: "cat_product", name: "Product", color: "#8b5cf6", radius: 195, speed: 60, stats: { documentsCount: 20, checklistsCount: 9, schemesCount: 2 }, recommendedGuide: "Continuous feature validation metrics" },
  { id: "cat_marketing", name: "Marketing", color: "#ec4899", radius: 230, speed: 70, stats: { documentsCount: 14, checklistsCount: 7, schemesCount: 1 }, recommendedGuide: "Bottom-Up TAM customer acquisition matrices" }
];

interface KnowledgeGalaxyProps {
  onSelectCategory: (categoryKey: string) => void;
  activeCategoryKey: string | null;
}

export default function KnowledgeGalaxy({ onSelectCategory, activeCategoryKey }: KnowledgeGalaxyProps) {
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetNode | null>(null);

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto text-left">
      
      {/* Visual Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Orbit size={13} className="text-accent-cyan animate-spin [animation-duration:12s]" />
          Knowledge Galaxy Model
        </div>
        <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase">
          Spin Speed: Realtime
        </span>
      </div>

      {/* Main Galaxy Container Box */}
      <div className="relative w-full h-[360px] bg-[#030308]/60 border border-white/5 rounded-3xl overflow-hidden flex items-center justify-center">
        {/* Orbital blueprint patterns */}
        <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.05]" />
        
        <div className="relative w-[340px] h-[340px] flex items-center justify-center scale-95 md:scale-100">
          
          {/* 1. Central AI Knowledge Core */}
          <div className="absolute w-14 h-14 rounded-full bg-gradient-to-tr from-accent-purple via-accent-cyan to-accent-emerald flex flex-col items-center justify-center p-0.5 shadow-[0_0_25px_rgba(6,182,212,0.3)] z-20">
            <div className="w-full h-full rounded-full bg-[#05050f] flex items-center justify-center text-center px-1 font-mono">
              <span className="text-[9px] font-black text-white leading-tight uppercase">
                LIBRARY
              </span>
            </div>
          </div>

          {/* 2. Concentric Orbit Rings & Orbiting Planet Nodes */}
          {categoryPlanets.map((planet) => {
            const isHovered = hoveredPlanet?.id === planet.id;
            const isActive = activeCategoryKey === planet.id;

            return (
              <div 
                key={planet.id}
                style={{
                  width: planet.radius * 2,
                  height: planet.radius * 2,
                }}
                className="absolute border border-dashed border-white/5 rounded-full flex items-center justify-center pointer-events-none"
              >
                {/* Orbit track labels */}
                <span className="absolute top-[-7.5px] text-[6.5px] font-mono text-slate-700 font-black tracking-widest uppercase">
                  {planet.name}
                </span>

                {/* Animated rotation (Planet Container) */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: planet.speed, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full relative pointer-events-auto"
                >
                  {/* Planet Sphere Node */}
                  <div
                    onMouseEnter={() => setHoveredPlanet(planet)}
                    onMouseLeave={() => setHoveredPlanet(null)}
                    onClick={() => onSelectCategory(planet.id)}
                    className="absolute rounded-full border border-black cursor-pointer shadow-md hover:scale-130 transition-all z-10"
                    style={{ 
                      backgroundColor: planet.color,
                      boxShadow: isHovered || isActive ? `0 0 12px ${planet.color}` : `0 0 4px ${planet.color}80`,
                      left: planet.radius - 7,
                      top: -7,
                      width: 14,
                      height: 14
                    }}
                  >
                    {/* Pulsing selection indicators */}
                    {(isHovered || isActive) && (
                      <span className="absolute inset-[-6px] rounded-full border border-white/30 bg-white/5 animate-ping" />
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* 3. Floating HUD detail card on hover */}
        <AnimatePresence>
          {hoveredPlanet && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute bottom-4 left-4 right-4 p-3.5 apple-glass bg-[#05050f]/95 border-white/10 rounded-2xl z-30 font-mono text-[9px]"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-black" style={{ backgroundColor: hoveredPlanet.color }} />
                  <span className="text-white font-black">{hoveredPlanet.name} Universe</span>
                </div>
                <span className="text-accent-cyan font-black uppercase text-[7.5px] flex items-center gap-0.5">
                  <Sparkles size={10} className="animate-pulse" /> Personalizing: 98% Fit
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-[8.5px] text-slate-400">
                <div>
                  <span className="text-slate-500 block text-[6.5px] font-bold">DOCUMENTS</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredPlanet.stats.documentsCount} Files</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[6.5px] font-bold">CHECKLISTS</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredPlanet.stats.checklistsCount} Audits</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[6.5px] font-bold">SCHEMES</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredPlanet.stats.schemesCount} Grants</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-2.5 mt-2.5 flex items-center gap-2 text-slate-500 text-[8.5px]">
                <Info size={11} className="text-accent-cyan shrink-0" />
                <div className="truncate">
                  <span className="text-slate-300 font-bold">Suggested:</span> {hoveredPlanet.recommendedGuide}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
