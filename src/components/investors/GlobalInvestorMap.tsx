"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Globe, Sparkles, Navigation, Layers } from "lucide-react";

export interface InvestorHub {
  id: string;
  name: string;
  country: string;
  x: number;
  y: number;
  stats: {
    vcs: number;
    angels: number;
    corporates: number;
    familyOffices: number;
    microVcs: number;
  };
  sectors: string[];
}

export const investorHubs: InvestorHub[] = [
  {
    id: "sf",
    name: "San Francisco",
    country: "United States",
    x: 160,
    y: 140,
    stats: { vcs: 140, angels: 320, corporates: 52, familyOffices: 28, microVcs: 85 },
    sectors: ["AI/ML", "DevTools", "SaaS", "DeepTech"]
  },
  {
    id: "ny",
    name: "New York",
    country: "United States",
    x: 240,
    y: 150,
    stats: { vcs: 95, angels: 210, corporates: 40, familyOffices: 45, microVcs: 50 },
    sectors: ["Fintech", "Enterprise SaaS", "Web3", "EdTech"]
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    x: 480,
    y: 120,
    stats: { vcs: 78, angels: 165, corporates: 28, familyOffices: 32, microVcs: 40 },
    sectors: ["Fintech", "Security", "AI", "ClimateTech"]
  },
  {
    id: "tel_aviv",
    name: "Tel Aviv",
    country: "Israel",
    x: 580,
    y: 160,
    stats: { vcs: 45, angels: 90, corporates: 15, familyOffices: 10, microVcs: 22 },
    sectors: ["Cybersecurity", "DeepTech", "AI Agents", "Cloud"]
  },
  {
    id: "bangalore",
    name: "Bangalore",
    country: "India",
    x: 690,
    y: 220,
    stats: { vcs: 55, angels: 140, corporates: 20, familyOffices: 15, microVcs: 35 },
    sectors: ["Fintech", "SaaS", "Consumer tech", "EdTech"]
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore",
    x: 740,
    y: 245,
    stats: { vcs: 65, angels: 120, corporates: 30, familyOffices: 60, microVcs: 28 },
    sectors: ["Fintech", "Web3", "ClimateTech", "DeepTech"]
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    x: 820,
    y: 165,
    stats: { vcs: 35, angels: 75, corporates: 45, familyOffices: 18, microVcs: 15 },
    sectors: ["Robotics", "Hardware", "AI Core", "Gaming"]
  }
];

interface GlobalInvestorMapProps {
  selectedHubId: string | null;
  onSelectHub: (hub: InvestorHub | null) => void;
  startupCity: string;
}

type MapLayerFilter = "All" | "vcs" | "angels" | "corporates" | "familyOffices";

