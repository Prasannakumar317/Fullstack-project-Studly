"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, HelpCircle, Activity, Award, AlertTriangle, ShieldCheck } from "lucide-react";

interface ScenarioNode {
  type: "best" | "expected" | "worst";
  title: string;
  probability: string;
  runway: string;
  outcome: string;
  action: string;
  color: string;
  glow: string;
}

const scenarios: ScenarioNode[] = [
  {
    type: "best",
    title: "Best Case Branch",
    probability: "22% Probability",
    runway: "30+ months runway extension",
    outcome: "Conversion of all 3 co-design design partners into scaling transactional contracts within 60 days.",
    action: "Deploy additional auto-scaling node check pipelines immediately.",
    color: "#10b981", // Emerald
    glow: "rgba(16, 185, 129, 0.4)",
  },
  {
    type: "expected",
    title: "Expected Case Branch",
    probability: "60% Probability",
    runway: "18 months standard runway",
    outcome: "NSF grant SBIR Phase I closed ($275k non-dilutive), securing pre-seed burn while completing pilots.",
    action: "Finalize sandbox security logs to satisfy institutional compliance compliance audits.",
    color: "#3b82f6", // Blue
    glow: "rgba(59, 130, 246, 0.4)",
  },
  {
    type: "worst",
    title: "Worst Case Branch",
    probability: "18% Probability",
    runway: "8 months runway pressure",
    outcome: "Sponsor bank setup delays pilot deployments, pushing transaction volumes out by 3 months.",
    action: "Delay full-time legal sourcing; leverage pre-seed standard SLA documents to conserve burn.",
    color: "#ef4444", // Red
    glow: "rgba(239, 68, 68, 0.4)",
  },
];

export default function ScenarioPredictor() {
  const [isRunning, setIsRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [analyzingLog, setAnalyzingLog] = useState("");

  const runSimulation = () => {
    setIsRunning(true);
    setShowResults(false);
    
    const logs = [
      "Running Monte Carlo runway projections...",
      "Evaluating competitor domain acceleration vectors...",
      "Synthesizing Sponsor Bank approval delays...",
      "Simulating VC seed matching timelines...",
      "Compiling scenario future nodes...",
    ];

    logs.forEach((log, idx) => {
      setTimeout(() => {
        setAnalyzingLog(log);
      }, idx * 600);
    });

    setTimeout(() => {
      setIsRunning(false);
      setShowResults(true);
    }, logs.length * 600 + 200);
  };

  return (
    <div className="w-full flex flex-col gap-5 select-none pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2.5 px-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Activity size={13} className="text-accent-purple animate-pulse" /> AI Strategic Future Predictor
        </div>
      </div>

      <div className="apple-glass p-5 bg-[#08080f]/45 flex flex-col items-center justify-center min-h-[160px] border-white/5 text-center gap-4">
        {!isRunning && !showResults && (
          <div className="flex flex-col items-center gap-3 max-w-sm">
            <HelpCircle size={32} className="text-slate-500 opacity-60 animate-bounce" />
            <div>
              <h4 className="text-xs font-bold text-white tracking-wide">Predict Startup Growth Scenarios</h4>
              <p className="text-[10px] leading-relaxed text-slate-500 mt-1 font-medium">
                Simulate potential timeline branches based on runway, regulatory updates, funding matching, and pilot retention metrics.
              </p>
            </div>
            <button
              onClick={runSimulation}
              className="px-4 py-2 bg-accent-purple text-white text-[10px] font-bold rounded-lg border border-accent-purple/30 shadow-[0_0_12px_rgba(168,85,247,0.3)] hover:bg-accent-purple/80 cursor-pointer uppercase tracking-wider transition-all mt-1"
            >
              Predict Startup Future
            </button>
          </div>
        )}

        {/* Loading simulation */}
        {isRunning && (
          <div className="flex flex-col items-center gap-3 font-mono">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <span className="absolute w-full h-full rounded-full border-4 border-accent-purple/10 border-t-accent-purple animate-spin" />
              <Sparkles size={16} className="text-white animate-pulse" />
            </div>
            <div>
              <div className="text-[9.5px] text-accent-purple uppercase tracking-widest font-bold">
                Running Future Engine...
              </div>
              <motion.div
                key={analyzingLog}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[9px] text-slate-500 mt-1 h-3"
              >
                {analyzingLog}
              </motion.div>
            </div>
          </div>
        )}

        {/* Simulation Scenario Tree Results */}
        {showResults && !isRunning && (
          <div className="w-full flex flex-col gap-4">
            
            {/* Grid of branches */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {scenarios.map((node) => {
                const isBest = node.type === "best";
                const isWorst = node.type === "worst";

                return (
                  <motion.div
                    key={node.type}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      borderColor: node.color + "30",
                      boxShadow: `0 0 12px ${node.color}10`,
                    }}
                    className="p-4 rounded-xl border bg-white/[0.005] flex flex-col justify-between text-left gap-3.5 min-h-[220px]"
                  >
                    <div>
                      <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                        <span className="text-[10px] font-bold text-white tracking-wide">
                          {node.title}
                        </span>
                        
                        <span 
                          className="text-[8px] font-mono font-bold uppercase tracking-wider"
                          style={{ color: node.color }}
                        >
                          {node.probability}
                        </span>
                      </div>

                      <div className="mt-2 text-[9px] font-mono text-slate-500 font-bold uppercase">
                        Runway Impact: <span className="text-white font-semibold block mt-0.5">{node.runway}</span>
                      </div>

                      <p className="text-[10px] leading-relaxed text-slate-400 mt-2 font-medium">
                        {node.outcome}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-2 flex gap-1.5 items-start">
                      {isBest ? (
                        <Award size={13} className="text-accent-emerald shrink-0 mt-0.5" />
                      ) : isWorst ? (
                        <AlertTriangle size={13} className="text-red-400 shrink-0 mt-0.5" />
                      ) : (
                        <ShieldCheck size={13} className="text-accent-blue shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="text-[7.5px] text-slate-500 font-mono font-bold uppercase block">
                          Adaptation Step
                        </span>
                        <p className="text-[9px] text-slate-300 leading-normal mt-0.5 font-semibold">
                          {node.action}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button
              onClick={() => setShowResults(false)}
              className="text-[9px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer self-center uppercase tracking-wider"
            >
              Re-simulate projections
            </button>

          </div>
        )}
      </div>

    </div>
  );
}
