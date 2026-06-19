"use client";

import React from "react";
import { motion } from "framer-motion";

interface SolutionMapProps {
  solutionText?: string;
  uniquenessText?: string;
  techStack?: string;
}

export default function SolutionMap({
  solutionText = "",
  uniquenessText = "",
  techStack = "",
}: SolutionMapProps) {
  // Compute progress based on text entries to light up nodes
  const solutionProgress = Math.min(100, (solutionText.length / 40) * 100);
  const uniquenessProgress = Math.min(100, (uniquenessText.length / 30) * 100);
  const techProgress = Math.min(100, (techStack.length / 20) * 100);

  const getStrokeDashOffset = (percent: number, length: number) => {
    return length - (percent / 100) * length;
  };

  return (
    <div className="w-full max-w-[340px] aspect-square mx-auto flex items-center justify-center select-none bg-white/[0.01] rounded-2xl border border-white/5 p-4 relative overflow-hidden">
      
      {/* Visual background blueprint grid inside widget */}
      <div className="blueprint-grid-pattern absolute inset-0 opacity-20" />

      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-slate-500 z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Core central node to Tech node Connection */}
        <motion.path
          d="M100 100 L45 55"
          stroke={techProgress > 15 ? "var(--accent-blue)" : "rgba(255,255,255,0.06)"}
          strokeWidth="1.5"
          strokeDasharray="100"
          animate={{ strokeDashoffset: getStrokeDashOffset(techProgress, 100) }}
          transition={{ duration: 0.5 }}
        />
        {/* Core central to Uniqueness Connection */}
        <motion.path
          d="M100 100 L155 55"
          stroke={uniquenessProgress > 15 ? "var(--accent-purple)" : "rgba(255,255,255,0.06)"}
          strokeWidth="1.5"
          strokeDasharray="100"
          animate={{ strokeDashoffset: getStrokeDashOffset(uniquenessProgress, 100) }}
          transition={{ duration: 0.5 }}
        />
        {/* Core central to Scale Connection */}
        <motion.path
          d="M100 100 L100 160"
          stroke={solutionProgress > 15 ? "var(--accent-cyan)" : "rgba(255,255,255,0.06)"}
          strokeWidth="1.5"
          strokeDasharray="100"
          animate={{ strokeDashoffset: getStrokeDashOffset(solutionProgress, 100) }}
          transition={{ duration: 0.5 }}
        />

        {/* Nodes */}

        {/* 1. Tech Node (Top Left) */}
        <g className="cursor-pointer">
          <circle
            cx="45"
            cy="55"
            r="16"
            fill="#06060c"
            stroke={techProgress > 25 ? "var(--accent-blue)" : "rgba(255,255,255,0.1)"}
            strokeWidth="1.5"
          />
          {techProgress > 45 && (
            <motion.circle
              cx="45"
              cy="55"
              r="22"
              stroke="var(--accent-blue)"
              strokeWidth="0.8"
              opacity="0.3"
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
          <text x="45" y="58" textAnchor="middle" fill={techProgress > 25 ? "#fff" : "#475569"} fontSize="8" fontWeight="bold" fontFamily="sans-serif">
            TECH
          </text>
        </g>

        {/* 2. Uniqueness Node (Top Right) */}
        <g className="cursor-pointer">
          <circle
            cx="155"
            cy="55"
            r="16"
            fill="#06060c"
            stroke={uniquenessProgress > 25 ? "var(--accent-purple)" : "rgba(255,255,255,0.1)"}
            strokeWidth="1.5"
          />
          {uniquenessProgress > 45 && (
            <motion.circle
              cx="155"
              cy="55"
              r="22"
              stroke="var(--accent-purple)"
              strokeWidth="0.8"
              opacity="0.3"
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          )}
          <text x="155" y="58" textAnchor="middle" fill={uniquenessProgress > 25 ? "#fff" : "#475569"} fontSize="8" fontWeight="bold" fontFamily="sans-serif">
            USP
          </text>
        </g>

        {/* 3. Advantage Node (Bottom) */}
        <g className="cursor-pointer">
          <circle
            cx="100"
            cy="160"
            r="16"
            fill="#06060c"
            stroke={solutionProgress > 25 ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)"}
            strokeWidth="1.5"
          />
          {solutionProgress > 45 && (
            <motion.circle
              cx="100"
              cy="160"
              r="22"
              stroke="var(--accent-cyan)"
              strokeWidth="0.8"
              opacity="0.3"
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
          )}
          <text x="100" y="163" textAnchor="middle" fill={solutionProgress > 25 ? "#fff" : "#475569"} fontSize="8" fontWeight="bold" fontFamily="sans-serif">
            VALUE
          </text>
        </g>

        {/* 4. Center Core Master Node (Core Idea) */}
        <g className="cursor-pointer">
          <circle
            cx="100"
            cy="100"
            r="22"
            fill="#020205"
            stroke="url(#coreNodeGradient)"
            strokeWidth="2.5"
          />
          <motion.circle
            cx="100"
            cy="100"
            r="28"
            stroke="var(--accent-purple)"
            strokeWidth="0.8"
            opacity="0.25"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <text x="100" y="103" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif" letterSpacing="0.5">
            SOLN
          </text>
        </g>

        <defs>
          <linearGradient id="coreNodeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent-blue)" />
            <stop offset="100%" stopColor="var(--accent-purple)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Connection state labels */}
      <div className="absolute bottom-2 left-0 right-0 text-center text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider">
        {solutionText.length > 5 ? "SCHEMA CONNECTED" : "AWAITING SCHEMAS..."}
      </div>
    </div>
  );
}
