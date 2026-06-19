"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Globe, Send, Award, Activity, Users, Search, 
  ArrowRight, Info, ShieldAlert, Compass, Navigation, RefreshCw
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import InvestorNetworkBackground from "@/components/effects/InvestorNetworkBackground";
import StrategyOrb from "@/components/effects/StrategyOrb";
import GlobalInvestorMap, { investorHubs, InvestorHub } from "@/components/investors/GlobalInvestorMap";
import InvestorRecommendationDeck from "@/components/investors/InvestorRecommendationDeck";
import OutreachCenter from "@/components/investors/OutreachCenter";
import PitchReadinessAnalyzer from "@/components/investors/PitchReadinessAnalyzer";
import LiveActivityFeed from "@/components/investors/LiveActivityFeed";

interface InvestorsClientProps {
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

export default function InvestorsClient({ user, profile, startup }: InvestorsClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"map" | "outreach" | "pitch" | "ledger">("map");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Briefing and syncing entry flows
  const [entryStage, setEntryStage] = useState<"briefing" | "syncing" | "assembled">("briefing");
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  
  // Active Selected Investor (for transferring card selection to Outreach Sequencer)
  const [selectedInvestor, setSelectedInvestor] = useState<any>(null);
  
  // Selected Hub on the Map
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);

  // Interactive advice speech bubble text
  const [advisorText, setAdvisorText] = useState("Standing by to index global venture allocators aligned with your seed parameters...");

