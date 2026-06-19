"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, BookOpen, Users, ArrowRight, Info, 
  BookOpenCheck, GraduationCap, Orbit
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import GalaxyBackground from "@/components/effects/GalaxyBackground";
import KnowledgeOrb, { KnowledgeOrbState } from "@/components/effects/KnowledgeOrb";
import KnowledgeGalaxy from "@/components/resources/KnowledgeGalaxy";
import SemanticSearch, { ResourceItem, ALL_RESOURCES } from "@/components/resources/SemanticSearch";
import LearningPaths from "@/components/resources/LearningPaths";
import ResourceViewer from "@/components/resources/ResourceViewer";

interface ResourcesClientProps {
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

export default function ResourcesClient({ user, profile, startup }: ResourcesClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"search" | "paths">("search");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Syncing / Entry states
  const [entryStage, setEntryStage] = useState<"briefing" | "syncing" | "assembled">("briefing");
  const [syncLogs, setSyncLogs] = useState<string[]>([]);

  // Category selection (for planet filter integration)
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string | null>(null);

  // Open resource viewer state
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);

  // AI Advisor text state
  const [advisorText, setAdvisorText] = useState("Standing by to index the global startup database and compile playbooks...");
  const [orbMode, setOrbMode] = useState<KnowledgeOrbState>("idle");

