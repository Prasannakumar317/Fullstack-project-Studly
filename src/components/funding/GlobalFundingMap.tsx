"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Globe, Sparkles, Navigation } from "lucide-react";

interface Hub {
  id: string;
  name: string;
  country: string;
  x: number; // SVG center coordinate
  y: number; // SVG center coordinate
  stats: {
    grants: number;
    accelerators: number;
    vcs: number;
    angels: number;
  };
}

const investmentHubs: Hub[] = [
  { 
    id: "sf", 
    name: "San Francisco", 
    country: "United States", 
    x: 150, 
    y: 130,
    stats: { grants: 18, accelerators: 12, vcs: 95, angels: 210 }
  },
  { 
    id: "ny", 
    name: "New York", 
    country: "United States", 
    x: 230, 
    y: 140,
    stats: { grants: 14, accelerators: 8, vcs: 64, angels: 145 }
  },
  { 
    id: "london", 
    name: "London", 
    country: "United Kingdom", 
    x: 480, 
    y: 110,
    stats: { grants: 25, accelerators: 15, vcs: 48, angels: 120 }
  },
  { 
    id: "berlin", 
    name: "Berlin", 
    country: "Germany", 
    x: 520, 
    y: 115,
    stats: { grants: 30, accelerators: 10, vcs: 35, angels: 90 }
  },
  { 
    id: "bangalore", 
    name: "Bangalore", 
    country: "India", 
    x: 690, 
    y: 210,
    stats: { grants: 12, accelerators: 14, vcs: 28, angels: 85 }
  },
  { 
    id: "singapore", 
    name: "Singapore", 
    country: "Singapore", 
    x: 730, 
    y: 235,
    stats: { grants: 22, accelerators: 9, vcs: 42, angels: 110 }
  },
  { 
    id: "tokyo", 
    name: "Tokyo", 
    country: "Japan", 
    x: 820, 
    y: 155,
    stats: { grants: 15, accelerators: 6, vcs: 22, angels: 65 }
  },
];

interface GlobalFundingMapProps {
  selectedHubId: string | null;
  onSelectHub: (hub: Hub | null) => void;
  startupCity: string;
}

