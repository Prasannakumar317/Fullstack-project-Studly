"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Star, Zap, Network, BookOpen, Layers } from "lucide-react";

export interface MentorNode {
  id: string;
  name: string;
  role: string;
  org: string;
  expertise: "Business" | "Technology" | "Marketing" | "Finance" | "Legal" | "Operations" | "Product" | "AI";
  color: string;
  x: number;
  y: number;
  matchPercentage: number;
  avatarLetter: string;
  ticketSize?: string;
  location: string;
}

export const defaultMentors: MentorNode[] = [
  { id: "ment_1", name: "Sarah Jenkins", role: "Ex-Stripe Infrastructure Lead", org: "Vektor Labs", expertise: "Technology", color: "#06b6d4", x: 250, y: 100, matchPercentage: 98, avatarLetter: "SJ", location: "San Francisco, CA" },
  { id: "ment_2", name: "Dr. Aris Thorne", role: "Principal AI Research Scientist", org: "Stanford AI Lab", expertise: "AI", color: "#34d399", x: 420, y: 80, matchPercentage: 95, avatarLetter: "AT", location: "Boston, MA" },
  { id: "ment_3", name: "Roelof Botha", role: "Growth Equity Partner", org: "Sequoia Capital", expertise: "Finance", color: "#10b981", x: 680, y: 110, matchPercentage: 92, avatarLetter: "RB", location: "Menlo Park, CA" },
  { id: "ment_4", name: "Meera Nair", role: "Head of Growth & Acquisition", org: "FinFlow Scaler", expertise: "Marketing", color: "#ec4899", x: 800, y: 160, matchPercentage: 89, avatarLetter: "MN", location: "Bangalore, IN" },
  { id: "ment_5", name: "David Chen", role: "GP & Business Strategist", org: "Horizon Ventures", expertise: "Business", color: "#a855f7", x: 180, y: 260, matchPercentage: 87, avatarLetter: "DC", location: "New York, NY" },
  { id: "ment_6", name: "Elena Rostova", role: "Syndicate Operations Architect", org: "Apex Syndicate", expertise: "Operations", color: "#3b82f6", x: 360, y: 280, matchPercentage: 94, avatarLetter: "ER", location: "London, UK" },
  { id: "ment_7", name: "Alistair Vance", role: "Director of Product Management", org: "Aether AI", expertise: "Product", color: "#8b5cf6", x: 580, y: 300, matchPercentage: 91, avatarLetter: "AV", location: "London, UK" },
  { id: "ment_8", name: "Justice Vance", role: "Managing IP Legal Counsel", org: "Stripe compliance", expertise: "Legal", color: "#f59e0b", x: 820, y: 290, matchPercentage: 84, avatarLetter: "JV", location: "Delaware, US" }
];

// Constellation connection lines mapping source node IDs to targets
const CONSTELLATION_LINKS = [
  { source: "ment_1", target: "ment_2" },
  { source: "ment_2", target: "ment_7" },
  { source: "ment_7", target: "ment_3" },
  { source: "ment_3", target: "ment_4" },
  { source: "ment_1", target: "ment_5" },
  { source: "ment_5", target: "ment_6" },
  { source: "ment_6", target: "ment_7" },
  { source: "ment_7", target: "ment_8" },
  { source: "ment_4", target: "ment_8" }
];

interface KnowledgeConstellationProps {
  onSelectMentor: (mentor: MentorNode) => void;
}

