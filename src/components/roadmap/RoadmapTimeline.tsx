"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Milestone } from "./RoadmapCanvas";
import { CheckCircle, Circle, ArrowRight } from "lucide-react";

interface RoadmapTimelineProps {
  milestones: Milestone[];
  onSelectMilestone: (ms: Milestone) => void;
}

export default function RoadmapTimeline({ milestones, onSelectMilestone }: RoadmapTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Group milestones by deadlines
  const sortedMilestones = [...milestones].sort((a, b) => {
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header telemetry info */}
      <div className="flex justify-between items-center px-1">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Milestones Timeline</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Chronological execution flow. Scroll horizontally to audit schedules.</p>
        </div>
      </div>

      {/* Horizontal timeline track */}
      <div 
        ref={scrollRef}
        className="w-full overflow-x-auto overflow-y-hidden py-6 bg-white/[0.01] rounded-3xl border border-white/5 px-6 flex items-center gap-0 scrollbar-none relative pointer-events-auto"
      >
        {/* Underlay chronological track line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 z-0" />

        {/* Dynamic timeline nodes */}
        {sortedMilestones.map((ms, idx) => {
          const isCompleted = ms.status === "completed";
          const isCurrent = ms.status === "current";

          return (
            <div key={ms.id} className="flex items-center shrink-0 z-10 relative">
              
              {/* Connector Link */}
              {idx > 0 && (
                <div 
                  className={`w-16 h-0.5 ${
                    isCompleted ? "bg-accent-cyan" : isCurrent ? "bg-accent-purple" : "bg-white/5"
                  }`}
                />
              )}

              {/* Card node */}
              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                onClick={() => onSelectMilestone(ms)}
                style={{
                  borderColor: isCurrent ? "rgba(6,182,212,0.4)" : "rgba(255,255,255,0.05)",
                  boxShadow: isCurrent ? "0 0 15px rgba(6,182,212,0.15)" : "none",
                }}
                className={`p-4 rounded-2xl border bg-[#05050a]/95 w-48 text-left cursor-pointer transition-colors duration-300 ${
                  isCompleted ? "opacity-75 hover:opacity-100" : isCurrent ? "opacity-100" : "opacity-45 hover:opacity-100"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span 
                    className="text-[7.5px] font-mono font-bold uppercase tracking-wider"
                    style={{ color: ms.color }}
                  >
                    {ms.deadline}
                  </span>
                  
                  {isCompleted ? (
                    <CheckCircle size={12} className="text-accent-emerald shrink-0" />
                  ) : isCurrent ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping shrink-0" />
                  ) : (
                    <Circle size={10} className="text-slate-600 shrink-0" />
                  )}
                </div>

                <h4 className="text-[10px] font-black text-white truncate tracking-wide">
                  {ms.title}
                </h4>
                <p className="text-[9px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {ms.desc}
                </p>

                <div className="flex justify-between items-center mt-3 pt-2 border-t border-white/5 text-[7px] font-mono text-slate-500 font-bold uppercase">
                  <span>Effort: {ms.effort}</span>
                  <span className={ms.priority === "High" ? "text-red-400" : ms.priority === "Medium" ? "text-yellow-500" : "text-slate-500"}>
                    {ms.priority}
                  </span>
                </div>
              </motion.div>

            </div>
          );
        })}

        {/* Ending Arrow */}
        <div className="flex items-center pl-8 shrink-0 z-10">
          <ArrowRight className="w-5 h-5 text-slate-700 animate-pulse" />
        </div>

      </div>

    </div>
  );
}