  const handleStartSync = () => {
    setEntryStage("syncing");
    triggerToast("Synchronizing neural investor data feeds...");

    const logs = [
      "ESTABLISHING SECURE DECRYPTED PIPELINE TO CRUNCHBASE ENTITY SCHEMAS...",
      "CALCULATING CO-INVESTMENT INDEX FOR SAN FRANCISCO VC HUBS...",
      "FILTERING 186 VENTURE SYNDICATES MATCHING SEED SAFE TICKETS...",
      "RESOLVING WARM ALUMNI CONDUIT PATHWAYS FOR VEKTOR AI...",
      "MATCH PROTOCOLS SATISFIED. INTEGRATING COMMAND CONSOLE BOARD."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSyncLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setEntryStage("assembled");
            triggerToast("Venture Command Center Engaged!");
          }, 500);
        }
      }, (index + 1) * 400);
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Keep AI Advisor text in sync with tabs
  useEffect(() => {
    if (activeTab === "map") {
      setAdvisorText("Zooming into hubs lists VC density metrics. Click cards underneath to launch the Portfolio Galaxy simulation model.");
    } else if (activeTab === "outreach") {
      setAdvisorText("Copy generated drafts to your clipboard or manage statuses inside the CRM leads tracker board.");
    } else if (activeTab === "pitch") {
      setAdvisorText("Mark completed audit checkmarks to increase startup eligibility and unlock further investor matching indexes.");
    } else if (activeTab === "ledger") {
      setAdvisorText("Live feed of transaction ticker milestones. Use controls to freeze or update allocations lists.");
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Cinematic Cyber Constellation backdrop */}
      <InvestorNetworkBackground />

      {/* Cyber radar scan overlay line */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Synchronized Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 right-6 p-3 bg-[#08081a] border border-accent-cyan/30 text-accent-cyan text-[9.5px] font-mono font-bold uppercase rounded-xl z-50 shadow-[0_0_20px_rgba(6,182,212,0.25)] flex items-center gap-2"
          >
            <Sparkles size={11} className="animate-pulse" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {entryStage !== "assembled" ? (
          <motion.div
            key="onboarding-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020205]/95 backdrop-blur-md overflow-hidden text-center"
          >
            {/* Ambient visual aura */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-purple/5 blur-[100px] top-1/4 left-1/3 animate-pulse" />
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] bottom-1/4 right-1/3 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

            <div className="max-w-md w-full relative z-10 flex flex-col items-center gap-6">
              
              {/* Spinning core node projection */}
              <div className="relative group cursor-pointer" onClick={handleStartSync}>
                <div className="absolute inset-0 bg-accent-purple/10 rounded-full blur-xl group-hover:bg-accent-purple/25 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 via-accent-cyan/5 to-accent-emerald/15 animate-spin [animation-duration:15s]" />
                  <Users size={44} className="text-accent-cyan animate-pulse" />
                </div>
              </div>

              {entryStage === "briefing" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center gap-4 text-center"
                >
                  <span className="text-[9.5px] font-bold text-accent-purple uppercase tracking-widest font-mono px-3 py-1 bg-accent-purple/15 border border-accent-purple/20 rounded-full">
                    VC Briefing Room 05
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      Investor Discovery <span className="text-gradient-cyan-emerald font-black">Center</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Unlock full-spectrum VC directories, warm connection graphs, real-time capital flow ticker logs, and AI cold sequencer drafts compiled for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Startup brief HUD */}
                  <div className="grid grid-cols-3 gap-2 w-full mt-2 font-mono text-[8.5px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">OPERATIONS</span>
                      <span className="text-white font-extrabold block mt-0.5">{profile.city}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">STAGE</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">{startup.stage}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">SECTOR</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">{startup.industry}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartSync}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-purple to-accent-cyan hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Scan Capital Network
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
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent-purple to-transparent"
                    />
                  </div>

                  {/* Syncing ledger panel */}
                  <div className="w-full bg-[#020205] border border-white/5 rounded-2xl p-4 font-mono text-[9px] font-bold text-left min-h-[150px] flex flex-col gap-2 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-purple/20" />
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1.5">
                      Syncing Network Channels
                    </span>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[110px] scrollbar-none pr-1">
                      {syncLogs.map((log, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`flex gap-2 items-center ${idx === syncLogs.length - 1 ? "text-accent-purple animate-pulse" : "text-slate-500"}`}
                        >
                          <span className="w-1 h-1 rounded-full bg-accent-purple shrink-0" />
                          <span className="truncate">{log}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest animate-pulse mt-1">
                    Authenticating investor endpoints...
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
            {/* Sidebar navigation */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Main scroll workspace content */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
                
                {/* Main Heading & Strategy Advisor */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left block: Title & AI Strategist */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <StrategyOrb 
                      mode={activeTab === "map" ? "thinking" : "explaining"} 
                      explanationText={advisorText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-purple uppercase tracking-widest font-mono">
                        Global Backers Command Center
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                        Investor Discovery for <span className="text-gradient-purple-cyan font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Directory Scope: <span className="text-slate-200">Global VC Syndicates</span> • Conduit: <span className="text-white font-bold">{profile.city} Alumni</span>
                      </p>
                    </div>
                  </div>

                  {/* Right block: Real-Time telemetry stats */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-left">
                    
                    {/* Dial 1: Total matches count */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                      
                      <div className="relative w-11 h-11 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="22" cy="22" r="18" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="transparent" />
                          <circle 
                            cx="22" cy="22" r="18" 
                            stroke="var(--accent-purple)" strokeWidth="3" fill="transparent"
                            strokeDasharray={2 * Math.PI * 18}
                            strokeDashoffset={(2 * Math.PI * 18) * (1 - 0.96)} // 96% Match
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                          96%
                        </span>
                      </div>

                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Highest Match</span>
                        <span className="text-[10px] font-bold text-white block mt-0.5">Apex Ventures</span>
                        <span className="text-[8px] text-slate-400 block mt-0.5">4 allocators matched</span>
                      </div>
                    </div>

                    {/* Stats 2: SAFE Seed dilution cap */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Average Dilution Cap</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block">15% – 20%</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Equity preserves optimized</span>
                    </div>

                    {/* Stats 3: Live response indices */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Conduit Success Odds</span>
                        <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block">~86% Rate</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Stanford conduit active</span>
                    </div>

                  </div>

                </div>

                {/* Dashboard Tabs Vetting Controls */}
                <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                  
                  {/* Tabs Selector pills */}
                  <div className="flex items-center gap-2">
                    <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                      
                      <button
                        onClick={() => setActiveTab("map")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "map"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Globe size={13} className={activeTab === "map" ? "text-accent-cyan animate-pulse" : ""} />
                        Map Network
                      </button>

                      <button
                        onClick={() => setActiveTab("outreach")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "outreach"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Send size={13} className={activeTab === "outreach" ? "text-accent-purple animate-pulse" : ""} />
                        Outreach Sequencer
                      </button>

                      <button
                        onClick={() => setActiveTab("pitch")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "pitch"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Award size={13} className={activeTab === "pitch" ? "text-accent-purple" : ""} />
                        Pitch Scorer
                      </button>

                      <button
                        onClick={() => setActiveTab("ledger")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "ledger"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Activity size={13} className={activeTab === "ledger" ? "text-accent-cyan" : ""} />
                        Live Activity Feed
                      </button>

                    </div>
                  </div>

                  {/* Context Helper indicators */}
                  <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                    <Info size={11} className="text-accent-cyan" />
                    <span>TARGET CAPITAL INDEX MATCH: {startup.stage} STAGE</span>
                  </div>

                </div>

                {/* Dashboard Tab Panels */}
                <div className="w-full relative min-h-[380px] z-10">
                  <AnimatePresence mode="wait">
                    
                    {/* Tab 1: Map Network + Match Deck */}
                    {activeTab === "map" && (
                      <motion.div
                        key="map-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                      >
                        <div className="lg:col-span-8 flex flex-col gap-6">
                          <GlobalInvestorMap
                            selectedHubId={selectedHubId}
                            onSelectHub={(hub) => setSelectedHubId(hub ? hub.id : null)}
                            startupCity={profile.city}
                          />

                          <InvestorRecommendationDeck
                            onSelectInvestor={(inv) => setSelectedInvestor(inv)}
                            onOpenOutreachCenter={() => setActiveTab("outreach")}
                          />
                        </div>

                        <div className="lg:col-span-4 flex flex-col gap-6">
                          <LiveActivityFeed />
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 2: Outreach Sequencer CRM */}
                    {activeTab === "outreach" && (
                      <motion.div
                        key="outreach-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <OutreachCenter
                          activeInvestor={selectedInvestor}
                          startupName={startup.name}
                          startupIndustry={startup.industry}
                        />
                      </motion.div>
                    )}

                    {/* Tab 3: Pitch Scorer & Checklist */}
                    {activeTab === "pitch" && (
                      <motion.div
                        key="pitch-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <PitchReadinessAnalyzer />
                      </motion.div>
                    )}

                    {/* Tab 4: Live Activity Ledger Ticker */}
                    {activeTab === "ledger" && (
                      <motion.div
                        key="ledger-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <LiveActivityFeed />
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

                {/* Primary CTA Footer redirect to Module 09 (Mentors) */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-purple/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Need pitch coaching or advisory loops?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2 max-w-md text-center leading-relaxed font-semibold">
                    Veterans and mentors can perform sandbox deck pre-reviews before final submission pipelines go live.
                  </p>

                  <button
                    onClick={() => router.push("/mentors")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-purple to-accent-cyan hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Find Expert Mentors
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