export default function GlobalFundingMap({ selectedHubId, onSelectHub, startupCity }: GlobalFundingMapProps) {
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null);

  // Find startup headquarters coordinate in map
  // Vektor AI is in San Francisco, so SF is the HQ
  const hqHub = investmentHubs.find(h => h.name.toLowerCase() === startupCity.toLowerCase()) || investmentHubs[0];

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Map Header details */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Globe size={13} className="text-accent-cyan animate-pulse" />
          Interactive Global Investment Hubs
        </div>
        <div className="text-[9.5px] text-slate-500 font-bold uppercase font-mono flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-ping" />
          HQ: {hqHub.name}
        </div>
      </div>

      <div className="relative w-full bg-[#05050b]/85 border border-white/5 rounded-3xl p-4 overflow-hidden h-[420px] flex items-center justify-center">
        {/* Underlay Blueprint Grids */}
        <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

        {/* Global World Vector Map Layer */}
        <svg 
          viewBox="0 0 1000 450" 
          className="w-full h-full relative z-10 opacity-75"
        >
          {/* Mock outline polygons for grid elements */}
          {/* Render lines mapping latitude and longitudes */}
          <g stroke="rgba(255,255,255,0.015)" strokeWidth="0.8" fill="none">
            <line x1="0" y1="75" x2="1000" y2="75" />
            <line x1="0" y1="150" x2="1000" y2="150" />
            <line x1="0" y1="225" x2="1000" y2="225" />
            <line x1="0" y1="300" x2="1000" y2="300" />
            <line x1="0" y1="375" x2="1000" y2="375" />
            
            <line x1="166" y1="0" x2="166" y2="450" />
            <line x1="333" y1="0" x2="333" y2="450" />
            <line x1="500" y1="0" x2="500" y2="450" />
            <line x1="666" y1="0" x2="666" y2="450" />
            <line x1="833" y1="0" x2="833" y2="450" />
          </g>

          {/* Draw connecting flight arcs from Startup HQ to selected/hovered hub */}
          {investmentHubs.map((hub) => {
            if (hub.id === hqHub.id) return null;
            
            const isSelected = selectedHubId === hub.id;
            const isHovered = hoveredHub?.id === hub.id;
            const isActive = isSelected || isHovered;

            // Compute bezier control points
            const startX = hqHub.x;
            const startY = hqHub.y;
            const endX = hub.x;
            const endY = hub.y;
            
            const dx = endX - startX;
            const dy = endY - startY;
            const midX = (startX + endX) / 2;
            const midY = (startY + endY) / 2 - Math.abs(dx) * 0.15; // arc height

            return (
              <g key={`path-${hub.id}`}>
                {/* Connection line path background */}
                <path
                  d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
                  fill="transparent"
                  stroke={isActive ? "rgba(6, 182, 212, 0.25)" : "rgba(255, 255, 255, 0.02)"}
                  strokeWidth={isActive ? "2" : "1"}
                  className="transition-colors duration-300"
                />

                {/* Animated dash track */}
                {isActive && (
                  <motion.path
                    d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
                    fill="transparent"
                    stroke="url(#mapLineGradient)"
                    strokeWidth="2"
                    strokeDasharray="5 7"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </g>
            );
          })}

          <defs>
            <linearGradient id="mapLineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-emerald)" />
              <stop offset="50%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="var(--accent-purple)" />
            </linearGradient>
          </defs>

          {/* Draw hubs pins */}
          {investmentHubs.map((hub) => {
            const isHQ = hub.id === hqHub.id;
            const isSelected = selectedHubId === hub.id;
            const isHovered = hoveredHub?.id === hub.id;

            return (
              <g 
                key={hub.id}
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
                onClick={() => onSelectHub(isSelected ? null : hub)}
                className="cursor-pointer"
              >
                {/* Glowing underlay circle */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHQ ? 9 : 7}
                  fill={isHQ ? "rgba(16, 185, 129, 0.15)" : isSelected ? "rgba(6, 182, 212, 0.2)" : "rgba(168, 85, 247, 0.04)"}
                  className="transition-all duration-300"
                />

                {/* Pulse animation for selected/hovered */}
                {(isSelected || isHovered || isHQ) && (
                  <motion.circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isHQ ? 18 : 14}
                    fill="none"
                    stroke={isHQ ? "var(--accent-emerald)" : "var(--accent-cyan)"}
                    strokeWidth="1"
                    animate={{ scale: [0.8, 1.4, 0.8], opacity: [0, 0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}

                {/* Main hub dot */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHQ ? 4.5 : 3.5}
                  fill={isHQ ? "var(--accent-emerald)" : isSelected ? "var(--accent-cyan)" : "#6366f1"}
                  className="transition-colors duration-300"
                />
              </g>
            );
          })}
        </svg>

        {/* Tactical Hover Information Overlay */}
        <AnimatePresence>
          {(hoveredHub || selectedHubId) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute top-4 left-4 p-4 w-72 apple-glass bg-[#05050a]/95 border-white/10 rounded-2xl z-20 font-mono text-[9.5px] text-left"
            >
              {(() => {
                const hub = hoveredHub || investmentHubs.find(h => h.id === selectedHubId)!;
                const isHQ = hub.id === hqHub.id;
                return (
                  <>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} className={isHQ ? "text-accent-emerald" : "text-accent-cyan"} />
                        <span className="text-white font-bold text-[10.5px]">{hub.name}</span>
                      </div>
                      <span className="text-slate-500 font-bold uppercase text-[7.5px]">
                        {hub.country}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 leading-relaxed font-semibold text-slate-400">
                      <div>
                        <span className="text-[7.5px] text-slate-500 font-bold uppercase block">VC Networks</span>
                        <span className="text-white font-bold block mt-0.5">{hub.stats.vcs} Active Firms</span>
                      </div>
                      <div>
                        <span className="text-[7.5px] text-slate-500 font-bold uppercase block">Angel Syndicates</span>
                        <span className="text-white font-bold block mt-0.5">{hub.stats.angels} Backers</span>
                      </div>
                      <div className="col-span-2 border-t border-white/5 pt-2 mt-1 grid grid-cols-2 gap-3">
                        <div>
                          <span className="text-[7.5px] text-slate-500 font-bold uppercase block">Government Grants</span>
                          <span className="text-accent-cyan font-bold block mt-0.5">{hub.stats.grants} Available</span>
                        </div>
                        <div>
                          <span className="text-[7.5px] text-slate-500 font-bold uppercase block">Accelerators</span>
                          <span className="text-accent-purple font-bold block mt-0.5">{hub.stats.accelerators} Programs</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-white/5 flex items-center justify-between text-[7px] text-slate-500 font-bold uppercase">
                      {isHQ ? (
                        <span className="text-accent-emerald flex items-center gap-1"><Sparkles size={8} /> Headquarters Node</span>
                      ) : (
                        <span>Click Hub to filter matching capital</span>
                      )}
                      {selectedHubId === hub.id && <span className="text-accent-cyan">Active Filter</span>}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Coordinates legend */}
        <div className="absolute bottom-4 left-4 font-mono text-[8px] text-slate-500 font-bold uppercase flex flex-col gap-0.5 tracking-wider select-none">
          <span>LATENCY_LAT_LNG_MATRIX</span>
          <span>FLIGHT_VECTOR: HQ_SF {"->"} INTERN_HUBS</span>
        </div>

      </div>

    </div>
  );
}
