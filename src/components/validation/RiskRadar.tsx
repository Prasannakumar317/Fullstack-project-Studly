"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, ShieldCheck } from "lucide-react";

export interface RiskAxis {
  name: string;
  level: number; // 0 to 100
  mitigation: string;
  color: string;
  glow: string;
}

const defaultRisks: RiskAxis[] = [
  {
    name: "Legal",
    level: 75,
    mitigation: "Strictly adhere to auto-updating policy schemas; write standard client liability waivers.",
    color: "#f43f5e", // Rose/Red
    glow: "rgba(244, 63, 94, 0.45)",
  },
  {
    name: "Competition",
    level: 60,
    mitigation: "Establish pilot developer contracts early to construct a data integration moat.",
    color: "#ec4899", // Pink
    glow: "rgba(236, 72, 153, 0.45)",
  },
  {
    name: "Funding",
    level: 65,
    mitigation: "Draft NSF SBIR proposals matching compliance topics to secure non-dilutive capital.",
    color: "#10b981", // Emerald
    glow: "rgba(16, 185, 129, 0.45)",
  },
  {
    name: "Technology",
    level: 40,
    mitigation: "Build isolated data auditing sandboxes to avoid exposing live bank API logs.",
    color: "#06b6d4", // Cyan
    glow: "rgba(6, 182, 212, 0.45)",
  },
  {
    name: "Finance",
    level: 55,
    mitigation: "Conserve runway by hiring modular remote developers instead of high flat-fee firms.",
    color: "#f97316", // Orange
    glow: "rgba(249, 115, 22, 0.45)",
  },
  {
    name: "Market",
    level: 50,
    mitigation: "Secure early design partners who face high SEC audit fees to validate immediate pain.",
    color: "#3b82f6", // Blue
    glow: "rgba(59, 130, 246, 0.45)",
  },
  {
    name: "Operations",
    level: 30,
    mitigation: "Adopt standard SaaS SLA templates to automate customer on-boarding workflows.",
    color: "#eab308", // Yellow
    glow: "rgba(234, 179, 8, 0.45)",
  },
  {
    name: "Execution",
    level: 45,
    mitigation: "Execute structured sprint schedules, prioritizing primary API validation hooks first.",
    color: "#a855f7", // Purple
    glow: "rgba(168, 85, 247, 0.45)",
  },
];

interface RiskRadarProps {
  onHoverRisk: (risk: RiskAxis | null) => void;
}

export default function RiskRadar({ onHoverRisk }: RiskRadarProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const size = 300;
  const center = size / 2;
  const maxRadius = 100;
  const axisCount = defaultRisks.length;

  // Compute polar coordinates
  const getCoordinates = (index: number, level: number) => {
    const angle = (index * 2 * Math.PI) / axisCount - Math.PI / 2; // Offset to start at top
    const radius = (level / 100) * maxRadius;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return { x, y };
  };

  // Build polygon path string for active risks
  const polygonPoints = defaultRisks
    .map((risk, idx) => {
      const { x, y } = getCoordinates(idx, risk.level);
      return `${x},${y}`;
    })
    .join(" ");

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    onHoverRisk(defaultRisks[idx]);
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    onHoverRisk(null);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full select-none">
      
      {/* Radar SVG container */}
      <div className="relative w-[300px] h-[300px] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 300 300" className="w-full h-full text-slate-500">
          
          {/* Circular grid tracks (25%, 50%, 75%, 100%) */}
          {[25, 50, 75, 100].map((ring) => (
            <circle
              key={ring}
              cx={center}
              cy={center}
              r={(ring / 100) * maxRadius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.04)"
              strokeWidth="0.8"
              strokeDasharray="3 3"
            />
          ))}

          {/* Grid axis lines */}
          {defaultRisks.map((_, idx) => {
            const { x, y } = getCoordinates(idx, 100);
            return (
              <line
                key={idx}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="rgba(255, 255, 255, 0.03)"
                strokeWidth="1"
              />
            );
          })}

          {/* Outer Labels */}
          {defaultRisks.map((risk, idx) => {
            const { x, y } = getCoordinates(idx, 118);
            const textAnchor = x > center ? "start" : x < center ? "end" : "middle";
            return (
              <text
                key={risk.name}
                x={x}
                y={y + 3}
                fill={hoveredIdx === idx ? risk.color : "#64748b"}
                fontSize="8"
                fontWeight="bold"
                textAnchor={textAnchor}
                className="font-mono transition-colors duration-300"
              >
                {risk.name.toUpperCase()}
              </text>
            );
          })}

          {/* Filled radar polygon */}
          <polygon
            points={polygonPoints}
            fill="rgba(99, 102, 241, 0.15)"
            stroke="var(--accent-purple)"
            strokeWidth="1.5"
            className="transition-all duration-300"
          />

          {/* Interaction Nodes on vertices */}
          {defaultRisks.map((risk, idx) => {
            const { x, y } = getCoordinates(idx, risk.level);
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={risk.name}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
                className="cursor-pointer"
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 6 : 4}
                  fill="#05050b"
                  stroke={risk.color}
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
                {isHovered && (
                  <circle
                    cx={x}
                    cy={y}
                    r={12}
                    stroke={risk.color}
                    strokeWidth="0.8"
                    fill="transparent"
                    opacity="0.35"
                    className="animate-ping"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[7px] font-mono text-slate-500 font-bold uppercase tracking-widest">
            Risk Radar
          </span>
          <span className="text-xl font-bold text-white mt-0.5">
            {hoveredIdx !== null ? `${defaultRisks[hoveredIdx].level}%` : "Stable"}
          </span>
        </div>
      </div>

      {/* Mitigation details card */}
      <div className="w-full max-w-md min-h-[92px] apple-glass p-4 bg-[#08080f]/45 text-center flex flex-col justify-center gap-1.5 border-dashed border-white/5">
        <AnimatePresence mode="wait">
          {hoveredIdx !== null ? (
            <motion.div
              key={`mitigate-${hoveredIdx}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: defaultRisks[hoveredIdx].color }}>
                <AlertCircle size={12} /> {defaultRisks[hoveredIdx].name} Risk Mitigation
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
                {defaultRisks[hoveredIdx].mitigation}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="default-mitigate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider">
                <ShieldCheck size={12} className="text-accent-emerald" /> Risk Assessment Moat
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Hover over the risk vertices to assess specific compliance threats and load AI CSO mitigations.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
