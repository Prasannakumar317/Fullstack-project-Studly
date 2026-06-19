"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Globe, ClipboardList, ShieldCheck, Calculator, 
  Search, Download, RefreshCw, Bell, ArrowRight, BookOpen, Info,
  Filter, X, SlidersHorizontal
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import GlobalInvestmentBackground from "@/components/effects/GlobalInvestmentBackground";
import InvestmentStrategistOrb from "@/components/effects/InvestmentStrategistOrb";
import GlobalFundingMap from "@/components/funding/GlobalFundingMap";
import FundingMatchDeck, { defaultOpportunities, Opportunity } from "@/components/funding/FundingMatchDeck";
import FundingPipeline from "@/components/funding/FundingPipeline";
import FundingTimeline from "@/components/funding/FundingTimeline";
import EligibilityChecker from "@/components/funding/EligibilityChecker";
import DocumentCenter from "@/components/funding/DocumentCenter";
import EcosystemNavigator from "@/components/funding/EcosystemNavigator";
import StrategyEngine from "@/components/funding/StrategyEngine";
import FinancialForecaster from "@/components/funding/FinancialForecaster";

interface FundingClientProps {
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

export default function FundingClient({ user, profile, startup }: FundingClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"map" | "pipeline" | "checkers" | "simulation">("map");
  const [searchQuery, setSearchQuery] = useState("");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Advanced Filters State
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>("All");
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [filters, setFilters] = useState({
    countries: [] as string[],
    industries: [] as string[],
    stages: [] as string[],
    minAmount: 0,
    maxAmount: 1000000,
    sourceTypes: [] as string[],
    dealTerms: [] as string[],
    founderTypes: [] as string[],
    techFocuses: [] as string[],
  });

  // Bookmarks State
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});

  // Cinematic Entry States
  const [entryStage, setEntryStage] = useState<"briefing" | "syncing" | "assembled">("briefing");
  const [syncLogs, setSyncLogs] = useState<string[]>([]);

  const handleStartDiscovery = () => {
    setEntryStage("syncing");
    triggerToast("Initializing investment routing maps...");
    
    const logs = [
      "SYNCHRONIZING SECURE SHELL WITH CAPITAL DATA ENGINE...",
      "FETCHING GRANTS ELIGIBILITY CONSTRAINTS FOR VEKTOR AI...",
      "CALCULATING MATCH RATIOS ACROSS 8 GLOBAL HUBS...",
      "VERIFYING PITCH DECK COMPLIANCE MATRIX...",
      "RESOLVING FLIGHT PATH VECTOR CHANNELS...",
      "COMMAND CENTER FULLY SYNCED. READY FOR LAUNCH."
    ];
    
    logs.forEach((log, index) => {
      setTimeout(() => {
        setSyncLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setEntryStage("assembled");
            triggerToast("Global Capital Command Center Assembled!");
          }, 600);
        }
      }, (index + 1) * 350);
    });
  };

  // Strategist speech bubble advisory text
  const [advisoryText, setAdvisoryText] = useState("Scanning global fintech hubs for pre-seed allocations matching Vektor AI's regulatory check algorithms...");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Keyboard shortcut Alt+Shift
  useEffect(() => {
    const handleGlobalK = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalK);
    return () => window.removeEventListener("keydown", handleGlobalK);
  }, []);

  // Update AI advisor dialogue on tab changes
  useEffect(() => {
    if (activeTab === "map") {
      setAdvisoryText("Clicking global hubs displays available grants, YC cohorts, and VC paths. Flying route channels highlight match rates.");
    } else if (activeTab === "pipeline") {
      setAdvisoryText("Shifting cards advances application stages from initial discovery through submitted to review.");
    } else if (activeTab === "checkers") {
      setAdvisoryText("Auditing uploaded corporate documents. Providing score metrics and recommendations to satisfy institutional compliance compliance.");
    } else if (activeTab === "simulation") {
      setAdvisoryText("Simulate pre-seed SAFE note valuation terms. Preservation of co-founders equity benchmarks increases long-term scaling capacities.");
    }
  }, [activeTab]);

  // Toast trigger
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const isBookmarked = !prev[id];
      triggerToast(isBookmarked ? "Opportunity bookmarked!" : "Bookmark removed.");
      return { ...prev, [id]: isBookmarked };
    });
  };

  // Exporters
  const handleExportStrategy = () => {
    triggerToast("Compiling Strategic Fundraising Manifesto...");
    setTimeout(() => {
      const content = `================================================
STUDLYF FUNDING MANIFESTO — ${startup.name.toUpperCase()}
================================================
Date: ${new Date().toLocaleDateString()}
Runway Projections: 18 Months Standard
Capital Target: $500,000 SAFE

Sequential Funding Matrix:
1. Government Innovation Grants (0% dilution)
2. Y Combinator/Incubator Track (7% dilution)
3. SAFE note Angel Syndicates (9% dilution)
4. Venture Capital Seed Round (18% dilution)
`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${startup.name.replace(/\s+/g, "_")}_Funding_Strategy.txt`;
      link.click();
      URL.revokeObjectURL(url);
      triggerToast("Fundraising strategy downloaded!");
    }, 1500);
  };

  const handleSyncCalendar = () => {
    triggerToast("Synchronizing calendar deadlines with Google/Outlook...");
    setTimeout(() => {
      triggerToast("Sync complete! Accelerators and grants calendars connected.");
    }, 1200);
  };

  // Apply Action Modal Mock
  const handleApplyOpportunity = (opp: Opportunity) => {
    triggerToast(`Initiating submission checklist for ${opp.name}...`);
  };

  const handleCompareOpportunity = (opp: Opportunity) => {
    triggerToast(`Opening comparison profile for ${opp.name}.`);
  };

  // Toggling checklists in Filter Panel
  const toggleFilter = (category: keyof typeof filters, value: any) => {
    setFilters((prev) => {
      const current = prev[category];
      if (Array.isArray(current)) {
        const next = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value];
        return { ...prev, [category]: next };
      }
      return prev;
    });
  };

  const handleResetAllFilters = () => {
    setFilters({
      countries: [],
      industries: [],
      stages: [],
      minAmount: 0,
      maxAmount: 1000000,
      sourceTypes: [],
      dealTerms: [],
      founderTypes: [],
      techFocuses: [],
    });
    setSelectedHubId(null);
    setSelectedType("All");
    setSearchQuery("");
    triggerToast("All vetting filters have been reset.");
  };

  const activeFiltersCount = 
    filters.countries.length +
    filters.industries.length +
    filters.stages.length +
    (filters.minAmount > 0 ? 1 : 0) +
    (filters.maxAmount < 1000000 ? 1 : 0) +
    filters.sourceTypes.length +
    filters.dealTerms.length +
    filters.founderTypes.length +
    filters.techFocuses.length;

  // Advanced Filter Logic
  const filteredOpportunities = defaultOpportunities.filter((opp) => {
    // 1. Hub Country filter
    if (selectedHubId && opp.hubId !== selectedHubId) return false;
    
    // 2. dropdown type category filter
    if (selectedType !== "All" && opp.type !== selectedType) return false;

    // 3. Country filter
    if (filters.countries.length > 0 && !filters.countries.includes(opp.country)) return false;

    // 4. Industry filter
    if (filters.industries.length > 0 && !filters.industries.includes(opp.industry)) return false;

    // 5. Stage filter
    if (filters.stages.length > 0 && !filters.stages.includes(opp.stage)) return false;

    // 6. Funding amount range
    if (opp.amountNumeric < filters.minAmount || opp.amountNumeric > filters.maxAmount) return false;

    // 7. Source Types
    if (filters.sourceTypes.length > 0 && !opp.sourceType.some(st => filters.sourceTypes.includes(st))) return false;

    // 8. Deal Terms
    if (filters.dealTerms.length > 0 && !opp.dealTerms.some(dt => filters.dealTerms.includes(dt))) return false;

    // 9. Founder Types
    if (filters.founderTypes.length > 0 && !opp.founderType.some(ft => filters.founderTypes.includes(ft))) return false;

    // 10. Tech Focus
    if (filters.techFocuses.length > 0 && !opp.techFocus.some(tf => filters.techFocuses.includes(tf))) return false;
    
    // 11. Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = opp.name.toLowerCase().includes(query);
      const matchDesc = opp.description.toLowerCase().includes(query);
      const matchProvider = opp.provider.toLowerCase().includes(query);
      if (!matchName && !matchDesc && !matchProvider) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* 3D Rotating Global Canvas Backdrop */}
      <GlobalInvestmentBackground />

      {/* Sweeping radar lasers */}
      <div className="scanner-overlay" />

      <AnimatePresence mode="wait">
        {entryStage !== "assembled" ? (
          <motion.div
            key="briefing-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020205]/95 backdrop-blur-md overflow-hidden text-center"
          >
            {/* Ambient glows */}
            <div className="absolute w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[120px] top-1/4 left-1/4 animate-pulse" />
            <div className="absolute w-[400px] h-[400px] rounded-full bg-accent-purple/5 blur-[120px] bottom-1/4 right-1/4 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-15" />

            <div className="max-w-xl w-full text-center relative z-10 flex flex-col items-center gap-8">
              
              {/* Strategist AI Orb projection */}
              <div className="relative group">
                <div className="absolute inset-0 bg-accent-cyan/15 rounded-full blur-2xl group-hover:bg-accent-cyan/25 transition-all duration-500 animate-pulse" />
                <div className="w-44 h-44 rounded-full border border-white/5 bg-[#05050f]/60 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/10 to-accent-purple/10 animate-morph" />
                  <Sparkles size={48} className="text-accent-cyan animate-pulse" />
                </div>
              </div>

              {entryStage === "briefing" ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center gap-5"
                >
                  <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full animate-pulse">
                    Briefing Center Node 04
                  </span>
                  
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight font-sans">
                      Global Investment <span className="text-gradient-cyan-emerald font-black">Command Center</span>
                    </h2>
                    <p className="text-[10.5px] text-slate-400 mt-2.5 max-w-md mx-auto leading-relaxed font-semibold">
                      Route pre-seed capital allocations, non-dilutive government schemes, and top-tier accelerator pathways synchronized for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Pitch Stats preview */}
                  <div className="grid grid-cols-3 gap-3 w-full max-w-sm mt-2.5 font-mono text-[9px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[7px]">Entity HQ</span>
                      <span className="text-white font-extrabold block mt-0.5">{profile.city}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[7px]">Capital Required</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">$500,000</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[7px]">Current Stage</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5">{startup.stage}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartDiscovery}
                    className="mt-6 px-10 py-4 bg-gradient-to-r from-accent-emerald to-accent-cyan hover:from-accent-emerald/90 hover:to-accent-cyan/90 text-black text-xs font-black rounded-xl cursor-pointer shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all uppercase tracking-wider flex items-center gap-2 group relative overflow-hidden font-mono"
                  >
                    <span className="absolute inset-0 bg-white/10 translate-y-full hover:translate-y-0 transition-transform duration-300" />
                    Discover Funding
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="sync-screen"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full flex flex-col items-center gap-5"
                >
                  {/* Cyber Scanning laser line */}
                  <div className="relative w-full max-w-md h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent-cyan to-transparent"
                    />
                  </div>

                  {/* Logs scrolling console */}
                  <div className="w-full max-w-md bg-[#020205] border border-white/5 rounded-2xl p-4.5 font-mono text-[9px] font-bold text-left min-h-[160px] flex flex-col gap-2.5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-cyan/25" />
                    <span className="text-slate-500 block text-[7.5px] uppercase tracking-wider border-b border-white/5 pb-1.5 mb-1">
                      Scanning Core Ledger Networks
                    </span>
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[120px] scrollbar-none pr-1">
                      {syncLogs.map((log, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`flex gap-2 items-center ${idx === syncLogs.length - 1 ? "text-accent-cyan animate-pulse" : "text-slate-400"}`}
                        >
                          <span className="w-1 h-1 rounded-full bg-accent-cyan shrink-0" />
                          <span className="truncate">{log}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <span className="text-[8.5px] font-mono text-slate-500 uppercase tracking-widest animate-pulse mt-2">
                    Running global allocations sync protocol...
                  </span>
                </motion.div>
              )}

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full relative"
          >
            {/* Navigation Layer */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Main Container Layout */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
          
          {/* Header Dashboard Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Header - Orb Strategist and Startup Title */}
            <div className="lg:col-span-5 flex items-center gap-4.5">
              <InvestmentStrategistOrb 
                mode={activeTab === "map" ? "matching" : "explaining"} 
                explanationText={advisoryText}
              />
              <div className="text-left">
                <span className="text-[10px] font-bold text-accent-emerald uppercase tracking-widest font-mono">
                  Global Capital Command Center
                </span>
                <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                  Funding Navigator for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                </h1>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed font-semibold">
                  Ecosystem: <span className="text-slate-200">Global Backers Vetting</span> • Headquarter: <span className="text-white font-bold">{profile.city}</span>
                </p>
              </div>
            </div>

            {/* Right Header - Strategic Telemetry Score Rings */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-left">
              
              {/* Box 1: Readiness Score */}
              <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-emerald to-accent-cyan" />
                
                {/* Score SVGA Circle */}
                <div className="relative w-11 h-11 shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="22" cy="22" r="18" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="transparent" />
                    <circle 
                      cx="22" cy="22" r="18" 
                      stroke="var(--accent-emerald)" strokeWidth="3" fill="transparent"
                      strokeDasharray={2 * Math.PI * 18}
                      strokeDashoffset={(2 * Math.PI * 18) * (1 - 0.91)} // 91%
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                    91%
                  </span>
                </div>

                <div>
                  <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Readiness Index</span>
                  <span className="text-[10px] font-bold text-white block mt-0.5">Highly Fundable</span>
                  <span className="text-[8.5px] text-slate-400 block mt-0.5">Pre-Seed standard</span>
                </div>
              </div>

              {/* Box 2: Runway & MRR */}
              <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-blue" />
                <div>
                  <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">Preserved Runway</span>
                  <span className="text-[12px] font-extrabold text-white mt-1 block">18 Months</span>
                </div>
                <span className="text-[8.5px] text-slate-400 block mt-1">Simulated MRR: $15k</span>
              </div>

              {/* Box 3: Funding Goal */}
              <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                <div>
                  <span className="text-[7.5px] font-bold text-slate-500 uppercase tracking-widest block">SAFE Target</span>
                  <span className="text-[12px] font-extrabold text-glow-blue mt-1 block">$500,000</span>
                </div>
                <span className="text-[8.5px] text-slate-400 block mt-1">Valuation Cap: $5.0M</span>
              </div>

            </div>
          </div>

          {/* Controls Bar: Switching view tabs, dropdown filters, search */}
          <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
            
            {/* View Switching pills */}
            <div className="flex items-center gap-2">
              <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                <button
                  onClick={() => setActiveTab("map")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "map"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <Globe size={13} className={activeTab === "map" ? "text-accent-cyan" : ""} />
                  Funding Map
                </button>
                <button
                  onClick={() => setActiveTab("pipeline")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "pipeline"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <ClipboardList size={13} className={activeTab === "pipeline" ? "text-accent-purple" : ""} />
                  Pipeline Board
                </button>
                <button
                  onClick={() => setActiveTab("checkers")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "checkers"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <ShieldCheck size={13} className={activeTab === "checkers" ? "text-accent-cyan" : ""} />
                  AI Checkers
                </button>
                <button
                  onClick={() => setActiveTab("simulation")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "simulation"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <Calculator size={13} className={activeTab === "simulation" ? "text-accent-emerald" : ""} />
                  Forecasting
                </button>
              </div>
            </div>

            {/* Filter controls row */}
            <div className="flex flex-wrap items-center gap-3 flex-1 xl:justify-end">
              
              {/* Type filter dropdown */}
              <div className="bg-[#05050b]/80 border border-white/5 rounded-xl px-3 py-1.5 flex items-center gap-2 font-mono text-[9px] font-bold">
                <span className="text-slate-500 uppercase">Vetting Category</span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="All">ALL CAPITAL TYPES</option>
                  <option value="Grant">GOVERNMENT GRANTS</option>
                  <option value="Accelerator">ACCELERATORS</option>
                  <option value="Venture Capital">VENTURE CAPITAL</option>
                  <option value="Debt">VENTURE DEBT</option>
                </select>
              </div>

              {/* Advanced Filters Button */}
              <button
                onClick={() => setFilterPanelOpen(true)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                  activeFiltersCount > 0
                    ? "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/35 shadow-[0_0_15px_rgba(6,182,212,0.15)] animate-pulse"
                    : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10"
                }`}
              >
                <SlidersHorizontal size={13} />
                Advanced Filters
                {activeFiltersCount > 0 && (
                  <span className="w-4.5 h-4.5 rounded-full bg-accent-cyan text-black text-[9px] font-black flex items-center justify-center shrink-0">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {/* Search bar */}
              <div className="relative w-full sm:max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter allocations..."
                  className="w-full pl-9 pr-4 py-2 text-xs bg-[#05050b]/80 border border-white/5 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40"
                />
              </div>

              {/* Reset Filters button */}
              {(selectedHubId || selectedType !== "All" || searchQuery || activeFiltersCount > 0) && (
                <button
                  onClick={handleResetAllFilters}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[9.5px] font-mono font-bold text-slate-400 hover:text-white cursor-pointer transition-colors uppercase tracking-wider"
                >
                  Reset Filters
                </button>
              )}

            </div>
          </div>

          {/* Active View Dashboard panels */}
          <div className="w-full relative min-h-[380px] z-10">
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Global Funding Map */}
              {activeTab === "map" && (
                <motion.div
                  key="map-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-8 flex flex-col gap-8">
                    <GlobalFundingMap 
                      selectedHubId={selectedHubId}
                      onSelectHub={(hub) => setSelectedHubId(hub ? hub.id : null)}
                      startupCity={profile.city}
                    />
                    
                    <FundingMatchDeck 
                      opportunities={filteredOpportunities}
                      onApply={handleApplyOpportunity}
                      onCompare={handleCompareOpportunity}
                      bookmarkedIds={bookmarkedIds}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  </div>

                  {/* Sidebar deadlines & timelines schedules */}
                  <div className="lg:col-span-4 flex flex-col gap-8">
                    <FundingTimeline />
                    <EcosystemNavigator />
                  </div>
                </motion.div>
              )}

              {/* Tab 2: Tactical Pipeline */}
              {activeTab === "pipeline" && (
                <motion.div
                  key="pipeline-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-6"
                >
                  <FundingPipeline initialOpportunities={defaultOpportunities} />
                </motion.div>
              )}

              {/* Tab 3: AI Checkers */}
              {activeTab === "checkers" && (
                <motion.div
                  key="checkers-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 gap-8"
                >
                  <EligibilityChecker startup={startup} />
                  <DocumentCenter />
                </motion.div>
              )}

              {/* Tab 4: Strategic simulation */}
              {activeTab === "simulation" && (
                <motion.div
                  key="simulation-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 gap-8"
                >
                  <StrategyEngine />
                  <FinancialForecaster />
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Blueprint Exporter utilities card panel */}
          <div className="apple-glass p-5 bg-[#05050a]/45 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-white/5 pointer-events-auto">
            <div className="text-left">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                Investment strategy manifesto exporter
              </h3>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">
                Download verified sequential funding schedules, pre-seed dilution forecasts, and matching venture portfolios manifests.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 self-stretch sm:self-auto justify-start">
              <button
                onClick={handleSyncCalendar}
                className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 font-mono"
              >
                <RefreshCw size={12} /> Sync Calendar
              </button>
              <button
                onClick={handleExportStrategy}
                className="px-3.5 py-2 bg-accent-cyan/15 hover:bg-accent-cyan/20 border border-accent-cyan/35 rounded-xl text-accent-cyan text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 font-mono"
              >
                <Download size={12} /> Export Strategy
              </button>
            </div>
          </div>

          {/* Primary CTA: "Find Investors" at the bottom of the page */}
          <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
            {/* Ambient overlay */}
            <div className="absolute w-[280px] h-[280px] rounded-full bg-accent-cyan/5 blur-3xl pointer-events-none" />
            
            <h3 className="text-white text-[12px] font-black uppercase tracking-widest font-mono">
              Ready to pitch matched venture syndicates?
            </h3>
            <p className="text-[10px] text-slate-400 mt-2.5 max-w-md text-center leading-relaxed font-semibold">
              Unlock the next briefing center to vetting active investors profiles, preferred sector ticket sizes, and response rates trackers.
            </p>

            <button
              onClick={() => router.push("/investors")}
              className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-emerald to-accent-cyan hover:from-accent-emerald/80 hover:to-accent-cyan/80 text-black text-xs font-black rounded-xl cursor-pointer shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all uppercase tracking-wider flex items-center gap-2"
            >
              Find Investors
              <ArrowRight size={13} className="animate-pulse" />
            </button>
          </div>

        </div>
      </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sliding Filter Panel Drawer overlay */}
      <AnimatePresence>
        {filterPanelOpen && (
          <>
            {/* Backdrop blur click-out */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterPanelOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 cursor-pointer"
            />

            {/* Panel drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[460px] bg-[#05050e]/95 border-l border-white/10 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto text-left"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-5">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-widest font-mono flex items-center gap-2">
                      <Filter size={15} className="text-accent-cyan" />
                      Advanced Filters
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">
                      Matched: {filteredOpportunities.length} opportunities
                    </p>
                  </div>
                  <button
                    onClick={() => setFilterPanelOpen(false)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Filters Content Scrollable list */}
                <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-180px)] pr-2 scrollbar-none font-mono text-[9px] uppercase font-bold text-slate-400">
                  
                  {/* Category: Country */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Geography (Country)</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["United States", "United Kingdom", "Germany", "India", "Singapore", "Japan"].map((c) => {
                        const isSelected = filters.countries.includes(c);
                        return (
                          <button
                            key={c}
                            onClick={() => toggleFilter("countries", c)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-cyan/15 border-accent-cyan/35 text-accent-cyan"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {c}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Stage */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1 font-mono">Startup Stage</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Pre-Seed", "Seed", "Series A"].map((s) => {
                        const isSelected = filters.stages.includes(s);
                        return (
                          <button
                            key={s}
                            onClick={() => toggleFilter("stages", s)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-purple/15 border-accent-purple/35 text-accent-purple"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Industry */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Primary Industry</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Fintech", "AI", "DeepTech", "HealthTech", "ClimateTech", "EdTech", "SaaS"].map((ind) => {
                        const isSelected = filters.industries.includes(ind);
                        return (
                          <button
                            key={ind}
                            onClick={() => toggleFilter("industries", ind)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-emerald/15 border-accent-emerald/35 text-accent-emerald"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {ind}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Tech Focus */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Technology Stack</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["DeepTech", "ClimateTech", "HealthTech", "AI", "FinTech", "EdTech"].map((tf) => {
                        const isSelected = filters.techFocuses.includes(tf);
                        return (
                          <button
                            key={tf}
                            onClick={() => toggleFilter("techFocuses", tf)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-cyan/15 border-accent-cyan/35 text-accent-cyan"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {tf}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Capital Source Types */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Capital Type</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Grant", "Investor", "Accelerator", "Incubator", "Government", "CSR"].map((st) => {
                        const isSelected = filters.sourceTypes.includes(st);
                        return (
                          <button
                            key={st}
                            onClick={() => toggleFilter("sourceTypes", st)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-purple/15 border-accent-purple/35 text-accent-purple"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Deal Terms */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Deal Terms</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Equity", "Debt", "Revenue Based", "No Equity"].map((dt) => {
                        const isSelected = filters.dealTerms.includes(dt);
                        return (
                          <button
                            key={dt}
                            onClick={() => toggleFilter("dealTerms", dt)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-emerald/15 border-accent-emerald/35 text-accent-emerald"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {dt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Diversity Traits */}
                  <div className="flex flex-col gap-2">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Diversity & Founders</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Women Founder", "Student Founder"].map((ft) => {
                        const isSelected = filters.founderTypes.includes(ft);
                        return (
                          <button
                            key={ft}
                            onClick={() => toggleFilter("founderTypes", ft)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[8.5px] cursor-pointer transition-all ${
                              isSelected
                                ? "bg-accent-cyan/15 border-accent-cyan/35 text-accent-cyan"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {ft}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category: Amount Range Slider */}
                  <div className="flex flex-col gap-3">
                    <span className="text-slate-500 text-[8px] tracking-wider block border-b border-white/5 pb-1">Capital Target Bracket</span>
                    <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 mt-1">
                      <span>Max Target:</span>
                      <span className="text-white">${(filters.maxAmount / 1000).toFixed(0)}k</span>
                    </div>
                    <input
                      type="range"
                      min="30000"
                      max="1000000"
                      step="20000"
                      value={filters.maxAmount}
                      onChange={(e) => setFilters((prev) => ({ ...prev, maxAmount: Number(e.target.value) }))}
                      className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer mt-1 focus:outline-none"
                    />
                  </div>

                </div>
              </div>

              {/* Reset Actions Footer */}
              <div className="border-t border-white/5 pt-4 mt-4 flex gap-3">
                <button
                  onClick={handleResetAllFilters}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 hover:text-white rounded-xl text-center font-bold text-xs uppercase tracking-wider font-mono cursor-pointer transition-colors"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setFilterPanelOpen(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple hover:opacity-95 text-black font-extrabold text-xs uppercase tracking-wider font-mono rounded-xl cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                >
                  Close & Apply
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification feedbacks overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-[#0a0a15] border border-accent-cyan/25 rounded-2xl flex items-center gap-2.5 shadow-2xl font-mono text-[10px] text-white"
          >
            <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-ping" />
            <span className="font-semibold text-slate-300">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
