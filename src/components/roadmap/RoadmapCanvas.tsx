"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle, Circle, Play, AlertCircle, Compass, Zap, 
  Settings, Award, Lock, Scale, Sparkles 
} from "lucide-react";

export interface Milestone {
  id: string;
  phase: number;
  title: string;
  desc: string;
  duration: string;
  status: "completed" | "current" | "future";
  priority: "High" | "Medium" | "Low";
  deadline: string;
  effort: string;
  dependency: string;
  tasks: { name: string; done: boolean }[];
  color: string;
  glow: string;
  x: number;
  y: number;
}

export const defaultMilestones: Milestone[] = [
  {
    id: "m_1",
    phase: 1,
    title: "Idea Validation",
    desc: "Complete viability indexing and audit checks.",
    duration: "2 weeks",
    status: "completed",
    priority: "High",
    deadline: "2026-06-12",
    effort: "Small",
    dependency: "None",
    color: "#10b981", // Emerald
    glow: "rgba(16, 185, 129, 0.4)",
    x: 80,
    y: 160,
    tasks: [
      { name: "Scrape search trends & patents registry", done: true },
      { name: "Compile target TAM/SAM estimations", done: true },
      { name: "Generate AI validation viability audit report", done: true },
    ],
  },
  {
    id: "m_2",
    phase: 2,
    title: "Market Research",
    desc: "Survey customer personas & identify competitors.",
    duration: "2 weeks",
    status: "completed",
    priority: "High",
    deadline: "2026-06-18",
    effort: "Medium",
    dependency: "Idea Validation complete",
    color: "#3b82f6", // Blue
    glow: "rgba(59, 130, 246, 0.4)",
    x: 280,
    y: 110,
    tasks: [
      { name: "Validate customer pain points", done: true },
      { name: "Analyze competitor feature grid", done: true },
      { name: "Map compliance constraints", done: true },
    ],
  },
  {
    id: "m_3",
    phase: 3,
    title: "Business Model",
    desc: "Structure volumetric transaction API models.",
    duration: "1 week",
    status: "current",
    priority: "High",
    deadline: "2026-06-25",
    effort: "Small",
    dependency: "Market Research audit approval",
    color: "#06b6d4", // Cyan
    glow: "rgba(6, 182, 212, 0.4)",
    x: 480,
    y: 210,
    tasks: [
      { name: "Determine pricing bounds", done: true },
      { name: "Model volumetric pricing cap structure", done: false },
      { name: "Map Stripe transactional webhooks", done: false },
    ],
  },
  {
    id: "m_4",
    phase: 4,
    title: "MVP Development",
    desc: "Build automatic FDIC schema validation parser.",
    duration: "4 weeks",
    status: "future",
    priority: "High",
    deadline: "2026-07-23",
    effort: "Large",
    dependency: "Pricing models finalized",
    color: "#6366f1", // Indigo
    glow: "rgba(99, 102, 241, 0.4)",
    x: 680,
    y: 130,
    tasks: [
      { name: "Implement auto-recovering parser buffers", done: false },
      { name: "Integrate database schema listeners", done: false },
      { name: "Build isolated API testing sandboxes", done: false },
    ],
  },
  {
    id: "m_5",
    phase: 5,
    title: "Product Testing",
    desc: "Perform security audits & partner test runs.",
    duration: "2 weeks",
    status: "future",
    priority: "Medium",
    deadline: "2026-08-06",
    effort: "Medium",
    dependency: "MVP core stable",
    color: "#8b5cf6", // Violet
    glow: "rgba(139, 92, 246, 0.4)",
    x: 880,
    y: 200,
    tasks: [
      { name: "Execute SOC2 mock scans", done: false },
      { name: "Resolve latency leaks", done: false },
      { name: "Simulate design partner load spikes", done: false },
    ],
  },
  {
    id: "m_6",
    phase: 6,
    title: "Legal Setup",
    desc: "Incorporate and draft advisory SAFE terms.",
    duration: "2 weeks",
    status: "future",
    priority: "High",
    deadline: "2026-08-20",
    effort: "Small",
    dependency: "Ecosystem Workspace validation",
    color: "#f97316", // Orange
    glow: "rgba(249, 115, 22, 0.4)",
    x: 1080,
    y: 120,
    tasks: [
      { name: "Incorporate legal entity", done: false },
      { name: "File preliminary patents", done: false },
      { name: "Sign co-design pilots contracts", done: false },
    ],
  },
  {
    id: "m_7",
    phase: 7,
    title: "Brand Identity",
    desc: "Draft copy frameworks & landing pages.",
    duration: "1 week",
    status: "future",
    priority: "Low",
    deadline: "2026-08-27",
    effort: "Small",
    dependency: "None",
    color: "#ec4899", // Pink
    glow: "rgba(236, 72, 153, 0.4)",
    x: 1280,
    y: 220,
    tasks: [
      { name: "Launch GTM branding assets", done: false },
      { name: "Optimize developer docs outline", done: false },
    ],
  },
  {
    id: "m_8",
    phase: 8,
    title: "Go-To-Market",
    desc: "Publish on GitHub marketplaces & accelerator tracks.",
    duration: "3 weeks",
    status: "future",
    priority: "High",
    deadline: "2026-09-17",
    effort: "Medium",
    dependency: "Legal audits signed",
    color: "#eab308", // Yellow
    glow: "rgba(234, 179, 8, 0.4)",
    x: 1480,
    y: 140,
    tasks: [
      { name: "Launch listing in GitHub marketplace", done: false },
      { name: "Submit TechCrunch Battlefield application", done: false },
    ],
  },
  {
    id: "m_9",
    phase: 9,
    title: "Funding Rounds",
    desc: "Pitch seed syndicates & submit grants.",
    duration: "4 weeks",
    status: "future",
    priority: "High",
    deadline: "2026-10-15",
    effort: "Large",
    dependency: "Active pilot integrations and user verification logs",
    color: "#f43f5e", // Rose
    glow: "rgba(244, 63, 94, 0.4)",
    x: 1680,
    y: 230,
    tasks: [
      { name: "Draft grant proposal outline", done: false },
      { name: "Present seed round decks", done: false },
    ],
  },
  {
    id: "m_10",
    phase: 10,
    title: "Scaling",
    desc: "Optimize infrastructure pipelines & auto checks.",
    duration: "Rolling",
    status: "future",
    priority: "Medium",
    deadline: "2026-12-01",
    effort: "Large",
    dependency: "Seed funding closed",
    color: "#a855f7", // Purple
    glow: "rgba(168, 85, 247, 0.4)",
    x: 1880,
    y: 150,
    tasks: [
      { name: "Deploy automated multi-cloud backups", done: false },
      { name: "Scale pipeline checkers to 50 concurrent audits", done: false },
    ],
  },
];

