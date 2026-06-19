"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Globe, Send, Award, Activity, Users, Search, 
  ArrowRight, Info, ShieldAlert, Compass, Navigation, RefreshCw, BookOpen, Database
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import BrainNetworkBackground from "@/components/effects/BrainNetworkBackground";
import CopilotOrb, { CopilotOrbState } from "@/components/effects/CopilotOrb";
import CopilotChat from "@/components/copilot/CopilotChat";
import CopilotWorkspace from "@/components/copilot/CopilotWorkspace";
import FounderMemoryPanel from "@/components/copilot/FounderMemoryPanel";

interface CopilotClientProps {
  user: {
    id: string;
    email: string;
    activeRole: string;
  };
  profile: {
    name: string;
    country: string;
    city: string;
  };
  startup: {
    name: string;
    tagline: string;
    industry: string;
    stage: string;
    countryOfOperation: string;
    teamSize: string;
  };
}

export default function CopilotClient({ user, profile, startup }: CopilotClientProps) {
  const router = useRouter();
  
  // Onboarding sequence state
  const [entryStage, setEntryStage] = useState<"briefing" | "syncing" | "assembled">("briefing");
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Orb State
  const [orbState, setOrbState] = useState<CopilotOrbState>("idle");
  const [orbText, setOrbText] = useState("AI Co-Founder sync active. Command me to compile documents or outline SAFE dilution metrics.");

  // Center Workspace Mode
  const [workspaceMode, setWorkspaceMode] = useState<"strategy" | "whiteboard" | "mindmap" | "financial">("strategy");

  const handleStartSync = () => {
    setEntryStage("syncing");
    triggerToast("Synchronizing neural co-founder brain...");

    const logs = [
      "SYNCHRONIZING CONVERSATION THREAD MEMORY LOGS...",
      "LOADING DELAWARE REVENUE AND COMPLIANCE SCHEMAS...",
      "CALCULATING SAFE CONVERSION CAP RATIOS IN PRE-SEED INDEX...",
      "INTEGRATING ADVISORY NETWORKS FROM SEVENTH HUBS CHANNEL...",
      "NEURAL CO-FOUNDER ASSEMBLED. LAUNCHING WORKSPACE MAINBOARD."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSyncLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setEntryStage("assembled");
            triggerToast("AI Co-Founder Fully Synchronized!");
          }, 500);
        }
      }, (index + 1) * 350);
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOrbChange = (state: CopilotOrbState, text: string) => {
    setOrbState(state);
    setOrbText(text);
  };

  // Switch workspace modes on quick actions clicks
  const handleSelectQuickAction = (key: string) => {
    if (key === "pitch" || key === "legal") {
      setWorkspaceMode("strategy");
      handleOrbChange("generating", `Compiling strategic GTM briefs and legal targets for ${key === "pitch" ? "pitch slides" : "Delaware Sandbox memo"}.`);
    } else if (key === "competitors") {
      setWorkspaceMode("mindmap");
      handleOrbChange("thinking", "Analyzing competitive landscape matrices...");
    } else if (key === "forecasting") {
      setWorkspaceMode("financial");
      handleOrbChange("success", "Loaded interactive SAFE Post-Money dilution cap estimator sheet.");
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Animated synapse neural grid underlay */}
      <BrainNetworkBackground />

      {/* Sweeping scanner laser */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Global Toast indicator */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 right-6 p-3 bg-[#08081a] border border-accent-cyan/35 text-accent-cyan text-[9.5px] font-mono font-bold uppercase rounded-xl z-50 shadow-[0_0_20px_rgba(6,182,212,0.25)] flex items-center gap-2"
          >
            <Sparkles size={11} className="animate-pulse" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {entryStage !== "assembled" ? (
          <motion.div
            key="briefing-portal"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020205]/95 backdrop-blur-md overflow-hidden text-center"
          >
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-purple/5 blur-[100px] top-1/4 left-1/4 animate-pulse" />
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] bottom-1/4 right-1/4 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

            <div className="max-w-md w-full relative z-10 flex flex-col items-center gap-6">
              
              {/* Spinning core node projection */}
              <div className="relative group cursor-pointer" onClick={handleStartSync}>
                <div className="absolute inset-0 bg-accent-cyan/15 rounded-full blur-xl group-hover:bg-accent-cyan/25 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 via-accent-cyan/5 to-accent-emerald/15 animate-spin [animation-duration:15s]" />
                  <Database size={44} className="text-accent-cyan animate-pulse" />
                </div>
              </div>

              {entryStage === "briefing" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center gap-4 text-center"
                >
                  <span className="text-[9.5px] font-bold text-accent-cyan uppercase tracking-widest font-mono px-3 py-1 bg-accent-cyan/15 border border-accent-cyan/20 rounded-full">
                    Co-Founder Brief Room 10
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      Startup Neural <span className="text-gradient-cyan-emerald font-black">Copilot</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Engage the central conversational co-founder core. Access whiteboard loops, mind maps, compliance check summaries, and SAFE forecasting worksheets compiled for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Startup brief HUD */}
                  <div className="grid grid-cols-3 gap-2 w-full mt-2 font-mono text-[8.5px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">CO-FOUNDER</span>
                      <span className="text-white font-extrabold block mt-0.5">Sarah</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">SAFE CAP</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">18.5% Dilution</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">RE Readiness</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">Venture Fit</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartSync}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-purple to-accent-cyan hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Sync Startup Brain
                    <ArrowRight size={12} />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full flex flex-col items-center gap-4"
                >
                  <div className="relative w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent-cyan to-transparent"
                    />
                  </div>

                  {/* Syncing ledger panel */}
                  <div className="w-full bg-[#020205] border border-white/5 rounded-2xl p-4 font-mono text-[9px] font-bold text-left min-h-[150px] flex flex-col gap-2 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-cyan/20" />
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1.5">
                      Loading Neural Core SAFEs
                    </span>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[110px] scrollbar-none pr-1">
                      {syncLogs.map((log, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`flex gap-2 items-center ${idx === syncLogs.length - 1 ? "text-accent-cyan animate-pulse" : "text-slate-500"}`}
                        >
                          <span className="w-1 h-1 rounded-full bg-accent-cyan shrink-0" />
                          <span className="truncate">{log}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest animate-pulse mt-1">
                    Aligning schema transaction caps...
                  </span>
                </motion.div>
              )}

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-mainframe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full relative"
          >
            {/* Navigation sidebars */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Scroll container workspace */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
                
                {/* Header Dials */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: AI Advisor speech bubbles with Dynamic Orb */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <CopilotOrb 
                      mode={orbState}
                      textBrief={orbText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                        AI Co-Founder Mainframe
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                        AI Founder Copilot for <span className="text-gradient-purple-cyan font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Role: <span className="text-white font-bold">Autonomous Co-Founder</span> • Engine: <span className="text-slate-200">Delaware Sandbox compliant</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Glass score ring dials */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-left">
                    
                    {/* Ring 1: Knowledge score */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                      
                      <div className="relative w-11 h-11 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="22" cy="22" r="18" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="transparent" />
                          <circle 
                            cx="22" cy="22" r="18" 
                            stroke="var(--accent-purple)" strokeWidth="3" fill="transparent"
                            strokeDasharray={2 * Math.PI * 18}
                            strokeDashoffset={(2 * Math.PI * 18) * (1 - 0.78)} // 78% Knowledge
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                          78%
                        </span>
                      </div>

                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Knowledge index</span>
                        <span className="text-[10px] font-bold text-white block mt-0.5">Venture Fit</span>
                        <span className="text-[8px] text-slate-400 block mt-0.5">Delaware loop ready</span>
                      </div>
                    </div>

                    {/* Ring 2: SAFE cap benchmarks */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">SAFE Cap Target</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block">18.5% dilution</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Founder equity prioritized</span>
                    </div>

                    {/* Ring 3: AI Co-Founder confidence */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Copilot Status</span>
                        <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block">98% Sync</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Ready for document audits</span>
                    </div>

                  </div>

                </div>

                {/* 3-Column Core Grid Layout (Chat on Left, Workspace in Center, Memory Panel on Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Column: Copilot chat input (5 columns) */}
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <CopilotChat
                      onStateChange={handleOrbChange}
                      onSelectAction={handleSelectQuickAction}
                    />
                  </div>

                  {/* Center Column: Interactive whiteboards & models (4 columns) */}
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <CopilotWorkspace
                      activeMode={workspaceMode}
                      onModeChange={(m) => {
                        setWorkspaceMode(m);
                        handleOrbChange("thinking", `Switching workspace layout view to ${m.toUpperCase()} Mode.`);
                        setTimeout(() => handleOrbChange("idle", `Switched to ${m.toUpperCase()} workspace.`), 1000);
                      }}
                    />
                  </div>

                  {/* Right Column: Memory Database, Pins, and suggestions alerts (3 columns) */}
                  <div className="lg:col-span-3 flex flex-col gap-4">
                    <FounderMemoryPanel />
                  </div>

                </div>

                {/* Footer CTA Explore startup resources */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-purple/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Ready to scale with premium templates?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2.5 max-w-sm text-center leading-relaxed font-semibold">
                    Explore curated pitch deck slides, SAFE note converters, Delaware incorporation checklists, and GTM guides.
                  </p>

                  <button
                    onClick={() => router.push("/resources")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-purple to-accent-cyan hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Explore Startup Resources
                    <ArrowRight size={12} className="animate-pulse" />
                  </button>
                </div>

              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