  const handleStartSync = () => {
    setEntryStage("syncing");
    triggerToast("Initiating resource indexing sequence...");

    const logs = [
      "OPENING SECURE DECRYPTED INDEX CHANNELS TO Y-COMBINATOR LIBRARY...",
      "COMPUTING SEMANTIC PARSER REGULATORY COMPLIANCE MATRICES...",
      "SYNCHRONIZING 6 PRIMARY REPOSITORY ORBITS (AI, TECH, LEGAL, CAPITAL)...",
      "INITIALIZING IN-PLATFORM COGNITIVE RECALL FLASHCARD DECK MODEL...",
      "INDEX PROTOCOLS FULLY MERGED. DEPLOYING KNOWLEDGE COMMAND CONSOLE."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSyncLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setEntryStage("assembled");
            triggerToast("Knowledge Galaxy Fully Synced!");
          }, 500);
        }
      }, (index + 1) * 400);
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Synchronize AI advisor text and orb modes with active tabs & selected elements
  useEffect(() => {
    if (entryStage !== "assembled") return;

    if (selectedResource) {
      setOrbMode("summarizing");
      setAdvisorText(`Analyzing "${selectedResource.title}". I've parsed an AI summary briefing, key metrics, and memory recall flashcards.`);
    } else if (activeTab === "search") {
      setOrbMode("reading");
      if (selectedCategoryKey) {
        const catName = selectedCategoryKey.replace("cat_", "").toUpperCase();
        setAdvisorText(`Filtering resources for the ${catName} category planet. You can search SAFE notes, GTM frameworks, or reset parameters.`);
      } else {
        setAdvisorText("Searching database schemas. Click on any category planet in the orbit graph on the left to filter resources dynamically.");
      }
    } else if (activeTab === "paths") {
      setOrbMode("teaching");
      setAdvisorText("Select a focus pathway (Validation, MVP, GTM, Fundraising, Scaling) to load step-by-step milestones. Mark tasks complete as you progress.");
    }
  }, [activeTab, selectedCategoryKey, selectedResource, entryStage]);

  const handleCategoryPlanetSelect = (categoryKey: string) => {
    setSelectedCategoryKey(categoryKey);
    setActiveTab("search"); // Switch to browser/search automatically
    
    const plainName = categoryKey.replace("cat_", "").toUpperCase();
    triggerToast(`Galaxy filtered by ${plainName} planet!`);
  };

  const handleOpenResource = (res: ResourceItem) => {
    setSelectedResource(res);
  };

  const handleCloseResourceViewer = () => {
    setSelectedResource(null);
  };

  const handleResetFilters = () => {
    setSelectedCategoryKey(null);
    triggerToast("Reset galaxy filter parameters.");
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Visual Canvas Backdrop */}
      <GalaxyBackground />

      {/* Scanning Laser Line */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Sync Status Toast */}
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
            {/* Background Glow */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-purple/5 blur-[100px] top-1/4 left-1/3 animate-pulse" />
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] bottom-1/4 right-1/3 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

            <div className="max-w-md w-full relative z-10 flex flex-col items-center gap-6">
              
              {/* Core Orbits Projection Logo */}
              <div className="relative group cursor-pointer" onClick={handleStartSync}>
                <div className="absolute inset-0 bg-accent-cyan/15 rounded-full blur-xl group-hover:bg-accent-cyan/30 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/20 via-accent-purple/5 to-accent-emerald/15 animate-spin [animation-duration:15s]" />
                  <BookOpen size={44} className="text-accent-cyan animate-pulse" />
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
                    Knowledge Galaxy Command
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      AI Resource <span className="text-gradient-cyan-emerald font-black">Hub</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Synchronize standard operating playbooks, pre-vetted legal checklists, SAFE dilution financial tools, and timeline courses curated for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Startup telemetry metrics */}
                  <div className="grid grid-cols-3 gap-2 w-full mt-2 font-mono text-[8.5px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">DEVELOPMENT</span>
                      <span className="text-white font-extrabold block mt-0.5">{startup.stage} Stage</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">SECTOR</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5 truncate">{startup.industry}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">REGION</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">{profile.country}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartSync}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Scan Knowledge Galaxy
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

                  {/* Terminal sync panel */}
                  <div className="w-full bg-[#020205] border border-white/5 rounded-2xl p-4 font-mono text-[9px] font-bold text-left min-h-[150px] flex flex-col gap-2 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-cyan/20" />
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1.5">
                      Compiling Knowledge Library Indices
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
                    Authenticating resource databases...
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
            {/* Dashboard Sidebar & Topbar UI */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Main content viewport */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
                
                {/* Heading Block & AI Advisor Orb */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left segment: title and knowledge orb */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <KnowledgeOrb 
                      mode={orbMode} 
                      explanationText={advisorText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                        Digital Knowledge Cosmos
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                        AI Resource Hub for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Module Mode: <span className="text-slate-200">Interactive Orbit Map</span> • Focus: <span className="text-white font-bold">{startup.stage} Benchmarks</span>
                      </p>
                    </div>
                  </div>

                  {/* Right segment: Dials telemetry stats */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-left">
                    
                    {/* Dial 1: Total catalog size */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-purple" />
                      
                      <div className="relative w-11 h-11 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="22" cy="22" r="18" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="transparent" />
                          <circle 
                            cx="22" cy="22" r="18" 
                            stroke="var(--accent-cyan)" strokeWidth="3" fill="transparent"
                            strokeDasharray={2 * Math.PI * 18}
                            strokeDashoffset={(2 * Math.PI * 18) * (1 - 1.0)} // 100% sync
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-black text-white">
                          94
                        </span>
                      </div>

                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Indexed Files</span>
                        <span className="text-[10px] font-bold text-white block mt-0.5">Active Playbooks</span>
                        <span className="text-[8px] text-slate-400 block mt-0.5">100% repository coverage</span>
                      </div>
                    </div>

                    {/* Dial 2: Pathways progress */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Learning Pathways</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block">5 Active tracks</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Structured checklists live</span>
                    </div>

                    {/* Dial 3: Document Match index */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                      <div>
                        <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Precision fit odds</span>
                        <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block">98% Fit Rate</span>
                      </div>
                      <span className="text-[8px] text-slate-400 block mt-1">Contextualized recommendations</span>
                    </div>

                  </div>

                </div>

                {/* Navigation and quick action settings */}
                <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                  
                  {/* Tab selection pills */}
                  <div className="flex items-center gap-2">
                    <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                      
                      <button
                        onClick={() => { setActiveTab("search"); handleResetFilters(); }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "search" && !selectedCategoryKey
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <BookOpenCheck size={13} className={activeTab === "search" && !selectedCategoryKey ? "text-accent-cyan" : ""} />
                        Browse Catalog
                      </button>

                      <button
                        onClick={() => setActiveTab("paths")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                          activeTab === "paths"
                            ? "bg-white/10 text-white shadow-md border border-white/10"
                            : "text-slate-500 hover:text-slate-300 border border-transparent"
                        }`}
                      >
                        <GraduationCap size={13} className={activeTab === "paths" ? "text-accent-purple" : ""} />
                        Learning Pathways
                      </button>

                    </div>

                    {/* Planet selection breadcrumb indicator */}
                    {selectedCategoryKey && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 pl-2"
                      >
                        <span className="w-1 h-3 bg-white/10 rounded-full" />
                        <span className="text-[10px] font-mono text-accent-cyan font-bold uppercase bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded-xl flex items-center gap-1.5">
                          <Orbit size={11} className="animate-spin [animation-duration:8s]" />
                          Planet: {selectedCategoryKey.replace("cat_", "").toUpperCase()}
                        </span>
                        <button
                          onClick={handleResetFilters}
                          className="text-[9px] font-mono text-slate-500 hover:text-white uppercase font-black underline decoration-dashed decoration-slate-600 underline-offset-4 cursor-pointer"
                        >
                          Clear
                        </button>
                      </motion.div>
                    )}
                  </div>

                  {/* Context Helper indicator */}
                  <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                    <Info size={11} className="text-accent-cyan" />
                    <span>SYNCHRONIZED METRICS FOR: {startup.name.toUpperCase()} (STAGE: {startup.stage.toUpperCase()})</span>
                  </div>

                </div>

                {/* Main Tab Panels Grid */}
                <div className="w-full relative min-h-[380px] z-10">
                  <AnimatePresence mode="wait">
                    
                    {/* Tab 1: Catalog search + Interactive Galaxy Orbits */}
                    {activeTab === "search" && (
                      <motion.div
                        key="search-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                      >
                        {/* Interactive planet galaxy graph */}
                        <div className="lg:col-span-4 flex flex-col gap-6">
                          <KnowledgeGalaxy 
                            onSelectCategory={handleCategoryPlanetSelect}
                            activeCategoryKey={selectedCategoryKey}
                          />
                        </div>

                        {/* Semantic searching console list */}
                        <div className="lg:col-span-8 flex flex-col gap-6">
                          <SemanticSearch 
                            selectedCategoryKey={selectedCategoryKey}
                            onOpenResource={handleOpenResource}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 2: Learning Tracks Roadmap */}
                    {activeTab === "paths" && (
                      <motion.div
                        key="paths-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <LearningPaths />
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

                {/* Primary CTA Footer redirecting to Module 12 (Pitch Deck Builder) */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Ready to showcase your startup metrics to VCs?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2 max-w-md text-center leading-relaxed font-semibold">
                    Convert your validated data playbooks and SAFE capitalization models into an interactive, high-converting AI Pitch Deck.
                  </p>

                  <button
                    onClick={() => router.push("/pitch")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Build AI Pitch Deck
                    <ArrowRight size={12} className="animate-pulse" />
                  </button>
                </div>

              </div>
            </main>

            {/* Glassmorphic File Reader Overlay Modal */}
            <ResourceViewer 
              resource={selectedResource}
              onClose={handleCloseResourceViewer}
            />

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
