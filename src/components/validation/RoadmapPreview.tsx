"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckSquare, Plus, Minus, GitCommit } from "lucide-react";

interface Milestone {
  id: string;
  stage: string;
  title: string;
  duration: string;
  status: "current" | "next" | "future";
  tasks: string[];
  dependency: string;
}

const defaultMilestones: Milestone[] = [
  {
    id: "ms_1",
    stage: "Stage 01",
    title: "Startup Validation & Audits",
    duration: "Week 1 - 2",
    status: "current",
    tasks: [
      "Confirm viability metrics (Ecosystem score: 94%)",
      "Run target customer cluster validation testing",
      "Identify non-dilutive NSF SBIR grant topics",
    ],
    dependency: "None (Validation Core Completed)",
  },
  {
    id: "ms_2",
    stage: "Stage 02",
    title: "Secure FDIC API Sandbox Core",
    duration: "Week 3 - 6",
    status: "next",
    tasks: [
      "Deploy automatic schema verification parser hooks",
      "Develop secure mock testing environment for partners",
      "Draft standard SAFE allocations for advisors",
    ],
    dependency: "Ecosystem Workspace Setup validation",
  },
  {
    id: "ms_3",
    stage: "Stage 03",
    title: "GTM Pilot Deployments",
    duration: "Week 7 - 12",
    status: "future",
    tasks: [
      "Integrate live compliance scans with 3 design partners",
      "Perform SOC2 penetration sandbox tests",
      "Configure volumetric transaction billing metrics",
    ],
    dependency: "FDIC API Sandbox Core audit approval",
  },
  {
    id: "ms_4",
    stage: "Stage 04",
    title: "Seed Syndicate Capital Pitching",
    duration: "Week 13+",
    status: "future",
    tasks: [
      "Complete Grant Proposals and submit NSF application",
      "Pitch Gradient Ventures pre-seed matching syndicate",
      "Scale marketing through developer marketplace listings",
    ],
    dependency: "Active pilot integrations and user verification logs",
  },
];

export default function RoadmapPreview() {
  const [expandedId, setExpandedId] = useState<string | null>("ms_1");

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header Info */}
      <div className="border-b border-white/5 pb-2 mb-1 px-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">AI Roadmaps & Execution Milestones</h3>
      </div>

      {/* Horizontal/Vertical Timeline Wrapper */}
      <div className="flex flex-col gap-4">
        {defaultMilestones.map((ms, idx) => {
          const isExpanded = expandedId === ms.id;
          const isCurrent = ms.status === "current";
          const isNext = ms.status === "next";

          return (
            <motion.div
              key={ms.id}
              layout
              onClick={() => toggleExpand(ms.id)}
              className={`apple-glass p-4 bg-[#08080f]/45 cursor-pointer border hover:border-white/10 transition-colors duration-300 ${
                isCurrent ? "border-accent-cyan/30 bg-[#06b6d4]/[0.02]" : isNext ? "border-accent-purple/20" : "border-white/5"
              }`}
            >
              <div className="flex justify-between items-center">
                
                {/* Stage Info */}
                <div className="flex items-center gap-3">
                  {/* Status dot */}
                  <div className="relative flex items-center justify-center">
                    <GitCommit size={14} className={isCurrent ? "text-accent-cyan" : isNext ? "text-accent-purple" : "text-slate-600"} />
                    {isCurrent && (
                      <span className="absolute w-3.5 h-3.5 rounded-full bg-accent-cyan/25 animate-ping" />
                    )}
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                      {ms.stage} • {ms.duration}
                    </span>
                    <h4 className="text-xs font-bold text-white tracking-wide mt-0.5">
                      {ms.title}
                    </h4>
                  </div>
                </div>

                {/* Status Badges & Toggle */}
                <div className="flex items-center gap-3">
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                    isCurrent ? "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/20" : isNext ? "bg-accent-purple/15 text-accent-purple border-accent-purple/20" : "bg-white/5 text-slate-500 border-white/5"
                  }`}>
                    {ms.status}
                  </span>
                  
                  <button className="text-slate-500 hover:text-white transition-colors cursor-pointer">
                    {isExpanded ? <Minus size={12} /> : <Plus size={12} />}
                  </button>
                </div>

              </div>

              {/* Collapsible details */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-4 pl-7 border-l border-white/5 flex flex-col gap-3 text-left"
                  >
                    {/* Checklist */}
                    <div className="flex flex-col gap-2">
                      <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                        Action Checklist
                      </span>
                      <ul className="flex flex-col gap-1.5 text-[10px] text-slate-300 font-semibold">
                        {ms.tasks.map((task, tidx) => (
                          <li key={tidx} className="flex gap-2 items-center">
                            <CheckSquare size={12} className="text-accent-cyan shrink-0" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dependency */}
                    <div className="flex flex-col gap-0.5 border-t border-white/5 pt-2">
                      <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                        Technical Dependency
                      </span>
                      <p className="text-[10px] text-slate-400 font-semibold italic">
                        {ms.dependency}
                      </p>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
