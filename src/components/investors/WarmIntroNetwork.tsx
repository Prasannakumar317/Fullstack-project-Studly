"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Sparkles, Navigation, Link as LinkIcon, Compass } from "lucide-react";

interface PathNode {
  role: string;
  name: string;
  avatarLetter: string;
  org: string;
}

interface WarmPathway {
  id: string;
  name: string;
  nodes: PathNode[];
  connectionStrengths: number[]; // percentages (e.g., [92, 84, 76])
  overallConfidence: number; // percentage
  strategy: string;
}

const defaultPathways: WarmPathway[] = [
  {
    id: "stanford",
    name: "Stanford Alumni Conduit",
    overallConfidence: 86,
    nodes: [
      { role: "Founder", name: "Sarah Jenkins", avatarLetter: "S", org: "Vektor AI" },
      { role: "Mentor", name: "Prof. Dan Boneh", avatarLetter: "D", org: "Stanford Cryptography" },
      { role: "Advisor", name: "Roelof Botha", avatarLetter: "R", org: "Sequoia Capital" },
      { role: "Target VC", name: "Gradient/Sequoia Board", avatarLetter: "T", org: "Investment Partners" }
    ],
    connectionStrengths: [95, 88, 78],
    strategy: " Dan Boneh is Sarah's advisor and maintains bi-weekly deal flow briefings directly with Roelof Botha."
  },
  {
    id: "stripe",
    name: "Stripe Fintech Pipeline",
    overallConfidence: 74,
    nodes: [
      { role: "Founder", name: "Sarah Jenkins", avatarLetter: "S", org: "Vektor AI" },
      { role: "Mentor", name: "Patrick Collison", avatarLetter: "P", org: "Stripe Executive" },
      { role: "Advisor", name: "Garry Tan", avatarLetter: "G", org: "Y Combinator" },
      { role: "Target VC", name: "VC Syndicate Board", avatarLetter: "T", org: "Allocators Hub" }
    ],
    connectionStrengths: [90, 82, 65],
    strategy: "Leverage Sarah's Stripe engineering credentials. Patrick can drop a warm slack reference to Garry Tan."
  }
];

interface WarmIntroNetworkProps {
  targetInvestorName: string;
}

export default function WarmIntroNetwork({ targetInvestorName }: WarmIntroNetworkProps) {
  const [activePathId, setActivePathId] = useState<"stanford" | "stripe">("stanford");

  const path = defaultPathways.find(p => p.id === activePathId) || defaultPathways[0];
  
  // Dynamically update the target investor node's name
  const nodes = [...path.nodes];
  nodes[3] = {
    ...nodes[3],
    name: targetInvestorName,
    org: targetInvestorName.includes("Combinator") ? "YC Partner Hub" : "General Partner Board"
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto text-left">
      
      {/* Header details */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <LinkIcon size={13} className="text-accent-cyan animate-pulse" />
          Warm Introduction Network
        </div>

        {/* Pathway Toggles */}
        <div className="bg-[#05050b]/80 p-1 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold">
          {defaultPathways.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePathId(p.id as any)}
              className={`px-2 py-1 rounded-lg cursor-pointer transition-all ${
                activePathId === p.id 
                  ? "bg-white/10 text-white" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {p.id === "stanford" ? "STANFORD" : "STRIPE"}
            </button>
          ))}
        </div>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl flex flex-col gap-5">
        
        {/* Connection Confidence HUD Bar */}
        <div className="p-3.5 rounded-xl border border-accent-cyan/20 bg-accent-cyan/[0.02] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex gap-2 items-start text-[9.5px]">
            <Sparkles size={13} className="text-accent-cyan shrink-0 mt-0.5 animate-pulse" />
            <div>
              <span className="text-white font-extrabold block uppercase tracking-wider">
                {path.name} Pathway
              </span>
              <p className="text-slate-400 mt-0.5 leading-normal font-semibold">
                Strategy: <span className="text-slate-300 font-semibold">{path.strategy}</span>
              </p>
            </div>
          </div>

          <div className="text-right shrink-0 font-mono text-[9.5px] font-bold">
            <span className="text-slate-500 block uppercase text-[7px]">Introduction Odds</span>
            <span className="text-accent-emerald block mt-0.5">~{path.overallConfidence}% Success</span>
          </div>
        </div>

        {/* SVG Node Graph Flowchart */}
        <div className="relative w-full h-[180px] bg-[#030308]/40 border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
          
          {/* Connection pathway curves */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {/* Draw 3 connection segments between the 4 nodes */}
            {/* Node positions are hardcoded vertically centered, spaced equally */}
            {[0, 1, 2].map((i) => {
              // We partition the width (e.g. 500px) into 4 coordinates:
              // x = 12.5%, 37.5%, 62.5%, 87.5%
              const segmentWidthFactor = 100 / 4;
              const startX = `${segmentWidthFactor * (i + 0.5)}%`;
              const endX = `${segmentWidthFactor * (i + 1.5)}%`;
              const y = "50%";

              const strength = path.connectionStrengths[i];
              const strokeColor = strength >= 90 ? "var(--accent-emerald)" : strength >= 80 ? "var(--accent-cyan)" : "var(--accent-purple)";

              return (
                <g key={i}>
                  {/* Static connection segment */}
                  <line
                    x1={startX}
                    y1={y}
                    x2={endX}
                    y2={y}
                    stroke="rgba(255, 255, 255, 0.04)"
                    strokeWidth="1.5"
                  />

                  {/* Pulsing Dash path */}
                  <motion.line
                    x1={startX}
                    y1={y}
                    x2={endX}
                    y2={y}
                    stroke={strokeColor}
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="opacity-70"
                  />
                  
                  {/* Strength Label in the middle */}
                  <foreignObject
                    x={`${segmentWidthFactor * (i + 1) - 4}%`}
                    y="60%"
                    width="45"
                    height="20"
                    className="overflow-visible"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-[#0a0a15] border border-white/5 text-[7px] font-mono font-bold text-slate-400 block text-center select-none shadow">
                      {strength}%
                    </span>
                  </foreignObject>
                </g>
              );
            })}
          </svg>

          {/* Node cards overlay */}
          <div className="absolute inset-0 flex items-center justify-between px-6 z-10">
            {nodes.map((node, index) => {
              const strength = index > 0 ? path.connectionStrengths[index - 1] : 100;
              const isTarget = index === 3;

              return (
                <div 
                  key={`${node.role}-${index}`}
                  className="w-[20%] flex flex-col items-center gap-1.5"
                >
                  {/* Avatar Sphere */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-extrabold text-[10px] shadow border relative ${
                    isTarget 
                      ? "bg-gradient-to-tr from-accent-purple to-accent-cyan text-white border-accent-purple/30 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                      : strength >= 90
                      ? "bg-accent-emerald/15 border-accent-emerald/20 text-accent-emerald"
                      : "bg-white/5 border-white/5 text-slate-300"
                  }`}>
                    {node.avatarLetter}
                  </div>

                  <div className="text-center font-mono select-none">
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase tracking-wider block">
                      {node.role}
                    </span>
                    <span className="text-[8.5px] font-extrabold text-white block mt-0.5 truncate max-w-[90px]" title={node.name}>
                      {node.name.split(" ")[0]}
                    </span>
                    <span className="text-[7.5px] text-slate-400 block truncate max-w-[90px]">
                      {node.org}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
