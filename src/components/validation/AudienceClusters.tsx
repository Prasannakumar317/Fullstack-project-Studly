"use client";

import React from "react";
import { motion } from "framer-motion";

interface AudienceClustersProps {
  audienceType?: string; // "B2B" | "B2C" | "Both" | ""
}

export default function AudienceClusters({ audienceType = "" }: AudienceClustersProps) {
  // Bubbles positions based on selected audience type B2B vs B2C vs Both
  const getCoordinates = (type: string) => {
    switch (type) {
      case "B2B":
        return [
          { x: 75, y: 70, r: 18, color: "var(--accent-blue)", label: "Enterprise" },
          { x: 60, y: 110, r: 14, color: "var(--accent-blue)", label: "SaaS" },
          { x: 100, y: 60, r: 12, color: "var(--accent-blue)", label: "SMB" },
          { x: 95, y: 115, r: 16, color: "var(--accent-cyan)", label: "Gov" },
          // Dim B2C
          { x: 150, y: 140, r: 8, color: "rgba(255,255,255,0.05)", label: "" },
          { x: 160, y: 80, r: 6, color: "rgba(255,255,255,0.05)", label: "" },
        ];
      case "B2C":
        return [
          // Dim B2B
          { x: 50, y: 60, r: 6, color: "rgba(255,255,255,0.05)", label: "" },
          { x: 45, y: 120, r: 8, color: "rgba(255,255,255,0.05)", label: "" },
          // Bright B2C
          { x: 120, y: 80, r: 18, color: "var(--accent-purple)", label: "Retail" },
          { x: 140, y: 120, r: 15, color: "var(--accent-purple)", label: "Mobile" },
          { x: 100, y: 130, r: 13, color: "var(--accent-purple)", label: "Gen Z" },
          { x: 150, y: 70, r: 12, color: "var(--accent-cyan)", label: "Creator" },
        ];
      case "Both":
      default:
        return [
          { x: 65, y: 70, r: 16, color: "var(--accent-blue)", label: "B2B" },
          { x: 50, y: 110, r: 13, color: "var(--accent-blue)", label: "SMB" },
          { x: 135, y: 75, r: 16, color: "var(--accent-purple)", label: "B2C" },
          { x: 150, y: 115, r: 13, color: "var(--accent-purple)", label: "Users" },
          { x: 100, y: 60, r: 12, color: "var(--accent-cyan)", label: "Devs" },
          { x: 100, y: 130, r: 15, color: "var(--accent-cyan)", label: "Ecosystem" },
        ];
    }
  };

  const coordinates = getCoordinates(audienceType);

  return (
    <div className="w-full max-w-[340px] aspect-square mx-auto flex items-center justify-center select-none bg-white/[0.01] rounded-2xl border border-white/5 p-4 relative overflow-hidden">
      
      {/* Visual background grid pattern */}
      <div className="blueprint-grid-pattern absolute inset-0 opacity-20" />

      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-slate-500 z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Radar concentric circular sweeps */}
        <circle cx="100" cy="100" r="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        <circle cx="100" cy="100" r="50" stroke="rgba(255,255,255,0.03)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.8" />

        {/* Dynamic coordinate bubbles */}
        {coordinates.map((coord, idx) => (
          <g key={idx}>
            <motion.circle
              cx={coord.x}
              cy={coord.y}
              r={coord.r}
              fill={coord.color}
              opacity={coord.label ? 0.35 : 0.05}
              animate={{
                cx: coord.x,
                cy: coord.y,
                r: coord.r,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
            <motion.circle
              cx={coord.x}
              cy={coord.y}
              r={coord.r - 2}
              fill="none"
              stroke={coord.color}
              strokeWidth="0.85"
              opacity={coord.label ? 0.75 : 0.05}
              animate={{
                cx: coord.x,
                cy: coord.y,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
            {coord.label && (
              <motion.text
                x={coord.x}
                y={coord.y + 3}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="6"
                fontWeight="extrabold"
                fontFamily="sans-serif"
                animate={{
                  x: coord.x,
                  y: coord.y + 3,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                {coord.label}
              </motion.text>
            )}
          </g>
        ))}
      </svg>

      {/* Target state subtitle */}
      <div className="absolute bottom-2 left-0 right-0 text-center text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider">
        {audienceType ? `${audienceType} SEGMENTS INITIALIZED` : "AWAITING INTERCHOICE..."}
      </div>
    </div>
  );
}
