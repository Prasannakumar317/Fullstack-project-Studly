"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Globe, Send, Award, Activity, Users, Search, 
  ArrowRight, Info, ShieldAlert, Compass, Navigation, RefreshCw, BookOpen, Network, Video
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import MentorNetworkBackground from "@/components/effects/MentorNetworkBackground";
import StrategyOrb from "@/components/effects/StrategyOrb";
import KnowledgeConstellation, { defaultMentors, MentorNode } from "@/components/mentors/KnowledgeConstellation";
import MentorRecommendationDeck from "@/components/mentors/MentorRecommendationDeck";
import SessionCenter from "@/components/mentors/SessionCenter";
import LearningHub from "@/components/mentors/LearningHub";
import MentorChat from "@/components/mentors/MentorChat";
import CommunityFeed from "@/components/mentors/CommunityFeed";

interface MentorsClientProps {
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

export default function MentorsClient({ user, profile, startup }: MentorsClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"constellation" | "booking" | "learning" | "chat">("constellation");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Onboarding syncing states
  const [entryStage, setEntryStage] = useState<"briefing" | "syncing" | "assembled">("briefing");
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  
  // Active Selected Mentor for transferring between components
  const [selectedMentor, setSelectedMentor] = useState<MentorNode | null>(null);

  // Selected Mentor ID target for deep link overlay trigger
  const [targetMentorId, setTargetMentorId] = useState<string | null>(null);

  // Speech bubble advisor text
  const [advisorText, setAdvisorText] = useState("Standing by to compile world-class advisor nodes aligned with your startup growth gaps...");

  const handleStartSync = () => {
    setEntryStage("syncing");
    triggerToast("Synchronizing advisory matching channels...");

    const logs = [
      "INITIALIZING COGNITIVE ADVISOR SEARCH FOR VEKTOR AI...",
      "ISOLATING COMPLIANCE KNOWLEDGE GAPS ACROSS DELAWARE SANDBOXES...",
      "CALCULATING PROFILE ALIGNMENT FOR 8 CORE DOMAIN DIRECTORS...",
      "CONSTRUCTING ALUMNI RELATION GRAPH CHANNELS...",
      "MATCH METRICS VERIFIED. DISPATCHING KNOWLEDGE CONSTELLATION MAP."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSyncLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setEntryStage("assembled");
            triggerToast("Advisory Command Center Engaged!");
            // Initialize with first mentor as selected
            setSelectedMentor(defaultMentors[0]);
          }, 500);
        }
      }, (index + 1) * 350);
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sync AI advisor dialog on tabs changes
  useEffect(() => {
    if (activeTab === "constellation") {
      setAdvisorText("Click star nodes in the visual constellation to inspect relation channels and matching rationale indices.");
    } else if (activeTab === "booking") {
      setAdvisorText("Select available slots, coordinate timezone conversions, and build agendas with AI recommendation overlays.");
    } else if (activeTab === "learning") {
      setAdvisorText("Curated templates, frameworks, and playbooks based on your validated startup milestones checklist.");
    } else if (activeTab === "chat") {
      setAdvisorText("Initiate messages with advisors and leverage AI reply suggestions or review thread memory logs.");
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Animated canvas constellation background */}
      <MentorNetworkBackground />

      {/* Radar scanning laser underlay */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Global Toast indicator */}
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
                <div className="absolute inset-0 bg-accent-purple/10 rounded-full blur-xl group-hover:bg-accent-purple/25 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 via-accent-cyan/5 to-accent-emerald/15 animate-spin [animation-duration:15s]" />
                  <Network size={44} className="text-accent-cyan animate-pulse" />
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
                    Advisory Hub Node 09
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      Founder Advisory <span className="text-gradient-cyan-emerald font-black">Network</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Enter a curated knowledge ecosystem targeting Delaware API schemas, SAFE dilution models, and traction positioning. Briefing matched advisors for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Startup brief HUD */}
                  <div className="grid grid-cols-3 gap-2 w-full mt-2 font-mono text-[8.5px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">Location HQ</span>
                      <span className="text-white font-extrabold block mt-0.5">{profile.city}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">SAFE target</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">$500k Cap</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">Knowledge Gap</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">Compliance</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartSync}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-purple to-accent-cyan hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Scan Constellation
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
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-cyan/25" />
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1.5">
                      Compiling Knowledge Vectors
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
                    Matching mentor competencies...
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
            {/* Sidebar & Top Navigation links */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Scroll container */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
                
                {/* Header Dials */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: AI Advisor speech bubbles */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <StrategyOrb 
                      mode={activeTab === "constellation" ? "thinking" : "explaining"} 
                      explanationText={advisorText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                        Founder Advisory Network
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                        Mentor Discovery for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Domain Directory: <span className="text-slate-200">Global Operators</span> • Conduit: <span className="text-white font-bold">{profile.city} Networks</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Glass score ring dials */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-left">
                    
                    {/* Ring 1: Knowledge Score */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-purple" />
                      
                      <div className="relative w-11 h-11 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="22" cy="22" r="18" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="transparent" />
                          <circle 
                            cx="22" cy="22" r="18" 
                            stroke="var(--accent-cyan)" strokeWidth="3" fill="transparent"
                            strokeDasharray={2 * Math.PI * 18}
                            strokeDashoffset={(2 * Math.PI * 18) * (1 - 0.78)} // 78% Knowledge Score
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                          78%
                        </span>
                      </div>

                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Knowledge Score</span>
                        <span className="text-[10px] font-bold text-white block mt-0.5">Venture Fit</span>
                        <span className="text-[8px] text-slate-400 block mt-0.5">8 advisors matched</span>
                      </div>
                    </div>

                    {/* Ring 2: Pending sessions briefings */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Mentorship Readiness</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block">Ready</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Checklists completed</span>
                    </div>

                    {/* Ring 3: Active pending sync sessions */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Pending Sessions</span>
                        <span className="text-[12px] font-extrabold text-accent-cyan mt-1 block">1 Active Sync</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Agenda brief drafted</span>
                    </div>

                  </div>

                </div>

                {/* Dashboard Tabs Selector pills */}
                <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                      
                      <button
                        onClick={() => setActiveTab("constellation")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "constellation"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Network size={13} className={activeTab === "constellation" ? "text-accent-cyan animate-pulse" : ""} />
                        Constellation Map
                      </button>

                      <button
                        onClick={() => setActiveTab("booking")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "booking"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Video size={13} className={activeTab === "booking" ? "text-accent-purple animate-pulse" : ""} />
                        Advisory Booking
                      </button>

                      <button
                        onClick={() => setActiveTab("learning")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "learning"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <BookOpen size={13} className={activeTab === "learning" ? "text-accent-cyan" : ""} />
                        Learning Hub
                      </button>

                      <button
                        onClick={() => setActiveTab("chat")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "chat"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <Send size={13} className={activeTab === "chat" ? "text-accent-purple animate-pulse" : ""} />
                        Advisor Chat
                      </button>

                    </div>
                  </div>

                  {/* Vetting labels */}
                  <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                    <Info size={11} className="text-accent-purple" />
                    <span>AI BRIEF TARGETS INDEX: FINTECH scaling thesis</span>
                  </div>

                </div>

                {/* Dashboard Tab Panels */}
                <div className="w-full relative min-h-[380px] z-10">
                  <AnimatePresence mode="wait">
                    
                    {/* Tab 1: Constellation Network Map */}
                    {activeTab === "constellation" && (
                      <motion.div
                        key="constellation-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                      >
                        <div className="lg:col-span-8 flex flex-col gap-6">
                          <KnowledgeConstellation
                            onSelectMentor={(m) => {
                              setSelectedMentor(m);
                              setTargetMentorId(m.id);
                            }}
                          />

                          <MentorRecommendationDeck
                            selectedMentorId={targetMentorId}
                            onSelectMentor={(m) => setSelectedMentor(m)}
                            onOpenScheduler={() => setActiveTab("booking")}
                            onCloseModal={() => setTargetMentorId(null)}
                          />
                        </div>

                        <div className="lg:col-span-4 flex flex-col gap-6">
                          <CommunityFeed />
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 2: Scheduler Booking */}
                    {activeTab === "booking" && (
                      <motion.div
                        key="booking-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <SessionCenter
                          activeMentor={selectedMentor}
                          onSessionBooked={(details) => {
                            triggerToast(`Sync Briefing with ${details.mentorName} scheduled!`);
                          }}
                        />
                      </motion.div>
                    )}

                    {/* Tab 3: Learning Hub suggests */}
                    {activeTab === "learning" && (
                      <motion.div
                        key="learning-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <LearningHub />
                      </motion.div>
                    )}

                    {/* Tab 4: Messages Chat */}
                    {activeTab === "chat" && (
                      <motion.div
                        key="chat-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <MentorChat activeMentor={selectedMentor} />
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

                {/* Bottom CTA to Module 10 (AI Founder Copilot) */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Ready to launch your living AI advisor agent?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2.5 max-w-sm text-center leading-relaxed font-semibold">
                    Engage the fully autonomous chat assistant to monitor regulatory bank schemas continuously.
                  </p>

                  <button
                    onClick={() => router.push("/copilot")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Launch AI Founder Copilot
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