export default function GlobalInvestorMap({ selectedHubId, onSelectHub, startupCity }: GlobalInvestorMapProps) {
  const [hoveredHub, setHoveredHub] = useState<InvestorHub | null>(null);
  const [layerFilter, setLayerFilter] = useState<MapLayerFilter>("All");
  const [zoomState, setZoomState] = useState<{ x: number; y: number; scale: number }>({ x: 0, y: 0, scale: 1 });

  const hqHub = investorHubs.find(h => h.name.toLowerCase() === startupCity.toLowerCase()) || investorHubs[0];

  const handleHubClick = (hub: InvestorHub) => {
    const isSelected = selectedHubId === hub.id;
    if (isSelected) {
      onSelectHub(null);
      setZoomState({ x: 0, y: 0, scale: 1 });
    } else {
      onSelectHub(hub);
      // Compute zoom focus translation coordinates to center on SVG coordinates
      const targetScale = 2.0;
      const targetX = 500 - hub.x * targetScale;
      const targetY = 225 - hub.y * targetScale;
      setZoomState({ x: targetX, y: targetY, scale: targetScale });
    }
  };

  const getHeatValue = (hub: InvestorHub) => {
    if (layerFilter === "All") {
      return hub.stats.vcs + hub.stats.angels + hub.stats.corporates + hub.stats.familyOffices;
    }
    return hub.stats[layerFilter];
  };

  const maxHeat = Math.max(...investorHubs.map(h => getHeatValue(h)));

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Map Header controls & layers */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Globe size={13} className="text-accent-cyan animate-pulse" />
          Interactive Global Investor Constellation
        </div>

        {/* Category Layers */}
        <div className="bg-[#05050b]/80 p-1.5 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold self-stretch sm:self-auto justify-start overflow-x-auto">
          {(["All", "vcs", "angels", "corporates", "familyOffices"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setLayerFilter(filter)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all shrink-0 ${
                layerFilter === filter 
                  ? "bg-white/10 text-white border border-white/5 shadow-sm" 
                  : "text-slate-500 hover:text-slate-300 border border-transparent"
              }`}
            >
              {filter === "vcs" 
                ? "VC FIRMS" 
                : filter === "corporates" 
                ? "CVCs" 
                : filter === "familyOffices" 
                ? "FAMILY OFFICES" 
                : filter.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full bg-[#05050b]/85 border border-white/5 rounded-3xl p-4 overflow-hidden h-[420px] flex items-center justify-center">
        {/* Underlay coordinate grid mesh */}
        <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

        {/* SVG World Map Canvas */}
        <motion.svg 
          viewBox="0 0 1000 450" 
          className="w-full h-full relative z-10 opacity-75 origin-top-left"
          animate={{
            x: zoomState.x,
            y: zoomState.y,
            scale: zoomState.scale
          }}
          transition={{ type: "spring", stiffness: 180, damping: 25 }}
        >
          {/* Coordinates grid lines */}
          <g stroke="rgba(255,255,255,0.01)" strokeWidth="0.8" fill="none">
            {[75, 150, 225, 300, 375].map(y => (
              <line key={y} x1="0" y1={y} x2="1000" y2={y} />
            ))}
            {[166, 333, 500, 666, 833].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2="450" />
            ))}
          </g>

          {/* Draw connecting flight arcs from Startup HQ (SF) to other hubs */}
          {investorHubs.map((hub) => {
            if (hub.id === hqHub.id) return null;
            
            const isSelected = selectedHubId === hub.id;
            const isHovered = hoveredHub?.id === hub.id;
            const isActive = isSelected || isHovered;

            const startX = hqHub.x;
            const startY = hqHub.y;
            const endX = hub.x;
            const endY = hub.y;
            
            const dx = endX - startX;
            const midX = (startX + endX) / 2;
            const midY = (startY + endY) / 2 - Math.abs(dx) * 0.15; // arc curve height

            return (
              <g key={`route-${hub.id}`}>
                {/* Static line pathway */}
                <path
                  d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
                  fill="transparent"
                  stroke={isActive ? "rgba(6, 182, 212, 0.25)" : "rgba(255, 255, 255, 0.015)"}
                  strokeWidth={isActive ? "1.5" : "0.8"}
                  className="transition-all duration-300"
                />

                {/* Animated dash flow */}
                {isActive && (
                  <motion.path
                    d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
                    fill="transparent"
                    stroke="url(#mapLineGradient)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </g>
            );
          })}

          <defs>
            <linearGradient id="mapLineGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent-emerald)" />
              <stop offset="50%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="var(--accent-purple)" />
            </linearGradient>
          </defs>

          {/* Draw hubs pins */}
          {investorHubs.map((hub) => {
            const isHQ = hub.id === hqHub.id;
            const isSelected = selectedHubId === hub.id;
            const isHovered = hoveredHub?.id === hub.id;

            // Compute radius relative to heat/firm counts
            const heatVal = getHeatValue(hub);
            const radiusScale = 3 + (heatVal / maxHeat) * 5.5;

            return (
              <g 
                key={hub.id}
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
                onClick={() => handleHubClick(hub)}
                className="cursor-pointer"
              >
                {/* Node halo glow */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={radiusScale + (isHQ ? 8 : 4)}
                  fill={isHQ ? "rgba(16, 185, 129, 0.15)" : isSelected ? "rgba(6, 182, 212, 0.18)" : "rgba(168, 85, 247, 0.03)"}
                  className="transition-all duration-300"
                />

                {/* Pulsing ring */}
                {(isSelected || isHovered || isHQ) && (
                  <motion.circle
                    cx={hub.x}
                    cy={hub.y}
                    r={radiusScale + (isHQ ? 16 : 10)}
                    fill="none"
                    stroke={isHQ ? "var(--accent-emerald)" : "var(--accent-cyan)"}
                    strokeWidth="0.8"
                    animate={{ scale: [0.85, 1.3, 0.85], opacity: [0, 0.4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                )}

                {/* Main pin core */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={radiusScale}
                  fill={isHQ ? "var(--accent-emerald)" : isSelected ? "var(--accent-cyan)" : "#8b5cf6"}
                  className="transition-colors duration-300"
                />
              </g>
            );
          })}
        </motion.svg>

        {/* Detailed Hub Metrics HUD (Overlay on zoom/selection) */}
        <AnimatePresence>
          {(hoveredHub || selectedHubId) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute top-4 left-4 p-4.5 w-72 apple-glass bg-[#05050a]/95 border-white/10 rounded-2xl z-20 font-mono text-[9px] text-left"
            >
              {(() => {
                const hub = hoveredHub || investorHubs.find(h => h.id === selectedHubId)!;
                const isHQ = hub.id === hqHub.id;
                return (
                  <>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} className={isHQ ? "text-accent-emerald" : "text-accent-cyan"} />
                        <span className="text-white font-bold text-[10px]">{hub.name}</span>
                      </div>
                      <span className="text-slate-500 font-bold uppercase text-[7px]">
                        {hub.country}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 leading-relaxed font-semibold text-slate-400">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 uppercase text-[7.5px]">VC Allocators:</span>
                        <span className="text-white font-bold">{hub.stats.vcs} Firms</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 uppercase text-[7.5px]">Angel Investors:</span>
                        <span className="text-white font-bold">{hub.stats.angels} Backers</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 uppercase text-[7.5px]">Corporate Funds:</span>
                        <span className="text-white font-bold">{hub.stats.corporates} Funds</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 uppercase text-[7.5px]">Family Offices:</span>
                        <span className="text-accent-cyan font-bold">{hub.stats.familyOffices} Offices</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 uppercase text-[7.5px]">Micro VCs & Seed Funds:</span>
                        <span className="text-accent-purple font-bold">{hub.stats.microVcs} Pools</span>
                      </div>

                      <div className="border-t border-white/5 pt-2 mt-1 flex flex-col gap-1">
                        <span className="text-slate-500 uppercase text-[7.5px]">Focus Sectors:</span>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {hub.sectors.map(s => (
                            <span key={s} className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[7px] font-bold text-slate-300">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-white/5 flex items-center justify-between text-[7px] text-slate-500 font-bold uppercase">
                      {isHQ ? (
                        <span className="text-accent-emerald flex items-center gap-1"><Sparkles size={8} /> HQ Node</span>
                      ) : (
                        <span>Click to filter matches</span>
                      )}
                      {selectedHubId === hub.id && <span className="text-accent-cyan">Zoom Active</span>}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reset zoom indicator */}
        {selectedHubId && (
          <button
            onClick={() => {
              onSelectHub(null);
              setZoomState({ x: 0, y: 0, scale: 1 });
            }}
            className="absolute bottom-4 right-4 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-[8px] font-mono font-bold text-slate-400 hover:text-white cursor-pointer uppercase tracking-wider z-20"
          >
            Reset Zoom
          </button>
        )}

      </div>
    </div>
  );
}
