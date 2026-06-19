"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertTriangle, ShieldAlert, Award, Star, Compass } from "lucide-react";

interface Competitor {
  id: string;
  name: string;
  x: number;
  y: number;
  size: number;
  pricing: string;
  tech: string;
  funding: string;
  position: string;
  strength: string;
  weakness: string;
  tamCapture: string;
}

const competitors: Competitor[] = [
  {
    id: "comp_1",
    name: "Ironclad API",
    x: 60,
    y: 70,
    size: 26,
    pricing: "Custom contract sales (starts at $24,000/yr)",
    tech: "Enterprise cloud stack, legacy SQL databases",
    funding: "$150M Series D funding",
    position: "Market Leader in general corporate contract management",
    strength: "Broad enterprise contract coverage and large direct sales team.",
    weakness: "Extremely expensive setups; lacks real-time API schema validation loops.",
    tamCapture: "18%",
  },
  {
    id: "comp_2",
    name: "Vanta Scans",
    x: 340,
    y: 90,
    size: 24,
    pricing: "$10,000 to $30,000/yr subscription flat-tier",
    tech: "React dashboards, REST monitoring integrations",
    funding: "$240M Series C funding",
    position: "Ecosystem Giant in general automated security audits (SOC2/ISO)",
    strength: "Strong SOC2 compliance dashboard, high developer brand equity.",
    weakness: "Focuses on snapshot security logs rather than autonomous transactional compliance.",
    tamCapture: "12%",
  },
  {
    id: "comp_3",
    name: "Stealth FinAudit",
    x: 200,
    y: 270,
    size: 22,
    pricing: "Simulated subscription tiers ($299/mo standard)",
    tech: "Node scripts, manual parser templates",
    funding: "$500,000 pre-seed syndicate",
    position: "Stealth challenger in manual financial auditing software",
    strength: "Niche banking auditing patent registered.",
    weakness: "Pre-product validation stage; lacks developer API framework integrations.",
    tamCapture: "4%",
  },
];

export default function CompetitorIntelligence() {
  const [selectedComp, setSelectedComp] = useState<Competitor | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="w-full relative select-none">
      
      {/* Competitor Map Card */}
      <div className="w-full h-[320px] bg-white/[0.01] rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center p-4">
        
        {/* Visual background blueprint grid */}
        <div className="blueprint-grid-pattern absolute inset-0 opacity-15" />

        {/* SVG Network Canvas */}
        <svg
          viewBox="0 0 400 320"
          className="w-full h-full text-slate-500 z-10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Animated links */}
          {competitors.map((comp) => {
            const isHovered = hoveredId === comp.id;
            return (
              <motion.path
                key={`line-${comp.id}`}
                d={`M200 160 L${comp.x} ${comp.y}`}
                stroke={isHovered ? "var(--accent-purple)" : "rgba(255,255,255,0.06)"}
                strokeWidth="1.8"
                strokeDasharray="4 4"
                animate={{ strokeDashoffset: -40 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            );
          })}

          {/* Competitor Nodes */}
          {competitors.map((comp) => {
            const isHovered = hoveredId === comp.id;
            return (
              <g
                key={comp.id}
                onMouseEnter={() => setHoveredId(comp.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedComp(comp)}
                className="cursor-pointer"
              >
                <motion.circle
                  cx={comp.x}
                  cy={comp.y}
                  r={comp.size}
                  fill="#06060c"
                  stroke={isHovered ? "var(--accent-purple)" : "rgba(255,255,255,0.12)"}
                  strokeWidth="2"
                  whileHover={{ scale: 1.15 }}
                />
                {isHovered && (
                  <circle
                    cx={comp.x}
                    cy={comp.y}
                    r={comp.size + 6}
                    stroke="var(--accent-purple)"
                    strokeWidth="0.8"
                    opacity="0.3"
                  />
                )}
                <text
                  x={comp.x}
                  y={comp.y + 3}
                  textAnchor="middle"
                  fill={isHovered ? "var(--accent-purple)" : "#94a3b8"}
                  fontSize="7.5"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  {comp.name.split(" ")[0]}
                </text>
              </g>
            );
          })}

          {/* Center Target Startup Node ("Your Startup") */}
          <g>
            <circle
              cx="200"
              cy="160"
              r="32"
              fill="#020205"
              stroke="url(#compCenterGrad)"
              strokeWidth="3.5"
            />
            <motion.circle
              cx="200"
              cy="160"
              r="40"
              stroke="var(--accent-cyan)"
              strokeWidth="0.8"
              opacity="0.25"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <text
              x="200"
              y="163"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9.5"
              fontWeight="black"
              fontFamily="sans-serif"
              letterSpacing="0.5"
            >
              YOU
            </text>
          </g>

          <defs>
            <linearGradient id="compCenterGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="var(--accent-blue)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating instruction */}
        <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 rounded">
          Click nodes to launch deep comparison audit
        </div>
      </div>

      {/* Comparison Drawer overlay */}
      <AnimatePresence>
        {selectedComp && (
          <>
            {/* Dark background modal overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedComp(null)}
              className="fixed inset-0 bg-black/60 z-40 pointer-events-auto"
            />

            {/* Slide-over panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="fixed right-0 top-0 bottom-0 w-[420px] max-w-full bg-[#05050b]/98 border-l border-white/10 z-50 p-6 flex flex-col justify-between pointer-events-auto shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              {/* Header */}
              <div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent-purple" />
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      Competitor Comparison
                    </h3>
                  </div>
                  
                  <button
                    onClick={() => setSelectedComp(null)}
                    className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex flex-col gap-4 text-xs">
                  {/* Competitor Core Info Card */}
                  <div className="p-4 rounded-xl border border-accent-purple/20 bg-accent-purple/5 flex justify-between items-center">
                    <div>
                      <h4 className="text-base font-black text-white">{selectedComp.name}</h4>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5 block">
                        Market Position: {selectedComp.tamCapture} TAM Capture
                      </span>
                    </div>
                    <Compass className="w-7 h-7 text-accent-purple shrink-0 opacity-80" />
                  </div>

                  {/* Matrices */}
                  <div className="flex flex-col gap-3.5 mt-2">
                    
                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                        Pricing Structure
                      </span>
                      <p className="text-slate-200 font-medium leading-relaxed">
                        {selectedComp.pricing}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                        Technology Stack
                      </span>
                      <p className="text-slate-200 font-medium leading-relaxed font-mono text-[11px]">
                        {selectedComp.tech}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                        Funding Stage
                      </span>
                      <p className="text-slate-200 font-medium leading-relaxed">
                        {selectedComp.funding}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                        Market Positioning
                      </span>
                      <p className="text-slate-200 font-medium leading-relaxed">
                        {selectedComp.position}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 mt-1">
                      <div className="flex gap-2 items-start">
                        <Check size={14} className="text-accent-emerald shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[9px] text-accent-emerald font-bold uppercase tracking-widest block">
                            Key Strength
                          </span>
                          <p className="text-slate-300 leading-relaxed mt-0.5">
                            {selectedComp.strength}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 items-start mt-1">
                        <ShieldAlert size={14} className="text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[9px] text-red-400 font-bold uppercase tracking-widest block">
                            Core Vulnerability
                          </span>
                          <p className="text-slate-300 leading-relaxed mt-0.5">
                            {selectedComp.weakness}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => setSelectedComp(null)}
                className="w-full py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-center text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Close Comparison
              </button>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
