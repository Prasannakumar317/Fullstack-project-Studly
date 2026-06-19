"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface SegmentData {
  name: string;
  score: number;
  desc: string;
  color: string;
  glow: string;
  details: string;
}

const segments: SegmentData[] = [
  {
    name: "Innovation",
    score: 88,
    desc: "10x faster compliance hooks",
    color: "#a855f7", // Purple
    glow: "rgba(168, 85, 247, 0.4)",
    details: "Autonomous API schema loops replace manual legal processes, providing a major proprietary tech barrier.",
  },
  {
    name: "Market",
    score: 90,
    desc: "Huge fintech compliance demand",
    color: "#3b82f6", // Blue
    glow: "rgba(59, 130, 246, 0.4)",
    details: "Financial regulators are ramping up auditing penalties, driving high demand for validation frameworks.",
  },
  {
    name: "Technology",
    score: 85,
    desc: "Highly scalable audit core",
    color: "#06b6d4", // Cyan
    glow: "rgba(6, 182, 212, 0.4)",
    details: "Engineered on dynamic parser stacks, minimizing API pipeline overhead under transaction volumes.",
  },
  {
    name: "Execution",
    score: 76,
    desc: "Lean operations layout",
    color: "#10b981", // Emerald
    glow: "rgba(16, 185, 129, 0.4)",
    details: "Roadmap outlines low overhead milestones, though initial dev sourcing remains a core focus.",
  },
  {
    name: "Revenue",
    score: 92,
    desc: "Volumetric transactional model",
    color: "#eab308", // Yellow
    glow: "rgba(234, 179, 8, 0.4)",
    details: "Volumetric pricing model captures high upside from scaling fintech design partners.",
  },
  {
    name: "Competition",
    score: 79,
    desc: "Highly protected brand moat",
    color: "#f43f5e", // Rose
    glow: "rgba(244, 63, 94, 0.4)",
    details: "Secures proprietary data pathways, isolating platform from copycat SaaS solutions.",
  },
  {
    name: "Scalability",
    score: 86,
    desc: "Cloud-native auto replication",
    color: "#6366f1", // Indigo
    glow: "rgba(99, 102, 241, 0.4)",
    details: "Each design partner adds near-zero variable cost, guaranteeing massive long-term operating margins.",
  },
  {
    name: "Risk Profile",
    score: 82,
    desc: "Highly favorable compliance score",
    color: "#f97316", // Orange
    glow: "rgba(249, 115, 22, 0.4)",
    details: "Main risks stem from updates to regional banking laws, mitigated by auto-updating schema policies.",
  },
  {
    name: "Funding Potential",
    score: 91,
    desc: "High non-dilutive grant alignment",
    color: "#ec4899", // Pink
    glow: "rgba(236, 72, 153, 0.4)",
    details: "Matches NSF SBIR grant requirements at 91%, creating massive early non-dilutive capital potential.",
  },
];

interface ScoreWheelProps {
  onHoverSegment: (segment: SegmentData | null) => void;
  overallScore?: number;
}

export default function ScoreWheel({ onHoverSegment, overallScore = 94 }: ScoreWheelProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const radius = 105;
  const strokeWidth = 18;
  const innerRadius = radius - strokeWidth / 2;
  const center = 150;
  
  // Calculate SVG arc path parameters
  const getArcPath = (startAngle: number, endAngle: number) => {
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = center + innerRadius * Math.cos(startRad);
    const y1 = center + innerRadius * Math.sin(startRad);
    const x2 = center + innerRadius * Math.cos(endRad);
    const y2 = center + innerRadius * Math.sin(endRad);

    const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
    return `M ${x1} ${y1} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    onHoverSegment(segments[idx]);
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    onHoverSegment(null);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full select-none">
      
      {/* Dynamic Wheel SVG */}
      <div className="relative w-[300px] h-[300px] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 300 300" className="w-full h-full transform">
          {/* Defs for gradients/shadows */}
          <defs>
            <radialGradient id="centerWheelGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.15)" />
              <stop offset="60%" stopColor="rgba(99, 102, 241, 0.04)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          {/* Underlay glowing center shadow */}
          <circle cx={center} cy={center} r={innerRadius + 15} fill="url(#centerWheelGlow)" />

          {/* Render 9 segments */}
          {segments.map((seg, idx) => {
            const count = segments.length;
            const segmentAngle = 360 / count;
            
            // Add a tiny gap (e.g. 3 degrees) between arcs
            const startAngle = idx * segmentAngle + 1.5;
            const endAngle = (idx + 1) * segmentAngle - 1.5;

            const pathD = getArcPath(startAngle, endAngle);
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={seg.name}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
                className="cursor-pointer"
              >
                {/* Background segment shadow stroke */}
                <path
                  d={pathD}
                  fill="transparent"
                  stroke="rgba(255, 255, 255, 0.03)"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />

                {/* Score value arc stroke */}
                <motion.path
                  d={pathD}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeLinecap="round"
                  style={{
                    filter: isHovered ? `drop-shadow(0 0 8px ${seg.color})` : "none",
                  }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: seg.score / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.06 }}
                />
              </g>
            );
          })}

          {/* Inner ring overlay */}
          <circle
            cx={center}
            cy={center}
            r={innerRadius - strokeWidth / 2 - 4}
            fill="#05050b"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Central Score Display Badge */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <AnimatePresence mode="wait">
            {hoveredIdx !== null ? (
              <motion.div
                key={`score-${hoveredIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center"
              >
                <span
                  className="text-3xl font-black text-glow"
                  style={{
                    color: segments[hoveredIdx].color,
                    textShadow: `0 0 15px ${segments[hoveredIdx].glow}`,
                  }}
                >
                  {segments[hoveredIdx].score}%
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                  {segments[hoveredIdx].name}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="overall"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <span className="text-4xl font-extrabold text-white text-glow-blue">
                  {overallScore}%
                </span>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1">
                  Overall Score
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Description Telemetry Box beneath score wheel */}
      <div className="w-full max-w-md min-h-[92px] apple-glass p-4 bg-[#08080f]/45 text-center flex flex-col justify-center gap-1.5 border-dashed border-white/5">
        {hoveredIdx !== null ? (
          <>
            <h4
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: segments[hoveredIdx].color }}
            >
              {segments[hoveredIdx].name} Analysis
            </h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {segments[hoveredIdx].details}
            </p>
          </>
        ) : (
          <>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Ecosystem Scorecard
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Hover surrounding segments to view deep audits for specific growth categories.
            </p>
          </>
        )}
      </div>

    </div>
  );
}