interface RoadmapCanvasProps {
  zoom: number;
  milestonesState: Milestone[];
  onSelectMilestone: (ms: Milestone) => void;
  onHoverMilestone: (ms: Milestone | null) => void;
}

export default function RoadmapCanvas({ 
  zoom, 
  milestonesState, 
  onSelectMilestone, 
  onHoverMilestone 
}: RoadmapCanvasProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);

  // Helper to choose status icon
  const getStatusIcon = (status: Milestone["status"], color: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={15} className="text-accent-emerald shrink-0" />;
      case "current":
        return <Play size={14} className="text-accent-cyan animate-pulse shrink-0" />;
      case "future":
      default:
        return <Circle size={14} className="text-slate-600 shrink-0" />;
    }
  };

  return (
    <div 
      ref={constraintsRef} 
      className="w-full h-[380px] bg-white/[0.01] rounded-3xl border border-white/5 relative overflow-hidden cursor-grab active:cursor-grabbing pointer-events-auto"
    >
      {/* Visual blueprint grid coordinate rules */}
      <div className="absolute top-0 left-0 right-0 h-6 border-b border-white/5 bg-white/[0.01] flex justify-between px-4 items-center text-[7.5px] font-mono text-slate-500 font-bold uppercase tracking-wider select-none z-20">
        <span>GANTT_PERSPECTIVE_MATRIX</span>
        <span>DRAG CANVAS TO PAN // SLIDE ZOOM TO FIT</span>
        <span>GRID_UNIT_55</span>
      </div>

      {/* Vanishing grid pattern inside canvas */}
      <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

      {/* Draggable container inside bounds */}
      <motion.div
        drag
        dragConstraints={{ left: -1000, right: 100, top: -80, bottom: 80 }}
        dragMomentum={true}
        style={{ scale: zoom }}
        className="absolute w-[2200px] h-[340px] top-8 left-10 origin-left select-none z-10"
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Neon animated energy connecting lines */}
          {milestonesState.map((ms, idx) => {
            if (idx === 0) return null;
            const prev = milestonesState[idx - 1];
            const isCompleted = ms.status === "completed" || prev.status === "completed";

            return (
              <g key={`line-${ms.id}`}>
                {/* Underlay glow path */}
                <path
                  d={`M ${prev.x} ${prev.y} C ${(prev.x + ms.x) / 2} ${prev.y}, ${(prev.x + ms.x) / 2} ${ms.y}, ${ms.x} ${ms.y}`}
                  fill="transparent"
                  stroke={isCompleted ? "var(--accent-purple)" : "rgba(255,255,255,0.04)"}
                  strokeWidth="2.5"
                  opacity={isCompleted ? "0.2" : "0.5"}
                />

                {/* Animated dash line overlay */}
                <motion.path
                  d={`M ${prev.x} ${prev.y} C ${(prev.x + ms.x) / 2} ${prev.y}, ${(prev.x + ms.x) / 2} ${ms.y}, ${ms.x} ${ms.y}`}
                  fill="transparent"
                  stroke={isCompleted ? "var(--accent-cyan)" : "rgba(255,255,255,0.06)"}
                  strokeWidth="1.8"
                  strokeDasharray="4 6"
                  animate={{ strokeDashoffset: -20 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {milestonesState.map((ms) => {
          const isCompleted = ms.status === "completed";
          const isCurrent = ms.status === "current";

          return (
            <motion.div
              key={ms.id}
              style={{
                left: ms.x - 70,
                top: ms.y - 45,
                boxShadow: isCurrent ? `0 0 20px ${ms.glow}` : "none",
                borderColor: isCurrent ? ms.color : "rgba(255,255,255,0.05)",
              }}
              whileHover={{ scale: 1.05 }}
              onMouseEnter={() => onHoverMilestone(ms)}
              onMouseLeave={() => onHoverMilestone(null)}
              onClick={() => onSelectMilestone(ms)}
              className={`absolute w-36 p-3 bg-[#05050a]/95 rounded-xl border flex flex-col justify-between cursor-pointer transition-colors duration-300 ${
                isCompleted ? "bg-[#06b6d4]/[0.01] hover:border-accent-cyan/30" : "hover:border-accent-purple/30"
              }`}
            >
              <div>
                <div className="flex justify-between items-start border-b border-white/5 pb-1 mb-1">
                  <span className="text-[7.5px] font-mono font-bold uppercase tracking-wider" style={{ color: ms.color }}>
                    Phase {ms.phase}
                  </span>
                  
                  {getStatusIcon(ms.status, ms.color)}
                </div>

                <h4 className="text-[9.5px] font-black text-white truncate tracking-wide">
                  {ms.title}
                </h4>
                <p className="text-[8.5px] text-slate-400 line-clamp-2 mt-0.5 leading-snug">
                  {ms.desc}
                </p>
              </div>

              <div className="flex justify-between items-center mt-2.5 pt-1.5 border-t border-white/5 text-[7px] font-mono text-slate-500 font-bold uppercase">
                <span>{ms.duration}</span>
                <span className={ms.priority === "High" ? "text-red-400" : ms.priority === "Medium" ? "text-yellow-500" : "text-slate-500"}>
                  {ms.priority}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

    </div>
  );
}
