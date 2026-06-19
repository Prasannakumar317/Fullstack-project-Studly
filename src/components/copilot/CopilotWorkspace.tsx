"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GitCommit, Network, BarChart2, ShieldAlert, Award, 
  HelpCircle, Sparkles, DollarSign, Calendar, Compass
} from "lucide-react";

type WorkspaceMode = "strategy" | "whiteboard" | "mindmap" | "financial";

interface CopilotWorkspaceProps {
  activeMode: WorkspaceMode;
  onModeChange: (mode: WorkspaceMode) => void;
}

export default function CopilotWorkspace({ activeMode, onModeChange }: CopilotWorkspaceProps) {
  // Financial Model Calculator State
  const [safeTarget, setSafeTarget] = useState(500000);
  const [valuationCap, setValuationCap] = useState(5000000);

  const calculatedDilution = ((safeTarget / valuationCap) * 100).toFixed(1);
  const founderEquityPostSAFE = (100 - parseFloat(calculatedDilution)).toFixed(1);

  return (
    <div className="w-full h-[520px] bg-[#080814]/75 border border-white/5 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden select-none text-left">
      
      {/* Workspace Header Mode Selectors */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-3 shrink-0">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <GitCommit size={13} className="text-accent-cyan animate-pulse" />
          Immersive AI Workspace
        </div>

        {/* Tab pills */}
        <div className="bg-[#05050b]/80 p-1 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold">
          {(["strategy", "whiteboard", "mindmap", "financial"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => onModeChange(mode)}
              className={`px-2 py-1 rounded-lg cursor-pointer transition-all ${
                activeMode === mode 
                  ? "bg-white/10 text-white border border-white/5 shadow-sm" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Mode View Area */}
      <div className="flex-1 overflow-y-auto relative min-h-[300px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* Mode 1: Strategy Board */}
          {activeMode === "strategy" && (
            <motion.div
              key="strategy"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex flex-col gap-3.5 font-mono text-[9px] text-slate-400"
            >
              <div className="p-3.5 bg-accent-cyan/[0.01] border border-accent-cyan/10 rounded-2xl flex flex-col gap-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/5 rounded-full blur-2xl pointer-events-none" />
                <span className="text-white font-extrabold text-[10px] uppercase flex items-center gap-1.5 border-b border-white/5 pb-1">
                  <Sparkles size={11} className="text-accent-cyan animate-pulse" /> Compliance Scaling Roadmap
                </span>
                <p className="text-[8.5px] leading-relaxed">
                  The AI Co-Founder identified <span className="text-accent-cyan font-bold">Delaware Ledger Latency</span> as a secondary validation hurdle. Here is the recommended mitigation flow:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl flex gap-2">
                  <ShieldAlert size={14} className="text-accent-purple shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9.5px] font-black text-white uppercase block leading-none">Milestone Target 01</span>
                    <span className="text-[8.5px] text-slate-500 block mt-1">Configure sandbox Ledgers schema for local verification tests.</span>
                  </div>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl flex gap-2">
                  <Award size={14} className="text-accent-emerald shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9.5px] font-black text-white uppercase block leading-none">Milestone Target 02</span>
                    <span className="text-[8.5px] text-slate-500 block mt-1">Submit validation deck templates directly to Sequoia conduit VCs.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Mode 2: Interactive Whiteboard Flowchart */}
          {activeMode === "whiteboard" && (
            <motion.div
              key="whiteboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full h-full flex flex-col justify-center gap-2"
            >
              <div className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest font-mono text-center mb-1">
                Startup Schema Flowchart (Delaware Sandbox Ledger checks)
              </div>
              <div className="relative w-full h-[240px] bg-[#030308]/40 border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  {/* Arc curves connecting whiteboard segments */}
                  {[0, 1].map((i) => {
                    const step = 100 / 3;
                    const startX = `${step * (i + 0.5)}%`;
                    const endX = `${step * (i + 1.5)}%`;
                    const y = "50%";
                    return (
                      <g key={i}>
                        <line x1={startX} y1={y} x2={endX} y2={y} stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1.5" />
                        <motion.line
                          x1={startX} y1={y} x2={endX} y2={y}
                          stroke="var(--accent-cyan)"
                          strokeWidth="1.5"
                          strokeDasharray="4 6"
                          initial={{ strokeDashoffset: 0 }}
                          animate={{ strokeDashoffset: -20 }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Flow boxes */}
                <div className="absolute inset-0 flex items-center justify-between px-6 z-10 font-mono text-center">
                  {[
                    { label: "FOUNDER SHELL", desc: "API schema push", col: "#a855f7" },
                    { label: "COMPLIANCE LOOP", desc: "Delaware checks", col: "#06b6d4" },
                    { label: "BANK LEDGER", desc: "Reconciled ledger", col: "#10b981" }
                  ].map((flow, i) => (
                    <div key={i} className="w-[28%] flex flex-col items-center gap-1.5 p-3 rounded-xl bg-[#08081c]/90 border border-white/5 shadow-md">
                      <span className="text-[8.5px] font-black text-white block uppercase" style={{ color: flow.col }}>
                        {flow.label}
                      </span>
                      <p className="text-[7px] text-slate-500 font-semibold">{flow.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Mode 3: Visual Concept Mind Map */}
          {activeMode === "mindmap" && (
            <motion.div
              key="mindmap"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full h-full flex flex-col justify-center gap-2"
            >
              <div className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest font-mono text-center mb-1">
                Visual Concept Mind Map
              </div>
              <div className="relative w-full h-[240px] bg-[#030308]/40 border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
                
                {/* SVG connection lines mapping from center core to surrounding concepts */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2" />
                  <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2" />
                  <line x1="50%" y1="50%" x2="20%" y2="75%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2" />
                  <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2" />

                  {/* Pulsing signal indicators */}
                  {[
                    { x2: "20%", y2: "25%", col: "var(--accent-purple)" },
                    { x2: "80%", y2: "25%", col: "var(--accent-cyan)" },
                    { x2: "20%", y2: "75%", col: "var(--accent-emerald)" },
                    { x2: "80%", y2: "75%", col: "var(--accent-pink)" }
                  ].map((l, idx) => (
                    <motion.line
                      key={idx}
                      x1="50%" y1="50%" x2={l.x2} y2={l.y2}
                      stroke={l.col}
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: -20 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                      className="opacity-40"
                    />
                  ))}
                </svg>

                {/* Concept Nodes */}
                {/* Center Core */}
                <div className="absolute w-20 h-20 rounded-full bg-gradient-to-tr from-accent-purple via-accent-cyan to-accent-emerald flex items-center justify-center p-0.5 shadow-lg z-20">
                  <div className="w-full h-full rounded-full bg-[#05050f] flex items-center justify-center text-center px-1 font-mono">
                    <span className="text-[9px] font-black text-white leading-tight uppercase">
                      VEKTOR AI
                    </span>
                  </div>
                </div>

                {/* Concept 1: Product */}
                <div className="absolute left-[8%] top-[10%] p-2 rounded-xl bg-white/[0.01] border border-white/5 font-mono text-center z-10 w-24">
                  <span className="text-[8px] font-extrabold text-accent-purple uppercase">PRODUCT</span>
                  <p className="text-[6.5px] text-slate-500 mt-0.5">Continuous API</p>
                </div>

                {/* Concept 2: Compliance */}
                <div className="absolute right-[8%] top-[10%] p-2 rounded-xl bg-white/[0.01] border border-white/5 font-mono text-center z-10 w-24">
                  <span className="text-[8px] font-extrabold text-accent-cyan uppercase">COMPLIANCE</span>
                  <p className="text-[6.5px] text-slate-500 mt-0.5">Delaware Sandbox</p>
                </div>

                {/* Concept 3: SAFE Target */}
                <div className="absolute left-[8%] bottom-[10%] p-2 rounded-xl bg-white/[0.01] border border-white/5 font-mono text-center z-10 w-24">
                  <span className="text-[8px] font-extrabold text-accent-emerald uppercase">FUNDRAISING</span>
                  <p className="text-[6.5px] text-slate-500 mt-0.5">$500k target</p>
                </div>

                {/* Concept 4: Market Sizing */}
                <div className="absolute right-[8%] bottom-[10%] p-2 rounded-xl bg-white/[0.01] border border-white/5 font-mono text-center z-10 w-24">
                  <span className="text-[8px] font-extrabold text-accent-pink uppercase">MARKETING</span>
                  <p className="text-[6.5px] text-slate-500 mt-0.5">Bottom-Up TAM</p>
                </div>

              </div>
            </motion.div>
          )}

          {/* Mode 4: Financial Calculator SAFE dilution projection */}
          {activeMode === "financial" && (
            <motion.div
              key="financial"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex flex-col gap-4 font-mono text-[9px] text-slate-400"
            >
              <div className="p-3.5 bg-accent-purple/[0.01] border border-accent-purple/10 rounded-2xl flex flex-col gap-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 rounded-full blur-2xl pointer-events-none" />
                <span className="text-white font-extrabold text-[10px] uppercase flex items-center gap-1.5 border-b border-white/5 pb-1">
                  <DollarSign size={11} className="text-accent-purple" />
                  SAFE Note Dilution Estimator
                </span>
                <p className="text-[8.5px] leading-relaxed">
                  Slide parameters to project equity dilution after SAFE conversion cap.
                </p>
              </div>

              {/* Sliders */}
              <div className="flex flex-col gap-3 p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-bold">
                    <span>SAFE CAPITAL REQUIREMENT</span>
                    <span className="text-white">${safeTarget.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="1000000"
                    step="50000"
                    value={safeTarget}
                    onChange={(e) => setSafeTarget(parseInt(e.target.value))}
                    className="w-full accent-accent-purple bg-white/5 h-1 rounded"
                  />
                </div>

                <div className="flex flex-col gap-1 mt-1">
                  <div className="flex justify-between font-bold">
                    <span>POST-MONEY VALUATION CAP</span>
                    <span className="text-white">${valuationCap.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="2000000"
                    max="10000000"
                    step="250000"
                    value={valuationCap}
                    onChange={(e) => setValuationCap(parseInt(e.target.value))}
                    className="w-full accent-accent-cyan bg-white/5 h-1 rounded"
                  />
                </div>
              </div>

              {/* Calculations HUD */}
              <div className="grid grid-cols-2 gap-3 font-mono text-[9px]">
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                  <span className="text-slate-500 block text-[6.5px] font-black uppercase">SAFE Post Dilution</span>
                  <span className="text-accent-purple font-extrabold block text-lg mt-0.5">{calculatedDilution}% Dilution</span>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                  <span className="text-slate-500 block text-[6.5px] font-black uppercase">Founder Share Remaining</span>
                  <span className="text-accent-emerald font-extrabold block text-lg mt-0.5">{founderEquityPostSAFE}% Equity</span>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
