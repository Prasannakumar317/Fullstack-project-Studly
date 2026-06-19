"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, ShieldAlert, CheckCircle } from "lucide-react";

interface Competitor {
  id: string;
  name: string;
  x: number;
  y: number;
  size: number;
  strength: string;
  weakness: string;
  tamCapture: string;
}

const defaultCompetitors: Competitor[] = [
  {
    id: "comp_1",
    name: "Ironclad API",
    x: 60,
    y: 50,
    size: 26,
    strength: "Broad enterprise contract coverage and large sales team.",
    weakness: "Extremely expensive setups; lacks real-time API schema validation loops.",
    tamCapture: "18%",
  },
  {
    id: "comp_2",
    name: "Vanta Scans",
    x: 320,
    y: 70,
    size: 24,
    strength: "Strong SOC2 compliance dashboard and brand equity.",
    weakness: "Focuses on snapshot security logs rather than autonomous transactional compliance.",
    tamCapture: "12%",
  },
  {
    id: "comp_3",
    name: "Stealth FinAudit",
    x: 180,
    y: 280,
    size: 22,
    strength: "Niche banking auditing patent registered.",
    weakness: "Pre-product validation stage; lacks developer API framework integrations.",
    tamCapture: "4%",
  },
];

export default function CompetitorGraph() {
  const [hoveredComp, setHoveredComp] = useState<Competitor | null>(null);

  return (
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
        {/* Pulsating link lines */}
        {defaultCompetitors.map((comp) => (
          <motion.path
            key={`line-${comp.id}`}
            d={`M200 160 L${comp.x} ${comp.y}`}
            stroke={hoveredComp?.id === comp.id ? "var(--accent-purple)" : "rgba(255,255,255,0.06)"}
            strokeWidth="1.8"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: -40 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        ))}

        {/* Competitor Nodes */}
        {defaultCompetitors.map((comp) => (
          <g
            key={comp.id}
            onMouseEnter={() => setHoveredComp(comp)}
            onMouseLeave={() => setHoveredComp(null)}
            className="cursor-pointer"
          >
            <motion.circle
              cx={comp.x}
              cy={comp.y}
              r={comp.size}
              fill="#06060c"
              stroke={hoveredComp?.id === comp.id ? "var(--accent-purple)" : "rgba(255,255,255,0.12)"}
              strokeWidth="2"
              whileHover={{ scale: 1.15 }}
            />
            {hoveredComp?.id === comp.id && (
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
              fill={hoveredComp?.id === comp.id ? "var(--accent-purple)" : "#94a3b8"}
              fontSize="7.5"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              {comp.name.split(" ")[0]}
            </text>
          </g>
        ))}

        {/* Center Target Startup Node ("Your Startup") */}
        <g>
          <circle
            cx="200"
            cy="160"
            r="32"
            fill="#020205"
            stroke="url(#centerNodeGrad)"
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
          <linearGradient id="centerNodeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent-cyan)" />
            <stop offset="100%" stopColor="var(--accent-blue)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating Competitor Detail Glass overlay */}
      <AnimatePresence>
        {hoveredComp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 15 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-4 left-4 right-4 z-20 apple-glass p-3.5 bg-[#07070d]/95 flex flex-col gap-2 pointer-events-none"
          >
            <div className="flex justify-between items-center border-b border-white/5 pb-1">
              <span className="text-xs font-bold text-white tracking-wide">{hoveredComp.name}</span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-accent-purple/15 text-accent-purple border border-accent-purple/20">
                TAM Capture: {hoveredComp.tamCapture}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-[10px] leading-relaxed">
              <div className="flex gap-1.5 items-start">
                <CheckCircle size={12} className="text-accent-emerald shrink-0 mt-0.5" />
                <p className="text-slate-300">
                  <strong className="text-white">Strength:</strong> {hoveredComp.strength}
                </p>
              </div>
              <div className="flex gap-1.5 items-start">
                <ShieldAlert size={12} className="text-red-400 shrink-0 mt-0.5" />
                <p className="text-slate-300">
                  <strong className="text-white">Weakness:</strong> {hoveredComp.weakness}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helper guide */}
      {!hoveredComp && (
        <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 rounded">
          Hover nodes to audit competitor gaps
        </div>
      )}
    </div>
  );
}
