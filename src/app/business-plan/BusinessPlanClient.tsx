"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, FileText, Brain, ArrowRight, Sliders, Download, 
  X, Edit2, Info, Clock, ShieldCheck
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import BusinessPlanBackground from "@/components/effects/BusinessPlanBackground";
import StrategyOfficerOrb, { StrategyOfficerOrbState } from "@/components/effects/StrategyOfficerOrb";

export interface PlanSection {
  id: string;
  category: "Strategy" | "Market" | "Financials" | "Operations";
  name: string;
  title: string;
  content: string;
  status: "Draft" | "AI-Generated" | "Reviewed" | "Approved";
}

interface BusinessPlanClientProps {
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

export default function BusinessPlanClient({ user, profile, startup }: BusinessPlanClientProps) {
  const router = useRouter();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Entry animation sequence: "briefing" | "lights_on" | "assembling" | "workspace"
  const [entryStage, setEntryStage] = useState<"briefing" | "lights_on" | "assembling" | "workspace">("briefing");
  const [assemblyProgress, setAssemblyProgress] = useState(0);

  // Active section selection
  const [activeSectionId, setActiveSectionId] = useState<string>("sec_exec");

  // Right sidebar tabs: "copilot" | "financials" | "compliance"
  const [rightTab, setRightTab] = useState<"copilot" | "financials" | "compliance">("copilot");

  // Editable financial parameters
  const [cacBudget, setCacBudget] = useState(15000); // USD/mo
  const [unitPricing, setUnitPricing] = useState(1200); // USD/mo
  const [targetHires, setTargetHires] = useState(6); // core engineers
  const [targetSAFE, setTargetSAFE] = useState(1500000); // USD target Seed

  // Selected PESTLE factor node hover
  const [activePestleNode, setActivePestleNode] = useState<string | null>(null);

  // Section editor modal
  const [editingSection, setEditingSection] = useState<PlanSection | null>(null);
  const [editContentText, setEditContentText] = useState("");

  // Bookmark list
  const [bookmarks, setBookmarks] = useState<string[]>(["sec_exec"]);

  // Comments feed database
  const [comments, setComments] = useState<Record<string, string[]>>({
    sec_exec: ["Initial McKinsey-styled outline synced successfully.", "Ensure Delaware incorporation parameters are cited."],
  });
  const [newCommentText, setNewCommentText] = useState("");

  // Strategy adviser dialogue
  const [advisorText, setAdvisorText] = useState("Standing by to compile the executive business plan matrices...");
  const [orbMode, setOrbMode] = useState<StrategyOfficerOrbState>("idle");

  // Plan sections database
  const [sections, setSections] = useState<PlanSection[]>([
    {
      id: "sec_exec",
      category: "Strategy",
      name: "Executive Summary",
      title: "Executive Strategic Overview",
      content: `Vektor AI is building autonomous compliance agents designed to continuously monitor fintech API schemas against active banking regulations. Operating in the United States and headquartered in San Francisco, Vektor AI targets the fast-growing early to mid-stage financial technology startup segment, eliminating the $50k/year manual legal audit bottlenecks with code-level validator nodes.`,
      status: "AI-Generated"
    },
    {
      id: "sec_overview",
      category: "Strategy",
      name: "Company Overview",
      title: "Company Setup & Corporate Purpose",
      content: `Headquartered in San Francisco, California, Vektor AI is incorporated as a Delaware C-Corporation to support venture capital equity distribution. The team is currently sized at 1-5 core members, focusing on building decentralized ledger caching architectures and ring-fenced partner bank API compliance wrapping.`,
      status: "AI-Generated"
    },
    {
      id: "sec_problem",
      category: "Strategy",
      name: "Problem Statement",
      title: "Regulatory Compliance Bottlenecks",
      content: `Early-stage fintech companies waste months and tens of thousands of dollars on manual legal audits. Small code commits can silently breach active state banking licenses, risking immediate regulatory sandboxes exit warnings or transaction halts.`,
      status: "AI-Generated"
    },
    {
      id: "sec_solution",
      category: "Strategy",
      name: "Core Solution",
      title: "Compliance as Code Validation",
      content: `AI agents that continuously monitor schema integrations and API calls against active state regulations. Features include automatic Delaware sandbox exemptions filing, automated escrow ringfencing protocols, and real-time alerts.`,
      status: "AI-Generated"
    },
    {
      id: "sec_market",
      category: "Market",
      name: "Market Opportunity",
      title: "Fintech Compliance Market Sizing",
      content: `The global market for financial technology regulatory compliance (RegTech) is growing at 22% CAGR. Our bottom-up sizing isolates a Total Addressable Market (TAM) of $45.0B, a Serviceable Addressable Market (SAM) of $8.5B, and a Serviceable Obtainable Market (SOM) of $1.2B targeting compliance API volume billing.`,
      status: "AI-Generated"
    },
    {
      id: "sec_pestle",
      category: "Market",
      name: "PESTLE Analysis",
      title: "Macro-Environmental Strategy Grid",
      content: `PESTLE analysis outlines high regulatory support (Political) for fintech sandboxes, strong demand for engineering cost savings (Economic), adoption of API-first architectures (Technological), and Delaware compliance governance requirements (Legal).`,
      status: "AI-Generated"
    },
    {
      id: "sec_swot",
      category: "Market",
      name: "SWOT Analysis",
      title: "SWOT Strategic Matrix",
      content: `Strengths: Real-time code check validation, ex-Stripe compliance leads. Weaknesses: Early-stage sales pipeline dependency. Opportunities: MAS Singapore grant sandbox expansions. Threats: Competitor security code scanners adding API checks.`,
      status: "AI-Generated"
    },
    {
      id: "sec_bizmodel",
      category: "Financials",
      name: "Business Model",
      title: "Subscription API Volume Billing",
      content: `B2B SaaS model charging three primary tiers: Starter ($499/mo) for early waiting list startups, Professional ($1,999/mo) with active database replication checks, and custom volume Enterprise pricing for established financial systems.`,
      status: "AI-Generated"
    },
    {
      id: "sec_revenue",
      category: "Financials",
      name: "Revenue Projections",
      title: "3-Year ARR Forecast Metrics",
      content: `Targeting 14 beta startups to reach $320k ARR post-money conversion. Driven by product pricing and acquisition budgets, Year 1 ARR targets $850k, scaling to $3.4M in Year 2, and reaching $12.8M in Year 3 with positive unit economics.`,
      status: "AI-Generated"
    },
    {
      id: "sec_roadmap",
      category: "Operations",
      name: "Product Roadmap",
      title: "Development Milestones Q1-Q4",
      content: `Q1: Core parser V1 launch. Q2: Delaware compliance sandbox integration. Q3: MAS Singapore sandbox grants. Q4: Series Seed venture capital funding ask round close.`,
      status: "AI-Generated"
    },
    {
      id: "sec_hiring",
      category: "Operations",
      name: "Hiring Plan",
      title: "Team Scaling & Governance Board",
      content: `Planned expansion of core engineering staff to support distributed database replicas and client success managers. Advisors board includes fintech compliance consultants and state partner banking directors.`,
      status: "AI-Generated"
    },
    {
      id: "sec_risk",
      category: "Operations",
      name: "Risk & Mitigation",
      title: "Risk Assessment Matrices",
      content: `Risk: API replication latency lag (High). Mitigation: Ringfenced escrow buffers. Risk: Bank partner gateway schema changes (Medium). Mitigation: Automated schema diff monitors.`,
      status: "AI-Generated"
    }
  ]);

  // AI Quality Scores
  const [healthScore, setHealthScore] = useState(89);
  const [investorScore, setInvestorScore] = useState(86);
  const [executionScore, setExecutionScore] = useState(91);

  const activeSection = sections.find(s => s.id === activeSectionId) || sections[0];

  // Recalculated values based on financial engine inputs
  const calculatedRunway = Math.round((targetSAFE) / (cacBudget + (targetHires * 12000))); // Months
  const calculatedLtvCac = Math.round((unitPricing * 24) / (cacBudget / 100)); // LTV:CAC Ratio (approx)
  const projectedYear1Arr = Math.round((unitPricing * 12 * 60) * (cacBudget / 15000)); // Year 1 projected

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sync state transitions on boarding
  const handleStartBoardroom = () => {
    setEntryStage("lights_on");
    setOrbMode("thinking");
    setAdvisorText("Activating boardroom lighting arrays. Synced with Y-Combinator database modules...");
    
    setTimeout(() => {
      setEntryStage("assembling");
      triggerToast("Assembling executive document pages...");

      let prog = 0;
      const timer = setInterval(() => {
        prog += 10;
        setAssemblyProgress(prog);
        if (prog >= 100) {
          clearInterval(timer);
          setOrbMode("forecasting");
          setAdvisorText("Simulating 3-year cash flow ledgers from Vektor AI funding parameters...");
          
          setTimeout(() => {
            setEntryStage("workspace");
            setOrbMode("idle");
            setAdvisorText("Executive Strategy Studio assembled. Select sections to edit text parameters and verify regulatory sandbox compliance checkmarks.");
            triggerToast("Boardroom Active!");
          }, 800);
        }
      }, 120);
    }, 600);
  };

  // Keep Advisor speaking logs in sync with tabs & events
  useEffect(() => {
    if (entryStage !== "workspace") return;

    if (editingSection) {
      setOrbMode("writing");
      setAdvisorText(`Editing content in "${editingSection.name}". You can make direct copy adjustments or trigger AI strategy rewrites.`);
    } else if (rightTab === "financials") {
      setOrbMode("forecasting");
      setAdvisorText("Adjusting financial sliders (CAC, Pricing, Hires) dynamically updates the Profit & Loss graph and cash flow runway months.");
    } else if (rightTab === "compliance") {
      setOrbMode("reviewing");
      setAdvisorText("Compliance center logs. Checking missing paragraphs, Delaware corporation parameters, and state sandbox rules.");
    } else if (activeSectionId === "sec_pestle") {
      setOrbMode("projecting");
      setAdvisorText("Hover over PESTLE factor circles to audit Political, Economic, Technological, or Legal startup variables.");
    } else {
      setOrbMode("idle");
      setAdvisorText(`Currently viewing "${activeSection.name}". AI readiness score: ${healthScore}%. Citing Stanford RegTech playbooks.`);
    }
  }, [activeSectionId, rightTab, editingSection, entryStage]);

  const toggleBookmark = (id: string) => {
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter(b => b !== id));
      triggerToast("Removed bookmark.");
    } else {
      setBookmarks([...bookmarks, id]);
      triggerToast("Bookmarked section.");
    }
  };

  // Invite comments
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const list = comments[activeSection.id] || [];
    setComments({
      ...comments,
      [activeSection.id]: [...list, `Founder: ${newCommentText}`]
    });
    setNewCommentText("");
    setOrbMode("highlighting");
    setAdvisorText("Noted review comment in the section logs. Shared with mentoring advisors.");
    triggerToast("Comment logged.");
  };

  // Open inline edit panel
  const handleOpenEdit = (sec: PlanSection) => {
    setEditingSection(sec);
    setEditContentText(sec.content);
  };

  const handleSaveEdit = () => {
    if (!editingSection) return;

    const updated = sections.map(s => {
      if (s.id === editingSection.id) {
        return {
          ...s,
          content: editContentText,
          status: "Reviewed" as const
        };
      }
      return s;
    });

    setSections(updated);
    setEditingSection(null);
    setOrbMode("celebrating");
    setAdvisorText("Edits serialized. Quality parameters re-assessed.");

    // Boost scores slightly
    setHealthScore(prev => Math.min(prev + 1, 98));
    setInvestorScore(prev => Math.min(prev + 1, 99));

    triggerToast("Changes saved successfully!");
  };

  // AI rewrite helper presets
  const handleAiRewrite = (mode: "expand" | "shorten" | "formalize") => {
    let text = editContentText;
    if (mode === "expand") {
      text += " In addition, we continuously optimize cache replicas and safeguard banking pathways with state-of-the-art token security standards to maintain robust growth.";
    } else if (mode === "shorten") {
      text = text.split(".").slice(0, 2).join(".") + ". Optimized for seed funding compliance indexes.";
    } else if (mode === "formalize") {
      text = "Pursuant to financial audit standards, " + text.charAt(0).toLowerCase() + text.slice(1);
    }
    setEditContentText(text);
    setOrbMode("writing");
    setAdvisorText(`Applying AI strategy rewrite rules (${mode}). Updating paragraph metrics.`);
    triggerToast("AI text updated.");
  };

  // Mock exports downloading files
  const handleExport = (format: string) => {
    setOrbMode("reviewing");
    setAdvisorText(`Compiling strategy sections into ${format} report formats. Generating graphs...`);
    triggerToast(`Exporting ${format}...`);

    setTimeout(() => {
      const element = document.createElement("a");
      const dataStr = `STUDLYF Executive Business Plan for: ${startup.name}\nHQ: ${profile.city}\nARR Project: $${projectedYear1Arr.toLocaleString()}\nRunway: ${calculatedRunway} Months\n`;
      const file = new Blob([dataStr], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = `${startup.name.replace(/\s+/g, "_")}_BusinessPlan.${format === "Markdown" ? "md" : format === "PDF" ? "pdf" : "docx"}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setOrbMode("celebrating");
      setAdvisorText("Business plan report written successfully. Check your browser download log.");
      triggerToast("Export complete.");
    }, 1200);
  };

  // PESTLE factors definitions
  const pestleNodes = [
    { id: "P", name: "Political", color: "bg-accent-cyan", desc: "Exemptions supporting trial sandbox operations." },
    { id: "E", name: "Economic", color: "bg-accent-purple", desc: "Low cost SaaS replacing expensive manual consulting." },
    { id: "S", name: "Social", color: "bg-accent-emerald", desc: "Developer trust aligned with compliant token architectures." },
    { id: "T", name: "Technological", color: "bg-accent-cyan", desc: "Low-latency API wrappers checking schema validation loops." },
    { id: "L", name: "Legal", color: "bg-amber-500", desc: "Delaware board incorporation filings and IP assignments." },
    { id: "Env", name: "Environmental", color: "bg-slate-500", desc: "Low cloud hosting carbon offsets from clean grid computing." }
  ];

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* HTML5 Canvas executive backdrop */}
      <BusinessPlanBackground />

      {/* Cyber spotlight scanner sweep line */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Synchronized status toast */}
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
        {entryStage !== "workspace" ? (
          <motion.div
            key="onboarding-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020205]/95 backdrop-blur-md overflow-hidden text-center select-none"
          >
            {/* Spotlight glows */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-purple/5 blur-[100px] top-1/4 left-1/3 animate-pulse" />
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] bottom-1/4 right-1/3 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

            <div className="max-w-md w-full relative z-10 flex flex-col items-center gap-6">
              
              {/* Projection Logo */}
              <div className="relative group cursor-pointer" onClick={handleStartBoardroom}>
                <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/25 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  {entryStage === "briefing" ? (
                    <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-accent-purple/5 to-accent-cyan/15 animate-spin [animation-duration:15s]" />
                  ) : (
                    <div className="absolute inset-0 bg-white/5 animate-pulse" />
                  )}
                  <FileText size={44} className="text-accent-cyan animate-pulse" />
                </div>
              </div>

              {entryStage === "briefing" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-4 text-center"
                >
                  <span className="text-[9.5px] font-bold text-accent-cyan uppercase tracking-widest font-mono px-3 py-1 bg-accent-cyan/15 border border-accent-cyan/20 rounded-full">
                    Executive Strategy Studio
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      AI Business Plan <span className="text-gradient-cyan-emerald font-black">Generator</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Collaborate with the Chief Strategy Officer AI to compile McKinsey-styled business plan templates mapping metrics resolved for <span className="text-white font-bold">{startup.name}</span>.
                    </p>
                  </div>

                  {/* Startup data logs */}
                  <div className="grid grid-cols-3 gap-2 w-full mt-2 font-mono text-[8.5px] text-slate-400 text-left">
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">HQ OFFICE</span>
                      <span className="text-white font-extrabold block mt-0.5">{profile.city}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">STAGE</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">{startup.stage}</span>
                    </div>
                    <div className="apple-glass p-3 bg-white/[0.01] border-white/5">
                      <span className="text-slate-500 block uppercase text-[6.5px]">INDUSTRY</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">{startup.industry}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartBoardroom}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-cyan via-amber-500 to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Enter Boardroom Command
                    <ArrowRight size={12} className="animate-pulse" />
                  </button>
                </motion.div>
              )}

              {entryStage === "lights_on" && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-2"
                >
                  <div className="w-8 h-8 rounded-full border border-white/20 border-t-accent-cyan animate-spin mx-auto" />
                  <span className="text-[10px] font-mono text-white font-black uppercase tracking-widest animate-pulse mt-2">
                    Activating Boardroom lights...
                  </span>
                </motion.div>
              )}

              {entryStage === "assembling" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full flex flex-col items-center gap-4"
                >
                  <div className="relative w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-cyan via-amber-500 to-accent-purple"
                      animate={{ width: `${assemblyProgress}%` }}
                    />
                  </div>

                  <div className="w-full bg-[#020205] border border-white/5 rounded-2xl p-4 font-mono text-[9px] font-bold text-left min-h-[120px] flex flex-col gap-2 relative overflow-hidden">
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1">
                      COMPILING DOCUMENT SECTIONS
                    </span>
                    <div className="flex flex-col gap-1 text-[8px] text-slate-500">
                      <div>SECTIONS COMPILED: {assemblyProgress / 10} / 12</div>
                      {assemblyProgress >= 30 && <div className="text-accent-cyan">✓ INDEXED COMPANY PURPOSE SUMMARY</div>}
                      {assemblyProgress >= 60 && <div className="text-amber-500">✓ COMPILED TAM SAM SOM MATRIX</div>}
                      {assemblyProgress >= 90 && <div className="text-accent-purple">✓ COMPLETED 3-YEAR CASH FLOW LEDGERS</div>}
                    </div>
                  </div>

                  <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest animate-pulse mt-1">
                    Generating business plan document ({assemblyProgress}%)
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
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Main dashboard panels container */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-4 md:p-6 flex flex-col gap-6 select-none">
                
                {/* Boardroom Header & AI CSO Orb */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: Orb & Title */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <StrategyOfficerOrb 
                      mode={orbMode} 
                      explanationText={advisorText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                        Executive Strategy Studio
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight uppercase">
                        AI Business Plan for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Consultant Framework: <span className="text-slate-200">McKinsey Strategy Sync</span> • Scope: <span className="text-white font-bold">12 Strategy Sections</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Boardroom Telemetries */}
                  <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-left">
                    
                    {/* Gauge 1: Business Health Score */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-amber-500" />
                      <div className="relative w-10 h-10 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                          <circle 
                            cx="20" cy="20" r="16" 
                            stroke="var(--accent-cyan)" strokeWidth="2.5" fill="transparent"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={(2 * Math.PI * 16) * (1 - healthScore / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                          {healthScore}%
                        </span>
                      </div>
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Business Health</span>
                        <span className="text-[9px] font-bold text-white block mt-0.5">Robust Scale</span>
                      </div>
                    </div>

                    {/* Gauge 2: Investor Confidence */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-500 to-accent-purple" />
                      <div className="relative w-10 h-10 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                          <circle 
                            cx="20" cy="20" r="16" 
                            stroke="var(--accent-purple)" strokeWidth="2.5" fill="transparent"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={(2 * Math.PI * 16) * (1 - investorScore / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                          {investorScore}%
                        </span>
                      </div>
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">VC Readiness</span>
                        <span className="text-[9px] font-bold text-white block mt-0.5">High Match</span>
                      </div>
                    </div>

                    {/* Gauge 3: Execution readiness */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                      <div className="relative w-10 h-10 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                          <circle 
                            cx="20" cy="20" r="16" 
                            stroke="var(--color-accent-emerald)" strokeWidth="2.5" fill="transparent"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={(2 * Math.PI * 16) * (1 - executionScore / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                          {executionScore}%
                        </span>
                      </div>
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Execution Score</span>
                        <span className="text-[9px] font-bold text-white block mt-0.5">Ready to Build</span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Workspace Header Actions */}
                <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                      {[
                        { id: "copilot", label: "AI Co-pilot", icon: Brain },
                        { id: "financials", label: "Financial Engine", icon: Sliders },
                        { id: "compliance", label: "Compliance Center", icon: ShieldCheck }
                      ].map((tab) => {
                        const isActive = rightTab === tab.id;
                        const IconComp = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setRightTab(tab.id as any)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                              isActive
                                ? "bg-white/10 text-white shadow-md border border-white/10"
                                : "text-slate-500 hover:text-slate-300 border border-transparent"
                            }`}
                          >
                            <IconComp size={13} className={isActive ? "text-accent-cyan animate-pulse" : ""} />
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                    <Clock size={11} className="text-accent-cyan animate-spin [animation-duration:15s]" />
                    <span>AUTOSAVE SYNC SECURE • VEKTOR AI STRATEGY</span>
                  </div>
                </div>

                {/* Three Panel core layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* PANEL 1: Business Plan Sections (Left, col-span-3) */}
                  <div className="lg:col-span-3 flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 bg-[#030308]/40 border border-white/5 p-4 rounded-3xl hide-scrollbar pointer-events-auto">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                        Document Sections
                      </span>
                      <span className="text-[8px] font-mono text-slate-600 font-bold uppercase">
                        {sections.length} PARTS
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {sections.map((sec) => {
                        const isSelected = sec.id === activeSectionId;
                        const isBookmarked = bookmarks.includes(sec.id);
                        return (
                          <div
                            key={sec.id}
                            onClick={() => setActiveSectionId(sec.id)}
                            className={`apple-glass p-3 rounded-2xl border text-left flex items-start gap-3 relative transition-all duration-300 cursor-pointer group ${
                              isSelected 
                                ? "bg-[#090918]/85 border-white/20 shadow-[0_0_15px_rgba(245,158,11,0.06)]" 
                                : "bg-[#05050f]/60 border-white/5 hover:border-white/10"
                            }`}
                          >
                            <div className="flex-1 min-w-0">
                              <span className="text-[6.5px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                {sec.category}
                              </span>
                              <h4 className="text-[10px] font-black font-mono uppercase tracking-wider text-white truncate mt-0.5 group-hover:text-accent-cyan transition-colors">
                                {sec.name}
                              </h4>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {isBookmarked && (
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                              )}
                              <span className={`px-1 rounded-[3px] text-[6.5px] font-mono border ${
                                sec.status === "Approved" ? "text-accent-emerald bg-accent-emerald/5 border-accent-emerald/20" :
                                sec.status === "Reviewed" ? "text-accent-cyan bg-accent-cyan/5 border-accent-cyan/20" :
                                "text-accent-purple bg-accent-purple/5 border-accent-purple/20"
                              }`}>
                                {sec.status}
                              </span>
                            </div>

                            {isSelected && (
                              <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-accent-cyan" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* PANEL 2: Interactive Document Workspace (Center, col-span-6) */}
                  <div className="lg:col-span-6 flex flex-col gap-4 pointer-events-auto text-left">
                    
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                        Interactive Strategy Board
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleBookmark(activeSection.id)}
                          className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[8px] font-black uppercase rounded transition-all cursor-pointer"
                        >
                          {bookmarks.includes(activeSection.id) ? "Bookmarked" : "Bookmark"}
                        </button>
                        <button
                          onClick={() => handleOpenEdit(activeSection)}
                          className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[8px] font-black uppercase rounded transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 size={9} /> Edit Section
                        </button>
                      </div>
                    </div>

                    {/* Interactive document page paper display */}
                    <div className="apple-glass bg-[#060611]/85 border border-white/10 p-8 rounded-3xl min-h-[420px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
                      
                      {/* Blueprint Grid layout */}
                      <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.02] pointer-events-none" />

                      <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                          {/* Top page metadata header */}
                          <div className="flex justify-between items-center border-b border-white/5 pb-3.5 mb-6 text-[8.5px] font-mono text-slate-500">
                            <span>VEKTOR.AI EXECUTIVE BLUEPRINT</span>
                            <span>SECTION: {activeSection.category.toUpperCase()}</span>
                          </div>

                          <span className="text-[7.5px] font-mono text-accent-cyan uppercase font-bold tracking-widest">
                            {activeSection.name.toUpperCase()}
                          </span>
                          <h2 className="text-base md:text-xl font-mono text-white uppercase tracking-wider mt-1.5 border-b border-white/5 pb-2">
                            {activeSection.title}
                          </h2>

                          <p className="text-[10px] md:text-xs text-slate-300 font-mono mt-4 leading-relaxed whitespace-pre-line">
                            {activeSection.content}
                          </p>

                          {/* Dynamic visual diagram overlays for PESTLE analysis */}
                          {activeSection.id === "sec_pestle" && (
                            <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-white/5">
                              <span className="text-[8px] font-mono text-slate-500 uppercase font-black">
                                PESTLE Environmental Node Selector (Hover to inspect)
                              </span>
                              <div className="grid grid-cols-6 gap-2">
                                {pestleNodes.map((p) => (
                                  <div
                                    key={p.id}
                                    onMouseEnter={() => setActivePestleNode(p.id)}
                                    onMouseLeave={() => setActivePestleNode(null)}
                                    className={`p-2 rounded-xl border text-center transition-all cursor-crosshair font-mono font-black text-[10px] ${p.color} bg-opacity-10 border-opacity-20 hover:bg-opacity-20 hover:border-opacity-40`}
                                  >
                                    {p.id}
                                  </div>
                                ))}
                              </div>
                              <AnimatePresence>
                                {activePestleNode && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                    className="p-3 bg-white/[0.02] border border-white/10 rounded-xl font-mono text-[9px] text-slate-300"
                                  >
                                    <span className="text-white font-bold uppercase mr-1.5">
                                      {pestleNodes.find(p => p.id === activePestleNode)?.name}:
                                    </span>
                                    {pestleNodes.find(p => p.id === activePestleNode)?.desc}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          )}

                          {/* SWOT analysis matrices layout */}
                          {activeSection.id === "sec_swot" && (
                            <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/5 font-mono text-[8.5px]">
                              <div className="p-3 bg-accent-cyan/5 border border-accent-cyan/15 rounded-xl">
                                <span className="text-accent-cyan font-bold block mb-1">STRENGTHS (S)</span>
                                <p className="text-slate-400">Continuous code auditing checks validate active compliance structures.</p>
                              </div>
                              <div className="p-3 bg-accent-purple/5 border border-accent-purple/15 rounded-xl">
                                <span className="text-accent-purple font-bold block mb-1">WEAKNESSES (W)</span>
                                <p className="text-slate-400">Seed stage dependency requires fast product release cycles.</p>
                              </div>
                              <div className="p-3 bg-accent-emerald/5 border border-accent-emerald/15 rounded-xl">
                                <span className="text-accent-emerald font-bold block mb-1">OPPORTUNITIES (O)</span>
                                <p className="text-slate-400">Singapore MAS Sandbox grants allocation matches sandbox criteria.</p>
                              </div>
                              <div className="p-3 bg-red-500/5 border border-red-500/15 rounded-xl">
                                <span className="text-red-400 font-bold block mb-1">THREATS (T)</span>
                                <p className="text-slate-400">Competitors integrating standard static database checkers.</p>
                              </div>
                            </div>
                          )}

                          {/* Dynamic revenue forecast SVG charts */}
                          {activeSection.category === "Financials" && (
                            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-3 font-mono text-[8.5px]">
                              <span className="text-slate-500 uppercase font-black">
                                Live Financial Projection Charts
                              </span>
                              <div className="flex gap-4 items-end justify-between h-24 pt-4 border-b border-white/5 px-4 bg-white/[0.01] rounded-2xl border border-white/5 relative">
                                <div className="absolute left-2.5 top-2 text-[7px] text-slate-600">ARR IN USD</div>
                                <div className="flex flex-col items-center flex-1">
                                  <div className="w-8 bg-accent-cyan/80 rounded-t" style={{ height: `${30 * (projectedYear1Arr / 500000)}px` }} />
                                  <span className="text-[7.5px] text-white mt-1.5">Yr 1</span>
                                </div>
                                <div className="flex flex-col items-center flex-1">
                                  <div className="w-8 bg-accent-purple/80 rounded-t" style={{ height: `${30 * (projectedYear1Arr * 3.5 / 500000)}px` }} />
                                  <span className="text-[7.5px] text-white mt-1.5">Yr 2</span>
                                </div>
                                <div className="flex flex-col items-center flex-1">
                                  <div className="w-8 bg-accent-emerald/80 rounded-t" style={{ height: `${30 * (projectedYear1Arr * 10 / 500000)}px` }} />
                                  <span className="text-[7.5px] text-white mt-1.5">Yr 3</span>
                                </div>
                              </div>
                            </div>
                          )}

                        </div>

                        {/* Page footer */}
                        <div className="flex justify-between items-center border-t border-white/5 pt-4 text-[7.5px] font-mono text-slate-500 mt-6 relative z-10">
                          <span>VEKTOR.AI CORP SECURE</span>
                          <span>CONFIDENTIAL • INTERNAL REVIEW</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* PANEL 3: Right Sidebar Tab controls (Right, col-span-3) */}
                  <div className="lg:col-span-3 flex flex-col gap-5 pointer-events-auto text-left">
                    
                    {/* Tab 1: AI Copilot Strategy tools */}
                    {rightTab === "copilot" && (
                      <motion.div
                        key="copilot-panel"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col gap-5"
                      >
                        {/* comments feed */}
                        <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[200px]">
                          <div>
                            <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-2">
                              Section Comments
                            </h3>
                            
                            <div className="flex flex-col gap-2 overflow-y-auto max-h-[120px] scrollbar-none pr-1">
                              {(comments[activeSection.id] || []).map((c, idx) => (
                                <div key={idx} className="bg-white/[0.02] border border-white/5 p-2 rounded-xl text-[8.5px] font-mono text-slate-300">
                                  {c}
                                </div>
                              ))}
                              {(!comments[activeSection.id] || comments[activeSection.id].length === 0) && (
                                <div className="text-[8px] text-slate-600 font-mono text-center py-4">
                                  No review comments logged for this strategy part.
                                </div>
                              )}
                            </div>
                          </div>

                          <form onSubmit={handleAddComment} className="flex gap-1.5 mt-3 border-t border-white/5 pt-2">
                            <input
                              type="text"
                              placeholder="Add review comment..."
                              value={newCommentText}
                              onChange={(e) => setNewCommentText(e.target.value)}
                              className="flex-1 px-2.5 py-1.5 text-[8.5px] bg-[#020205] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/45 font-mono"
                            />
                            <button
                              type="submit"
                              className="px-2 bg-white text-black font-mono text-[8px] font-black uppercase rounded-xl hover:bg-slate-200 transition-all cursor-pointer"
                            >
                              Post
                            </button>
                          </form>
                        </div>

                        {/* Export Document options */}
                        <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5">
                          <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                            Document Exports
                          </h3>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => handleExport("DOCX")}
                              className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Download size={10} /> DOCX format
                            </button>
                            <button
                              onClick={() => handleExport("PDF")}
                              className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Download size={10} /> PDF document
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 2: Financial Engine Simulation Sliders */}
                    {rightTab === "financials" && (
                      <motion.div
                        key="financials-panel"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 flex flex-col gap-4"
                      >
                        <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2">
                          Interactive Financials
                        </h3>

                        {/* Slider 1: CAC */}
                        <div className="font-mono text-[8.5px]">
                          <div className="flex justify-between text-slate-400 uppercase font-black">
                            <span>Acquisition (CAC)</span>
                            <span className="text-white">${cacBudget.toLocaleString()}/mo</span>
                          </div>
                          <input
                            type="range"
                            min="1000"
                            max="50000"
                            step="1000"
                            value={cacBudget}
                            onChange={(e) => setCacBudget(Number(e.target.value))}
                            className="w-full accent-accent-cyan mt-1 cursor-pointer"
                          />
                        </div>

                        {/* Slider 2: Pricing */}
                        <div className="font-mono text-[8.5px]">
                          <div className="flex justify-between text-slate-400 uppercase font-black">
                            <span>Product Unit Pricing</span>
                            <span className="text-white">${unitPricing.toLocaleString()}/mo</span>
                          </div>
                          <input
                            type="range"
                            min="100"
                            max="5000"
                            step="100"
                            value={unitPricing}
                            onChange={(e) => setUnitPricing(Number(e.target.value))}
                            className="w-full accent-accent-purple mt-1 cursor-pointer"
                          />
                        </div>

                        {/* Slider 3: Target Hires */}
                        <div className="font-mono text-[8.5px]">
                          <div className="flex justify-between text-slate-400 uppercase font-black">
                            <span>Engineering Staff</span>
                            <span className="text-white">{targetHires} Hires</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="20"
                            value={targetHires}
                            onChange={(e) => setTargetHires(Number(e.target.value))}
                            className="w-full accent-accent-emerald mt-1 cursor-pointer"
                          />
                        </div>

                        {/* Slider 4: Seed round target */}
                        <div className="font-mono text-[8.5px]">
                          <div className="flex justify-between text-slate-400 uppercase font-black">
                            <span>SAFE Seed Funding Ask</span>
                            <span className="text-white">${(targetSAFE / 1000000).toFixed(1)}M</span>
                          </div>
                          <input
                            type="range"
                            min="500000"
                            max="5000000"
                            step="100000"
                            value={targetSAFE}
                            onChange={(e) => setTargetSAFE(Number(e.target.value))}
                            className="w-full accent-amber-500 mt-1 cursor-pointer"
                          />
                        </div>

                        {/* Simulation outputs */}
                        <div className="border-t border-white/5 pt-3 mt-1 flex flex-col gap-2 font-mono text-[8px] text-slate-400">
                          <div className="flex justify-between">
                            <span>Projected Runway:</span>
                            <span className="text-white font-extrabold">{calculatedRunway} Months</span>
                          </div>
                          <div className="flex justify-between">
                            <span>LTV : CAC Ratio:</span>
                            <span className="text-accent-emerald font-extrabold">~ {calculatedLtvCac} : 1</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Project Yr 1 ARR:</span>
                            <span className="text-accent-cyan font-extrabold">${projectedYear1Arr.toLocaleString()}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 3: Strategy Compliance Center checklists */}
                    {rightTab === "compliance" && (
                      <motion.div
                        key="compliance-panel"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 flex flex-col gap-4 text-slate-400"
                      >
                        <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2">
                          Compliance Auditor
                        </h3>

                        <div className="flex flex-col gap-3 font-mono text-[9px]">
                          <div className="flex items-center gap-2">
                            <span className="text-accent-emerald font-bold shrink-0">✔</span>
                            <span>Executive Summary length satisfy</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-accent-emerald font-bold shrink-0">✔</span>
                            <span>Delaware Sandbox compliance cited</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-accent-emerald font-bold shrink-0">✔</span>
                            <span>Seed SAFE Note dilation ledger resolved</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-accent-purple font-bold shrink-0">●</span>
                            <span>Hiring plan engineering counts align</span>
                          </div>
                        </div>

                        <div className="border-t border-white/5 pt-3 mt-1 flex gap-2 items-start font-mono text-[8.5px]">
                          <Info size={11} className="text-accent-cyan shrink-0 mt-0.5" />
                          <p className="leading-relaxed text-[8px]">
                            AI explanation: All regulatory checks satisfy criteria for the Delaware sandbox startup registry models.
                          </p>
                        </div>
                      </motion.div>
                    )}

                  </div>

                </div>

                {/* Primary CTA Footer redirect to Module 14 (Founder Workspace Dashboard) */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Plan finalized. Ready to launch dashboard ops?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2 max-w-md text-center leading-relaxed font-semibold">
                    Engage Mission Control workspace to track active code repositories, check legal statuses, and coordinate warm introductions.
                  </p>

                  <button
                    onClick={() => router.push("/dashboard")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-cyan via-amber-500 to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Open Founder Workspace
                    <ArrowRight size={12} className="animate-pulse" />
                  </button>
                </div>

              </div>
            </main>

            {/* Paragraph editing drawer/modal */}
            <AnimatePresence>
              {editingSection && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm pointer-events-auto">
                  <div className="absolute inset-0" onClick={() => setEditingSection(null)} />
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-lg apple-glass bg-[#080816] border border-white/10 p-6 rounded-3xl relative z-10 flex flex-col gap-4 text-left font-mono"
                  >
                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                      <span className="text-[10px] font-black text-accent-cyan uppercase">
                        Edit: {editingSection.name}
                      </span>
                      <button
                        onClick={() => setEditingSection(null)}
                        className="p-1 rounded bg-white/5 text-slate-400 hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div>
                        <label className="text-[8px] text-slate-500 block mb-1">SECTION TITLE</label>
                        <span className="text-[10px] text-white font-bold">{editingSection.title}</span>
                      </div>

                      <div>
                        <label className="text-[8px] text-slate-500 block mb-1">PARAGRAPH CONTENT</label>
                        <textarea
                          value={editContentText}
                          onChange={(e) => setEditContentText(e.target.value)}
                          className="w-full px-3 py-2 text-[10px] bg-[#020205] border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-cyan/45 resize-none h-40 leading-relaxed font-mono"
                        />
                      </div>
                    </div>

                    {/* AI Rewrite controls */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[8px] text-slate-500 block uppercase">AI Strategy Assistant rewrite presets:</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleAiRewrite("expand")}
                          className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[8px] uppercase rounded-lg transition-all cursor-pointer"
                        >
                          Expand
                        </button>
                        <button
                          onClick={() => handleAiRewrite("shorten")}
                          className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[8px] uppercase rounded-lg transition-all cursor-pointer"
                        >
                          Shorten
                        </button>
                        <button
                          onClick={() => handleAiRewrite("formalize")}
                          className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[8px] uppercase rounded-lg transition-all cursor-pointer"
                        >
                          Formalize
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-white/5">
                      <button
                        onClick={() => setEditingSection(null)}
                        className="px-4 py-2 bg-white/5 border border-white/10 text-slate-400 font-black text-[9px] uppercase rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveEdit}
                        className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-black text-[9px] uppercase rounded-xl hover:brightness-110 shadow-md transition-all cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