export default function KnowledgeConstellation({ onSelectMentor }: KnowledgeConstellationProps) {
  const [hoveredNode, setHoveredNode] = useState<MentorNode | null>(null);
  const [filterExpertise, setFilterExpertise] = useState<string>("All");

  const filteredMentors = filterExpertise === "All"
    ? defaultMentors
    : defaultMentors.filter(m => m.expertise.toUpperCase() === filterExpertise.toUpperCase());

  // Filter links where both endpoints are visible in filtered list
  const activeLinks = CONSTELLATION_LINKS.filter(link => {
    return filteredMentors.some(m => m.id === link.source) && filteredMentors.some(m => m.id === link.target);
  });

  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto text-left">
      
      {/* Filters Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Network size={13} className="text-accent-cyan animate-pulse" />
          Interactive Knowledge Constellation Graph
        </div>

        {/* Filter Pills */}
        <div className="bg-[#05050b]/80 p-1.5 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold self-stretch sm:self-auto justify-start overflow-x-auto">
          {["All", "Technology", "AI", "Finance", "Marketing", "Business", "Product"].map((exp) => (
            <button
              key={exp}
              onClick={() => setFilterExpertise(exp)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all shrink-0 ${
                filterExpertise === exp 
                  ? "bg-white/10 text-white border border-white/5" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {exp.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Graph Viewport */}
      <div className="relative w-full bg-[#05050b]/85 border border-white/5 rounded-3xl p-4 overflow-hidden h-[420px] flex items-center justify-center">
        {/* Coordinates grid patterns */}
        <div className="blueprint-grid-pattern absolute inset-0 opacity-[0.06]" />

        {/* Interactive Constellation SVG SVG */}
        <svg viewBox="0 0 1000 400" className="w-full h-full relative z-10 opacity-80">
          
          {/* Dynamic Link Pathways */}
          {activeLinks.map((link, idx) => {
            const sourceNode = defaultMentors.find(m => m.id === link.source)!;
            const targetNode = defaultMentors.find(m => m.id === link.target)!;
            const isHighlighted = hoveredNode?.id === sourceNode.id || hoveredNode?.id === targetNode.id;

            return (
              <g key={`link-${idx}`}>
                <line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke="rgba(255, 255, 255, 0.02)"
                  strokeWidth="1.5"
                />
                <motion.line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke={isHighlighted ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.08)"}
                  strokeWidth={isHighlighted ? "1.5" : "0.85"}
                  strokeDasharray="4 6"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -20 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </g>
            );
          })}

          {/* Node Stars */}
          {filteredMentors.map((m) => {
            const isHovered = hoveredNode?.id === m.id;
            const nodeRadius = 8 + (m.matchPercentage - 80) * 0.45;

            return (
              <g
                key={m.id}
                onMouseEnter={() => setHoveredNode(m)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onSelectMentor(m)}
                className="cursor-pointer"
              >
                {/* Outer Glow Halo Ring */}
                <circle
                  cx={m.x}
                  cy={m.y}
                  r={nodeRadius + 6}
                  fill="none"
                  stroke={m.color}
                  strokeWidth="1"
                  className="opacity-10 transition-all duration-300"
                />
                
                {/* Pulsing selection circle */}
                {isHovered && (
                  <motion.circle
                    cx={m.x}
                    cy={m.y}
                    r={nodeRadius + 14}
                    fill="none"
                    stroke={m.color}
                    strokeWidth="0.8"
                    animate={{ scale: [0.85, 1.25, 0.85], opacity: [0, 0.45, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                )}

                {/* Core Star Node Circle */}
                <circle
                  cx={m.x}
                  cy={m.y}
                  r={nodeRadius}
                  fill={m.color}
                  className="transition-colors duration-300"
                  style={{ filter: `drop-shadow(0 0 8px ${m.color})` }}
                />

                {/* Node Label Text */}
                <text
                  x={m.x}
                  y={m.y - nodeRadius - 6}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="7.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                  className="select-none pointer-events-none fill-slate-400 font-mono tracking-tight"
                >
                  {m.name.split(" ")[0]}
                </text>
              </g>
            );
          })}

        </svg>

        {/* Floating details HUD overlay card */}
        <AnimatePresence>
          {hoveredNode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute bottom-4 left-4 right-4 p-4 apple-glass bg-[#05050f]/95 border-white/10 rounded-2xl z-25 font-mono text-[9px] flex justify-between items-center"
            >
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-[11px] text-white" style={{ background: `linear-gradient(135deg, ${hoveredNode.color}, #050515)` }}>
                  {hoveredNode.avatarLetter}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-extrabold text-[10px]">{hoveredNode.name}</span>
                    <span className="px-1.5 py-0.2 rounded text-[7px] text-white font-bold uppercase" style={{ backgroundColor: `${hoveredNode.color}25`, border: `1px solid ${hoveredNode.color}40`, color: hoveredNode.color }}>
                      {hoveredNode.expertise}
                    </span>
                  </div>
                  <p className="text-slate-500 font-bold uppercase text-[7.5px] mt-0.5">
                    {hoveredNode.role} • {hoveredNode.org}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <span className="text-slate-500 block text-[7px] uppercase font-bold">HQ Location</span>
                  <span className="text-white font-bold block mt-0.5">{hoveredNode.location}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[7px] uppercase font-bold">AI Match</span>
                  <span className="text-accent-emerald font-black block mt-0.5 flex items-center gap-0.5 justify-end">
                    <Sparkles size={8} className="animate-pulse" /> {hoveredNode.matchPercentage}%
                  </span>
                </div>
                <button
                  onClick={() => onSelectMentor(hoveredNode)}
                  className="px-3 py-1.5 bg-white text-black font-mono text-[8px] font-black uppercase rounded-lg hover:bg-slate-200 transition-all ml-2 flex items-center gap-0.5"
                >
                  Zoom Profile <Zap size={8} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
