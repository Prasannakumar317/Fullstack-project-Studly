"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Opportunity } from "./FundingMatchDeck";
import { ArrowLeft, ArrowRight, DollarSign, CheckCircle, FileText, ClipboardList } from "lucide-react";

type PipelineStage = "Discovery" | "Saved" | "Preparing" | "Submitted" | "Review" | "Interview" | "Approved" | "Funded";

const pipelineStages: PipelineStage[] = [
  "Discovery",
  "Saved",
  "Preparing",
  "Submitted",
  "Review",
  "Interview",
  "Approved",
  "Funded"
];

interface FundingPipelineProps {
  initialOpportunities: Opportunity[];
}

export default function FundingPipeline({ initialOpportunities }: FundingPipelineProps) {
  // Store the pipeline stage state of each opportunity
  const [pipelineState, setPipelineState] = useState<Record<string, PipelineStage>>(() => {
    const state: Record<string, PipelineStage> = {};
    // Map initial states for previews
    initialOpportunities.forEach((opp, idx) => {
      if (idx === 0) state[opp.id] = "Saved";
      else if (idx === 1) state[opp.id] = "Preparing";
      else if (idx === 3) state[opp.id] = "Submitted";
      else state[opp.id] = "Discovery";
    });
    return state;
  });

  const getStageOpportunities = (stage: PipelineStage) => {
    return initialOpportunities.filter((opp) => {
      const currentStage = pipelineState[opp.id] || "Discovery";
      return currentStage === stage;
    });
  };

  const moveOpportunity = (oppId: string, direction: "prev" | "next") => {
    setPipelineState((prev) => {
      const currentStage = prev[oppId] || "Discovery";
      const idx = pipelineStages.indexOf(currentStage);
      let nextIdx = idx;
      if (direction === "next" && idx < pipelineStages.length - 1) {
        nextIdx = idx + 1;
      } else if (direction === "prev" && idx > 0) {
        nextIdx = idx - 1;
      }
      return { ...prev, [oppId]: pipelineStages[nextIdx] };
    });
  };

  const getStageColor = (stage: PipelineStage) => {
    switch (stage) {
      case "Discovery": return "text-slate-500 border-slate-500/20 bg-slate-500/5";
      case "Saved": return "text-accent-blue border-accent-blue/20 bg-accent-blue/5";
      case "Preparing": return "text-accent-purple border-accent-purple/20 bg-accent-purple/5";
      case "Submitted": return "text-yellow-500 border-yellow-500/20 bg-yellow-500/5";
      case "Review": return "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5";
      case "Interview": return "text-pink-500 border-pink-500/20 bg-pink-500/5";
      case "Approved": return "text-accent-emerald border-accent-emerald/20 bg-accent-emerald/5";
      case "Funded": return "text-accent-emerald border-accent-emerald bg-accent-emerald/10";
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none pointer-events-auto">
      
      {/* Header telemetry info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <ClipboardList size={13} className="text-accent-cyan" />
          Tactical Fundraising Pipeline
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          Pipeline Board Status: Synchronized
        </span>
      </div>

      {/* Horizontal Pipeline Grid */}
      <div className="w-full overflow-x-auto pb-4 scrollbar-none">
        <div className="flex gap-4 min-w-[1400px]">
          {pipelineStages.map((stage) => {
            const stageOpps = getStageOpportunities(stage);

            return (
              <div 
                key={stage}
                className="w-48 bg-[#05050b]/80 border border-white/5 rounded-2xl p-3 flex flex-col gap-3.5 min-h-[300px]"
              >
                {/* Column Title Header */}
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className={`text-[8.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getStageColor(stage)}`}>
                    {stage}
                  </span>
                  <span className="text-[9.5px] font-mono text-slate-500 font-bold">
                    {stageOpps.length}
                  </span>
                </div>

                {/* Column Cards List */}
                <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[340px] pr-1">
                  <AnimatePresence initial={false}>
                    {stageOpps.length === 0 ? (
                      <div className="py-8 text-center text-[8.5px] font-mono text-slate-600 font-bold uppercase tracking-widest">
                        Empty Stage
                      </div>
                    ) : (
                      stageOpps.map((opp) => (
                        <motion.div
                          key={opp.id}
                          layoutId={`pipeline-card-${opp.id}`}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col gap-2.5 hover:border-white/15 transition-all text-left relative overflow-hidden"
                        >
                          <div>
                            <span className="text-[7px] font-mono font-bold text-slate-500 uppercase block truncate">
                              {opp.provider}
                            </span>
                            <h5 className="text-[9px] font-extrabold text-white truncate mt-0.5">
                              {opp.name}
                            </h5>
                          </div>

                          <div className="flex justify-between items-center text-[9px] font-mono font-bold mt-1">
                            <span className="text-white">{opp.amount}</span>
                            <span className="text-accent-emerald">{opp.matchRate}% Fit</span>
                          </div>

                          {/* Stage Transition Control arrows */}
                          <div className="border-t border-white/5 pt-2 flex justify-between items-center">
                            <button
                              onClick={() => moveOpportunity(opp.id, "prev")}
                              disabled={stage === "Discovery"}
                              className="p-1 rounded hover:bg-white/5 text-slate-500 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-default"
                            >
                              <ArrowLeft size={10} />
                            </button>
                            <span className="text-[7px] font-mono font-bold text-slate-500 uppercase">Shift Stage</span>
                            <button
                              onClick={() => moveOpportunity(opp.id, "next")}
                              disabled={stage === "Funded"}
                              className="p-1 rounded hover:bg-white/5 text-slate-500 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-default"
                            >
                              <ArrowRight size={10} />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
