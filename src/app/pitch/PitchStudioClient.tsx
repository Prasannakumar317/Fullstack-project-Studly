"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Presentation, ChevronLeft, ChevronRight, X, 
  ChevronUp, ChevronDown, Download, Play, Pause, Clock, 
  Activity, Edit2, ArrowRight
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import PitchStudioBackground from "@/components/effects/PitchStudioBackground";
import PresentationOrb, { PresentationOrbState } from "@/components/effects/PresentationOrb";

export interface SlideItem {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  metrics?: { label: string; value: string }[];
  status: "Draft" | "AI-Generated" | "Reviewed" | "Approved";
  commentsCount: number;
}

export type ThemeName = 
  | "visionos" 
  | "neodark" 
  | "minimal" 
  | "neon" 
  | "corporate" 
  | "cyber" 
  | "aurora" 
  | "liquid";

interface PitchStudioClientProps {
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

export default function PitchStudioClient({ user, profile, startup }: PitchStudioClientProps) {
  const router = useRouter();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Onboarding Entry animation stages: "briefing" | "lights_on" | "assembling" | "workspace"
  const [entryStage, setEntryStage] = useState<"briefing" | "lights_on" | "assembling" | "workspace">("briefing");
  const [assemblyProgress, setAssemblyProgress] = useState(0);

  // Active theme selection
  const [activeTheme, setActiveTheme] = useState<ThemeName>("visionos");

  // Presentation Mode toggle
  const [isPlaying, setIsPlaying] = useState(false);
  const [presenterNotesOpen, setPresenterNotesOpen] = useState(true);
  const [laserPointerActive, setLaserPointerActive] = useState(false);
  const [laserCoords, setLaserCoords] = useState({ x: 0, y: 0 });
  const [presentationTimer, setPresentationTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Selected slide navigation
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Text editor drawer
  const [editingSlide, setEditingSlide] = useState<SlideItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubtitle, setEditSubtitle] = useState("");
  const [editBulletsText, setEditBulletsText] = useState("");

  // Comments database
  const [comments, setComments] = useState<Record<string, string[]>>({
    slide_cover: ["First draft updated by AI presentation rules engine.", "Looking clean, let's verify color contrasts."],
    slide_problem: ["SAFE notes metrics can check Delaware validation thresholds.", "Suggest adding industry benchmarks."],
  });
  const [newCommentText, setNewCommentText] = useState("");

  // Slide list database
  const [slides, setSlides] = useState<SlideItem[]>([
    { id: "slide_cover", type: "Cover", title: "VEKTOR AI", subtitle: "Autonomous regulatory compliance agents for fintech API frameworks.", metrics: [{ label: "PRESENTER", value: "Sarah Jenkins, CEO" }], status: "AI-Generated", commentsCount: 2 },
    { id: "slide_problem", type: "Problem", title: "The Sandbox bottleneck", bullets: ["Fintech developers spend 4-6 months clearing regulatory audits.", "Traditional manual compliance consulting is slow and cost-prohibitive.", "Small code commits can silently breach active banking licenses."], status: "AI-Generated", commentsCount: 1 },
    { id: "slide_solution", type: "Solution", title: "Real-time Compliance agents", bullets: ["Autonomous nodes continuously check database schemas and code commits.", "Exemptions matching automatically routes sandbox regulatory filings.", "No-code admin screens mapping Delaware compliance parameters."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_market", type: "Market Opportunity", title: "Unlocking Financial Innovation", metrics: [{ label: "SOM (Obtainable)", value: "$1.2 Billion" }, { label: "SAM (Serviceable)", value: "$8.5 Billion" }, { label: "TAM (Total)", value: "$45.0 Billion" }], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_product", type: "Product Mockup", title: "Interactive Compliance Monitor", bullets: ["Visual pipeline mapping regulatory failures.", "Typewriter telemetry showing active compliance verification checks.", "One-click Delaware certification generation."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_technology", type: "Technology Stack", title: "Decentralized Audit Network", bullets: ["Distributed Ledger node caching architecture.", "AES-256 wrapping with pre-approved banking partner gateways.", "Neural schema matching engines mapping regulatory frameworks."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_business", type: "Business Model", title: "Subscription API Billing", metrics: [{ label: "STARTER", value: "$499/mo" }, { label: "PROFESSIONAL", value: "$1,999/mo" }, { label: "ENTERPRISE", value: "Volume Custom" }], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_competition", type: "Competition Matrix", title: "Vektor AI Market Position", bullets: ["High Automation & Regulatory Coverage compared to manual advisors.", "Real-time auditing beats snapshot security scanners.", "Ring-fenced escrow integrations prevent liability exposure."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_gtm", type: "Go-To-Market", title: "GTM Funnel Scaling", bullets: ["Leverage Delaware sandbox compliance resources to drive inbound SEO.", "Host developer API hackathons with sandbox testing grants.", "Direct integration partnerships with regional partner banks."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_traction", type: "Traction & Growth", title: "Current API Velocity", metrics: [{ label: "DAILY REQUESTS", value: "150k calls" }, { label: "BETA STARTUPS", value: "14 Enrolled" }, { label: "ARR FORECAST", value: "$320k ARR" }], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_roadmap", type: "Development Roadmap", title: "Timeline Milestones", bullets: ["Q1: Core Parser Engine V1 launch", "Q2: Delaware Compliance sandbox API integrations", "Q3: MAS Singapore Sandbox sandbox certificates", "Q4: Series Seed Venture Round funding"], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_financial", type: "Financial Projections", title: "3-Year ARR Forecast", metrics: [{ label: "YEAR 1 ARR", value: "$850,000" }, { label: "YEAR 2 ARR", value: "$3,400,000" }, { label: "YEAR 3 ARR", value: "$12,800,000" }], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_ask", type: "Funding Request", title: "SAFE Note Seed Allocation", metrics: [{ label: "ROUND TARGET", value: "$1,500,000" }, { label: "VALUATION CAP", value: "$12M Post" }, { label: "RUNWAY EXPECTED", value: "18 Months" }], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_team", type: "Key Leadership", title: "Founding Team Profiles", bullets: ["Sarah Jenkins, CEO: Ex-Stripe Regulatory Audits Lead.", "Dr. Aris Thorne, CTO: PhD in Distributed Cryptographic Ledgers.", "Apex Advisors: Partnering bank compliance consultants."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_vision", type: "Strategic Vision", title: "Compliance as Code", bullets: ["To become the decentralized compliance layer for global internet finance.", "Eliminating manual audits through automated schema validation loops."], status: "AI-Generated", commentsCount: 0 },
    { id: "slide_thankyou", type: "Next Steps", title: "Deploy Compliance Nodes", subtitle: "Join Vektor AI in securing financial innovation.", metrics: [{ label: "PORTAL URL", value: "vektor.ai" }, { label: "CONTACT", value: "sarah@vektor.ai" }], status: "AI-Generated", commentsCount: 0 }
  ]);

  // AI Review Scores state
  const [pitchScores, setPitchScores] = useState({
    overall: 88,
    design: 85,
    storytelling: 90,
    confidence: 89
  });

  // AI Advisor dialogue
  const [advisorText, setAdvisorText] = useState("Standing by to project holographic presentation layers...");
  const [orbState, setOrbState] = useState<PresentationOrbState>("idle");

  // Presentation Mode Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && timerRunning) {
      interval = setInterval(() => {
        setPresentationTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timerRunning]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Entry sequence activation
  const handleActivateStudio = () => {
    setEntryStage("lights_on");
    setOrbState("designing");
    setAdvisorText("Turning on studio lights. Calibrating canvas projection nodes...");
    
    // Lights-on flash, then assembly
    setTimeout(() => {
      setEntryStage("assembling");
      triggerToast("Assembling blank presentation slide grids...");

      // Increment progress bar
      let prog = 0;
      const timer = setInterval(() => {
        prog += 10;
        setAssemblyProgress(prog);
        if (prog >= 100) {
          clearInterval(timer);
          
          // Generate first slide live
          setOrbState("writing");
          setAdvisorText("Generating first cover slide from Vektor AI platform schema profiles...");
          
          setTimeout(() => {
            setEntryStage("workspace");
            setOrbState("idle");
            setAdvisorText("Holographic pitch deck studio assembled. Select slides to modify headers and coordinate design layers.");
            triggerToast("Studio Workspace Active!");
          }, 800);
        }
      }, 120);
    }, 600);
  };

  // Slide navigation
  const handleSelectSlide = (idx: number) => {
    setActiveSlideIndex(idx);
    setOrbState("reviewing");
    setAdvisorText(`Reviewing Slide ${idx + 1} (${slides[idx].type}). Re-computing layout and copy quality metrics.`);
  };

  // Move slide reorder
  const handleMoveSlide = (idx: number, dir: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    if (dir === "up" && idx === 0) return;
    if (dir === "down" && idx === slides.length - 1) return;

    const newSlides = [...slides];
    const targetIdx = dir === "up" ? idx - 1 : idx + 1;
    const temp = newSlides[idx];
    newSlides[idx] = newSlides[targetIdx];
    newSlides[targetIdx] = temp;
    setSlides(newSlides);
    setActiveSlideIndex(targetIdx);
    setOrbState("designing");
    setAdvisorText(`Re-indexing presentation flow sequence. Slide "${temp.type}" shifted.`);
    triggerToast("Slide order updated.");
  };

  // Open inline edit slide panel
  const handleOpenEdit = (slide: SlideItem) => {
    setEditingSlide(slide);
    setEditTitle(slide.title);
    setEditSubtitle(slide.subtitle || "");
    setEditBulletsText((slide.bullets || []).join("\n"));
    setOrbState("writing");
    setAdvisorText(`Modifying content nodes for slide: ${slide.type}. Standing by to write adjustments.`);
  };

  const handleSaveEdit = () => {
    if (!editingSlide) return;

    const updatedSlides = slides.map(s => {
      if (s.id === editingSlide.id) {
        return {
          ...s,
          title: editTitle,
          subtitle: editSubtitle || undefined,
          bullets: editBulletsText.trim() ? editBulletsText.split("\n") : undefined,
          status: "Reviewed" as const
        };
      }
      return s;
    });

    setSlides(updatedSlides);
    setEditingSlide(null);
    setOrbState("improving");
    setAdvisorText("Serializing slide edits. Re-evaluating storytelling score indices.");
    
    // Recalculate AI score slightly
    setPitchScores(prev => ({
      ...prev,
      overall: Math.min(prev.overall + 1, 98),
      storytelling: Math.min(prev.storytelling + 1, 99)
    }));

    triggerToast("Slide edits saved!");
  };

  // Add comments
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const currentSlide = slides[activeSlideIndex];
    const currentList = comments[currentSlide.id] || [];
    const updatedComments = {
      ...comments,
      [currentSlide.id]: [...currentList, `Founder: ${newCommentText}`]
    };
    
    setComments(updatedComments);
    setNewCommentText("");

    // Update count in slides
    setSlides(prev => prev.map(s => {
      if (s.id === currentSlide.id) {
        return { ...s, commentsCount: s.commentsCount + 1 };
      }
      return s;
    }));

    setOrbState("explaining");
    setAdvisorText("Documenting comment nodes in session logs. Review triggers sent to co-founders.");
    triggerToast("Comment logged.");
  };

  // Launch presentation mode
  const handleLaunchPresentation = () => {
    setIsPlaying(true);
    setTimerRunning(true);
    setOrbState("designing");
    setAdvisorText("Projecting fullscreen presentation layout. Mouse movement acts as the laser pointer.");
    triggerToast("Presentation Mode Live");
  };

  const handleClosePresentation = () => {
    setIsPlaying(false);
    setTimerRunning(false);
    setPresentationTimer(0);
    setOrbState("idle");
    setAdvisorText("Fullscreen projection closed. Re-entering editing workspace.");
  };

  // Laser Pointer tracking
  const handleLaserMove = (e: React.MouseEvent) => {
    if (laserPointerActive) {
      setLaserCoords({ x: e.clientX, y: e.clientY });
    }
  };

  // Mock export downloads
  const handleExport = (format: string) => {
    setOrbState("reviewing");
    setAdvisorText(`Serializing slide vector nodes to ${format} file layouts. Export sequence initiated...`);
    triggerToast(`Exporting ${format} package...`);
    
    setTimeout(() => {
      const element = document.createElement("a");
      const codeData = `STUDLYF Pitch Deck Export for: ${startup.name}\nTheme: ${activeTheme}\nSlides Count: ${slides.length}\n`;
      const file = new Blob([codeData], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = `${startup.name.replace(/\s+/g, "_")}_PitchDeck.${format === "PDF" ? "pdf" : format === "PowerPoint" ? "pptx" : "html"}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      setOrbState("celebrating");
      setAdvisorText("Export finished! Slide sheets written successfully. Check your browser download log.");
      triggerToast("Export completed successfully.");
    }, 1200);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const activeSlide = slides[activeSlideIndex];

  // Get dynamic CSS styles based on selected one-click theme
  const getThemeClass = (theme: ThemeName) => {
    switch (theme) {
      case "neodark":
        return "bg-black text-[#f8fafc] border border-white/5 font-mono shadow-[0_0_15px_rgba(255,255,255,0.02)]";
      case "minimal":
        return "bg-[#111116] text-[#e2e8f0] border border-[#222227] font-sans shadow-none";
      case "neon":
        return "bg-[#060a12] text-white border border-[#ff007f]/20 font-mono shadow-[0_0_20px_rgba(255,0,127,0.1)]";
      case "corporate":
        return "bg-[#0f172a] text-white border border-[#ca8a04]/20 font-sans shadow-[0_4px_20px_rgba(202,138,4,0.05)]";
      case "cyber":
        return "bg-[#030612] text-[#38bdf8] border border-[#0284c7]/35 font-mono shadow-[0_0_25px_rgba(2,132,199,0.15)]";
      case "aurora":
        return "bg-gradient-to-br from-[#0c051a] via-[#020205] to-[#041a1a] text-white border border-white/10 font-sans shadow-lg";
      case "liquid":
        return "bg-[#06060f]/90 text-slate-100 border border-white/15 shadow-[inset_0_1px_3px_rgba(255,255,255,0.15)] backdrop-blur-md";
      case "visionos":
      default:
        return "apple-glass text-[#f8fafc] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]";
    }
  };

  // Get text color themes
  const getHeaderColor = (theme: ThemeName) => {
    switch (theme) {
      case "neodark": return "text-white";
      case "neon": return "text-[#ff007f] font-bold text-shadow-[0_0_8px_#ff007f]";
      case "cyber": return "text-[#38bdf8] font-bold text-shadow-[0_0_8px_#38bdf8]";
      case "corporate": return "text-[#eab308]";
      case "aurora": return "bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 font-extrabold";
      case "visionos":
      default:
        return "text-gradient-cyan-emerald font-black";
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Immersive Studio Canvas background underlay */}
      <PitchStudioBackground />

      {/* Cyber spotlight sweep laser overlay */}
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
        {entryStage !== "workspace" && !isPlaying ? (
          <motion.div
            key="onboarding-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#020205]/95 backdrop-blur-md overflow-hidden text-center select-none"
          >
            {/* Ambient glows */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-purple/5 blur-[100px] top-1/4 left-1/3 animate-pulse" />
            <div className="absolute w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] bottom-1/4 right-1/3 animate-pulse" />
            <div className="blueprint-grid-pattern absolute inset-0 opacity-10" />

            <div className="max-w-md w-full relative z-10 flex flex-col items-center gap-6">
              
              {/* Spinning projection orb */}
              <div className="relative group cursor-pointer" onClick={handleActivateStudio}>
                <div className="absolute inset-0 bg-accent-purple/15 rounded-full blur-xl group-hover:bg-accent-purple/30 transition-all duration-300 animate-pulse" />
                <div className="w-40 h-40 rounded-full border border-white/5 bg-[#05050f]/80 flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  {entryStage === "briefing" ? (
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-accent-cyan/5 to-accent-emerald/15 animate-spin [animation-duration:15s]" />
                  ) : (
                    <div className="absolute inset-0 bg-white/5 animate-pulse" />
                  )}
                  <Presentation size={44} className="text-accent-cyan animate-pulse" />
                </div>
              </div>

              {entryStage === "briefing" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-4 text-center"
                >
                  <span className="text-[9.5px] font-bold text-accent-cyan uppercase tracking-widest font-mono px-3 py-1 bg-accent-cyan/15 border border-accent-cyan/20 rounded-full">
                    Pitch Deck Studio Entrance
                  </span>

                  <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      Investor Presentation <span className="text-gradient-cyan-emerald font-black">Studio</span>
                    </h2>
                    <p className="text-[10px] text-slate-400 mt-2 max-w-sm leading-relaxed font-semibold">
                      Collaborate with the AI Presentation Director to generate a 16-slide, VC-ready presentation deck using metrics tracked for <span className="text-white font-bold">{startup.name}</span>.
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
                      <span className="text-slate-500 block uppercase text-[6.5px]">HQ</span>
                      <span className="text-accent-purple font-extrabold block mt-0.5 truncate">{profile.city}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleActivateStudio}
                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Activate Presentation Studio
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
                    Calibrating Studio Spotlights...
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
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-cyan to-accent-purple"
                      animate={{ width: `${assemblyProgress}%` }}
                    />
                  </div>

                  {/* Log panel */}
                  <div className="w-full bg-[#020205] border border-white/5 rounded-2xl p-4 font-mono text-[9px] font-bold text-left min-h-[120px] flex flex-col gap-2 relative overflow-hidden">
                    <span className="text-slate-500 block text-[7px] uppercase tracking-widest border-b border-white/5 pb-1 mb-1">
                      COMPILING CANVAS GRIDS
                    </span>
                    <div className="flex flex-col gap-1 text-[8px] text-slate-500">
                      <div>SLIDES LOADED: {assemblyProgress / 10} / 16</div>
                      {assemblyProgress >= 30 && <div className="text-accent-cyan">✓ CREATED COVER COMPLIANCE SLIDE</div>}
                      {assemblyProgress >= 60 && <div className="text-accent-purple">✓ CONSTRUCTED REVENUE TAM MATRIX</div>}
                      {assemblyProgress >= 90 && <div className="text-accent-emerald">✓ COMPILED ADVISORY ROADMAP</div>}
                    </div>
                  </div>

                  <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest animate-pulse mt-1">
                    Generating pitch slides ({assemblyProgress}%)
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
            {/* Top Navigation bars */}
            <Sidebar />
            <Topbar
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              startupName={startup.name}
            />
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />

            {/* Main three-panel viewport workspace */}
            <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
              <div className="max-w-[1550px] mx-auto p-4 md:p-6 flex flex-col gap-6 select-none">
                
                {/* Heading & Presentation Orb Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: AI Orb and title */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <PresentationOrb 
                      mode={orbState} 
                      explanationText={advisorText}
                    />
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                        Holographic Slide Studio
                      </span>
                      <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight uppercase">
                        AI Pitch Deck for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                      </h1>
                      <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                        Advisory Engine: <span className="text-slate-200">VC Pitch Rules Sync</span> • Target: <span className="text-white font-bold">16 Slides</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Pitch Quality telemetries */}
                  <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-left">
                    
                    {/* Overall Score dial */}
                    <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-purple" />
                      <div className="relative w-10 h-10 shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                          <circle 
                            cx="20" cy="20" r="16" 
                            stroke="var(--accent-cyan)" strokeWidth="2.5" fill="transparent"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={(2 * Math.PI * 16) * (1 - pitchScores.overall / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                          {pitchScores.overall}%
                        </span>
                      </div>
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Pitch Score</span>
                        <span className="text-[9.5px] font-bold text-white block mt-0.5">Very Strong</span>
                      </div>
                    </div>

                    {/* Design Score */}
                    <div className="apple-glass p-3 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Design Index</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block font-mono">{pitchScores.design}%</span>
                      </div>
                      <span className="text-[7.5px] text-slate-400 block mt-0.5">Asset layers optimized</span>
                    </div>

                    {/* Storytelling Score */}
                    <div className="apple-glass p-3 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Storytelling</span>
                        <span className="text-[12px] font-extrabold text-white mt-1 block font-mono">{pitchScores.storytelling}%</span>
                      </div>
                      <span className="text-[7.5px] text-slate-400 block mt-0.5">VC Hook satisfies</span>
                    </div>

                    {/* Confidence Score */}
                    <div className="apple-glass p-3 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-emerald to-accent-cyan" />
                      <div>
                        <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Investor Appeal</span>
                        <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block font-mono">{pitchScores.confidence}%</span>
                      </div>
                      <span className="text-[7.5px] text-slate-400 block mt-0.5">Low dilution risks</span>
                    </div>

                  </div>

                </div>

                {/* Workspace Header Actions */}
                <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleLaunchPresentation}
                      className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                    >
                      <Presentation size={13} className="animate-pulse" />
                      Launch Presentation
                    </button>
                    <span className="text-[9.5px] font-mono text-slate-500 ml-2">
                      Theme Preset: <span className="text-white font-bold">{activeTheme.toUpperCase()}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                    <Activity size={11} className="text-accent-cyan" />
                    <span>REAL-TIME CO-FOUNDER EDIT LOCK ACTIVE • VEKTOR AI DECK</span>
                  </div>
                </div>

                {/* Three-Panel Core Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* PANEL 1: Slide Navigator (Left, col-span-3) */}
                  <div className="lg:col-span-3 flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 bg-[#030308]/40 border border-white/5 p-4 rounded-3xl hide-scrollbar pointer-events-auto">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                        Slide Navigator
                      </span>
                      <span className="text-[8px] font-mono text-slate-600 font-bold uppercase">
                        {slides.length} SLIDES
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {slides.map((slide, idx) => {
                        const isSelected = idx === activeSlideIndex;
                        return (
                          <div
                            key={slide.id}
                            onClick={() => handleSelectSlide(idx)}
                            className={`apple-glass p-3 rounded-2xl border text-left flex gap-3 relative transition-all duration-300 cursor-pointer group ${
                              isSelected 
                                ? "bg-[#090918]/85 border-white/20 shadow-[0_0_15px_rgba(99,102,241,0.12)]" 
                                : "bg-[#05050f]/60 border-white/5 hover:border-white/10"
                            }`}
                          >
                            <span className="text-[9px] font-mono font-bold text-slate-600 self-center shrink-0">
                              {(idx + 1).toString().padStart(2, "0")}
                            </span>
                            
                            <div className="flex-1 min-w-0">
                              <h4 className="text-[10px] font-black font-mono uppercase tracking-wider text-white truncate group-hover:text-accent-cyan transition-colors">
                                {slide.title}
                              </h4>
                              <div className="flex justify-between items-center mt-1.5 font-mono text-[7px] text-slate-500">
                                <span>TYPE: {slide.type.toUpperCase()}</span>
                                <span className={`px-1 rounded-[3px] text-[6.5px] border ${
                                  slide.status === "Approved" ? "text-accent-emerald bg-accent-emerald/5 border-accent-emerald/20" :
                                  slide.status === "Reviewed" ? "text-accent-cyan bg-accent-cyan/5 border-accent-cyan/20" :
                                  "text-accent-purple bg-accent-purple/5 border-accent-purple/20"
                                }`}>
                                  {slide.status}
                                </span>
                              </div>
                            </div>

                            {/* Up/Down ordering controls */}
                            <div className="flex flex-col gap-1 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={(e) => handleMoveSlide(idx, "up", e)}
                                disabled={idx === 0}
                                className="p-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 disabled:opacity-30 disabled:pointer-events-none"
                              >
                                <ChevronUp size={10} />
                              </button>
                              <button
                                onClick={(e) => handleMoveSlide(idx, "down", e)}
                                disabled={idx === slides.length - 1}
                                className="p-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 disabled:opacity-30 disabled:pointer-events-none"
                              >
                                <ChevronDown size={10} />
                              </button>
                            </div>

                            {isSelected && (
                              <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-accent-cyan" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* PANEL 2: Interactive Slide Canvas (Center, col-span-6) */}
                  <div className="lg:col-span-6 flex flex-col gap-4 pointer-events-auto">
                    
                    {/* Theme header status bar */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                        Interactive Studio Canvas
                      </span>
                      <button
                        onClick={() => handleOpenEdit(activeSlide)}
                        className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[8px] font-black uppercase rounded transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Edit2 size={9} /> Edit Content
                      </button>
                    </div>

                    {/* Interactive 16:9 Canvas Frame */}
                    <div className="w-full aspect-[16/9] relative overflow-hidden rounded-3xl transition-all duration-500">
                      
                      {/* Theme Class Wrapper */}
                      <div className={`w-full h-full p-8 flex flex-col justify-between relative transition-all duration-500 ${getThemeClass(activeTheme)}`}>
                        
                        {/* Slide Grid lines */}
                        <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.02] pointer-events-none" />

                        {/* Top metadata header */}
                        <div className="flex justify-between items-start border-b border-white/5 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">
                              VEKTOR AI // PITCH ROUND
                            </span>
                            <span className="w-1 h-3 bg-accent-cyan/30 rounded-full" />
                            <span className="text-[7.5px] font-mono font-bold text-accent-cyan uppercase">
                              {activeSlide.type} Slide
                            </span>
                          </div>
                          <span className="text-[8.5px] font-mono text-slate-500">
                            {(activeSlideIndex + 1).toString().padStart(2, "0")} / {slides.length}
                          </span>
                        </div>

                        {/* Slide Content rendering */}
                        <div className="flex-1 flex flex-col justify-center my-6">
                          
                          {/* Slide Title */}
                          <h2 className={`text-base md:text-xl font-mono uppercase tracking-wider ${getHeaderColor(activeTheme)}`}>
                            {activeSlide.title}
                          </h2>

                          {/* Subtitle / Description if exists */}
                          {activeSlide.subtitle && (
                            <p className="text-[10px] md:text-xs text-slate-300 font-mono mt-3 leading-relaxed max-w-xl">
                              {activeSlide.subtitle}
                            </p>
                          )}

                          {/* Bullet points if exists */}
                          {activeSlide.bullets && (
                            <div className="flex flex-col gap-2 mt-4 text-left font-mono">
                              {activeSlide.bullets.map((b, idx) => (
                                <div key={idx} className="flex gap-2 items-start">
                                  <span className="text-accent-cyan text-[10px] shrink-0 mt-0.5">▶</span>
                                  <p className="text-[9px] md:text-[10px] text-slate-300 leading-relaxed">
                                    {b}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Render custom visuals / metrics based on slide type */}
                          {activeSlide.metrics && (
                            <div className="grid grid-cols-3 gap-3 mt-6">
                              {activeSlide.metrics.map((m, idx) => (
                                <div key={idx} className="apple-glass bg-white/[0.01] border-white/5 p-3 rounded-2xl text-left">
                                  <span className="text-[7px] text-slate-500 block uppercase font-mono">{m.label}</span>
                                  <span className="text-[10.5px] md:text-xs text-white font-extrabold block mt-0.5 font-mono">{m.value}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Render custom diagrams / charts */}
                          {activeSlide.type === "Solution" && (
                            <div className="flex items-center justify-center mt-5">
                              <svg className="w-52 h-14" viewBox="0 0 200 50">
                                <rect x="5" y="10" width="40" height="25" rx="4" fill="none" stroke="var(--accent-cyan)" strokeWidth="1" />
                                <text x="25" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Code Commit</text>
                                
                                <path d="M45 22 L70 22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3" />
                                <polygon points="70,22 65,19 65,25" fill="rgba(255,255,255,0.3)" />

                                <rect x="75" y="10" width="50" height="25" rx="4" fill="none" stroke="var(--accent-purple)" strokeWidth="1" />
                                <text x="100" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Compliance Agent</text>

                                <path d="M125 22 L150 22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3" />
                                <polygon points="150,22 145,19 145,25" fill="rgba(255,255,255,0.3)" />

                                <rect x="155" y="10" width="40" height="25" rx="4" fill="none" stroke="var(--accent-emerald)" strokeWidth="1" />
                                <text x="175" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Banking Gateway</text>
                              </svg>
                            </div>
                          )}

                          {/* TAM SAM SOM nested rings for Market Opportunity */}
                          {activeSlide.type === "Market Opportunity" && (
                            <div className="flex items-center justify-center mt-4">
                              <div className="relative w-28 h-28 flex items-center justify-center rounded-full border border-dashed border-[#06b6d4]/20 bg-[#06b6d4]/5">
                                <div className="absolute w-20 h-20 flex items-center justify-center rounded-full border border-dashed border-[#a855f7]/30 bg-[#a855f7]/5">
                                  <div className="absolute w-12 h-12 flex items-center justify-center rounded-full border border-dashed border-[#10b981]/40 bg-[#10b981]/5 text-center font-mono">
                                    <span className="text-[6.5px] font-bold text-accent-emerald">SOM $1.2B</span>
                                  </div>
                                  <span className="absolute top-1 text-[6.5px] font-mono text-accent-purple font-bold">SAM $8.5B</span>
                                </div>
                                <span className="absolute top-1 text-[6.5px] font-mono text-accent-cyan font-bold">TAM $45B</span>
                              </div>
                            </div>
                          )}

                          {/* Competition Matrix */}
                          {activeSlide.type === "Competition Matrix" && (
                            <div className="flex items-center justify-center mt-4">
                              <svg className="w-56 h-28" viewBox="0 0 200 100">
                                {/* Grid lines */}
                                <line x1="10" y1="90" x2="190" y2="90" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                <line x1="10" y1="10" x2="10" y2="90" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                <line x1="100" y1="10" x2="100" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                                <line x1="10" y1="50" x2="190" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />

                                {/* Labels */}
                                <text x="185" y="96" fill="rgba(255,255,255,0.4)" fontSize="5" textAnchor="end">Compliance Coverage</text>
                                <text x="14" y="16" fill="rgba(255,255,255,0.4)" fontSize="5" transform="rotate(-90 14 16)" textAnchor="end">Automation Level</text>

                                {/* Competitors */}
                                <circle cx="45" cy="70" r="3" fill="#ff0055" opacity="0.6" />
                                <text x="45" y="78" fill="rgba(255,255,255,0.5)" fontSize="5" textAnchor="middle">Manual Advisors</text>

                                <circle cx="85" cy="55" r="3" fill="#ffaa00" opacity="0.6" />
                                <text x="85" y="63" fill="rgba(255,255,255,0.5)" fontSize="5" textAnchor="middle">Security Scanners</text>

                                {/* Vektor AI in top-right */}
                                <circle cx="160" cy="25" r="5" fill="#00ffcc" className="animate-pulse" />
                                <text x="160" y="36" fill="white" fontSize="6" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Vektor AI</text>
                              </svg>
                            </div>
                          )}

                        </div>

                        {/* Slide footer branding */}
                        <div className="flex justify-between items-center border-t border-white/5 pt-3 text-[7.5px] font-mono text-slate-500">
                          <span>VEKTOR.AI CONFIG INDEX</span>
                          <span>CONFIDENTIAL • PRE-SEED PREVIEW</span>
                        </div>

                      </div>

                    </div>

                    {/* Canvas Telemetry indicators */}
                    <div className="flex justify-between items-center text-[8.5px] font-mono text-slate-500 px-2 mt-1">
                      <div>
                        <span>Status: </span>
                        <span className="text-accent-cyan font-bold">{activeSlide.status.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span>Layout: Grid Centered</span>
                        <span>Aspect: 16:9</span>
                      </div>
                    </div>
                  </div>

                  {/* PANEL 3: AI Assistant & Theme Switcher (Right, col-span-3) */}
                  <div className="lg:col-span-3 flex flex-col gap-5 pointer-events-auto">
                    
                    {/* Theme Preset Switcher */}
                    <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                      <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                        Studio Themes Preset
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "visionos", name: "VisionOS Glass" },
                          { id: "neodark", name: "Neo Dark" },
                          { id: "minimal", name: "Investor Minimal" },
                          { id: "neon", name: "Startup Neon" },
                          { id: "corporate", name: "Corp Premium" },
                          { id: "cyber", name: "Cyber Blue" },
                          { id: "aurora", name: "Aurora Shimmer" },
                          { id: "liquid", name: "Liquid Glass" }
                        ].map((theme) => {
                          const isActive = theme.id === activeTheme;
                          return (
                            <button
                              key={theme.id}
                              onClick={() => {
                                setActiveTheme(theme.id as ThemeName);
                                setOrbState("designing");
                                setAdvisorText(`Applying the "${theme.name}" theme. Rendering visual layers, custom font faces, and gradient scales.`);
                                triggerToast(`Theme updated to ${theme.name}`);
                              }}
                              className={`p-2 rounded-xl text-[8.5px] font-mono font-black uppercase border text-center transition-all cursor-pointer ${
                                isActive 
                                  ? "bg-white/10 text-white border-white/20 shadow-md" 
                                  : "bg-[#020205] text-slate-500 border-white/5 hover:text-slate-300"
                              }`}
                            >
                              {theme.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* AI Design Advice suggestions */}
                    <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                      <h3 className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2 mb-2">
                        AI Design Advice
                      </h3>
                      
                      <div className="flex flex-col gap-2 font-mono text-[8.5px] text-slate-400 leading-relaxed">
                        {activeSlide.type === "Problem" && (
                          <>
                            <div className="text-white font-bold text-[9px] uppercase text-accent-cyan">✔ Narrative Suggestion</div>
                            <p>Highlight the dollar value loss of manual compliance to establish clear business urgency early in the deck.</p>
                          </>
                        )}
                        {activeSlide.type === "Market Opportunity" && (
                          <>
                            <div className="text-white font-bold text-[9px] uppercase text-accent-purple">✔ Sizing Checklist</div>
                            <p>Verify SOM pricing fits regional B2B SaaS benchmarks. Keep TAM projections realistic under post-money SAFE note limits.</p>
                          </>
                        )}
                        {activeSlide.type !== "Problem" && activeSlide.type !== "Market Opportunity" && (
                          <>
                            <div className="text-white font-bold text-[9px] uppercase text-accent-cyan">✔ AI Visual Suggestion</div>
                            <p>Ensure layout copy remains short. Use bullet structures to maintain strong visual hierarchy on mobile viewports.</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Comments Feed */}
                    <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left flex flex-col justify-between min-h-[220px]">
                      <div>
                        <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-2.5">
                          Slide Comments
                        </h3>
                        
                        <div className="flex flex-col gap-2 overflow-y-auto max-h-[120px] scrollbar-none pr-1">
                          {(comments[activeSlide.id] || []).map((c, idx) => (
                            <div key={idx} className="bg-white/[0.02] border border-white/5 p-2 rounded-xl text-[8.5px] font-mono text-slate-300">
                              {c}
                            </div>
                          ))}
                          {(!comments[activeSlide.id] || comments[activeSlide.id].length === 0) && (
                            <div className="text-[8px] text-slate-600 font-mono text-center py-4">
                              No review comments logged for this slide sheet.
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Comment Input */}
                      <form onSubmit={handleAddComment} className="flex gap-1.5 mt-3 border-t border-white/5 pt-2">
                        <input
                          type="text"
                          placeholder="Log slide review comment..."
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

                    {/* Slides Export Actions */}
                    <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                      <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                        Export Presentation
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleExport("PowerPoint")}
                          className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download size={10} /> PPTX format
                        </button>
                        <button
                          onClick={() => handleExport("PDF")}
                          className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download size={10} /> PDF document
                        </button>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Primary CTA Footer redirect to Module 13 (Generate Business Plan) */}
                <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                  <div className="absolute w-[250px] h-[250px] bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                  
                  <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                    Ready to build your complete operational plan?
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-2 max-w-md text-center leading-relaxed font-semibold">
                    Convert your pitch deck numbers and regulatory parameters into a production-ready, executive Business Plan template.
                  </p>

                  <button
                    onClick={() => router.push("/business-plan")}
                    className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                  >
                    Generate Business Plan
                    <ArrowRight size={12} className="animate-pulse" />
                  </button>
                </div>

              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULLSCREEN IMMERSIVE PRESENTATION VIEWPORT MODAL */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none overflow-hidden"
            onMouseMove={handleLaserMove}
          >
            {/* Custom Laser Pointer element */}
            {laserPointerActive && (
              <div 
                className="pointer-events-none fixed w-6 h-6 rounded-full bg-red-500/30 border border-red-500 blur-[2px] z-50 shadow-[0_0_15px_#ef4444]"
                style={{ 
                  left: laserCoords.x - 12, 
                  top: laserCoords.y - 12,
                  transition: "left 0.05s ease-out, top 0.05s ease-out" 
                }}
              >
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mx-auto mt-2" />
              </div>
            )}

            {/* Immersive Top Bar */}
            <div className="flex justify-between items-center p-5 border-b border-white/5 bg-[#04040a]">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-mono font-bold text-accent-cyan uppercase tracking-widest">
                  Presentation Mode // Vektor AI Pitch Deck
                </span>
                <span className="text-[9px] font-mono text-slate-500 border border-white/10 px-2 py-0.5 rounded-lg">
                  Slide {activeSlideIndex + 1} of {slides.length}
                </span>
              </div>

              <div className="flex items-center gap-4 font-mono text-[9px]">
                {/* Timer Clock */}
                <div className="flex items-center gap-1.5 text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-xl">
                  <Clock size={11} />
                  <span>{formatTimer(presentationTimer)}</span>
                  <button 
                    onClick={() => setTimerRunning(!timerRunning)}
                    className="ml-1 text-white hover:text-accent-cyan cursor-pointer"
                  >
                    {timerRunning ? <Pause size={10} /> : <Play size={10} />}
                  </button>
                </div>

                {/* Laser Pointer Switch */}
                <button
                  onClick={() => setLaserPointerActive(!laserPointerActive)}
                  className={`px-3 py-1 rounded-xl border transition-all cursor-pointer ${
                    laserPointerActive 
                      ? "bg-red-500/20 text-red-400 border-red-500/30" 
                      : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                  }`}
                >
                  Laser Pointer {laserPointerActive ? "ON" : "OFF"}
                </button>

                {/* Notes Toggle */}
                <button
                  onClick={() => setPresenterNotesOpen(!presenterNotesOpen)}
                  className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl cursor-pointer"
                >
                  {presenterNotesOpen ? "Hide Notes" : "Show Notes"}
                </button>

                <button
                  onClick={handleClosePresentation}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 transition-all border border-white/5 cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Immersive Main Slide Content Grid */}
            <div className="flex-1 flex items-center justify-center p-6 gap-6 overflow-hidden">
              
              {/* Left arrow trigger */}
              <button
                onClick={() => activeSlideIndex > 0 && handleSelectSlide(activeSlideIndex - 1)}
                disabled={activeSlideIndex === 0}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all disabled:opacity-20 cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Big slide canvas */}
              <div className="flex-1 aspect-[16/9] max-w-4xl relative overflow-hidden rounded-3xl border border-white/15">
                
                {/* Embedded Slide Layout (Themed) */}
                <div className={`w-full h-full p-10 flex flex-col justify-between relative ${getThemeClass(activeTheme)}`}>
                  <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.02] pointer-events-none" />

                  {/* Slide header */}
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">
                      VEKTOR AI PRESENTATION
                    </span>
                    <span className="text-[8.5px] font-mono text-slate-400 font-bold uppercase">
                      {activeSlide.type}
                    </span>
                  </div>

                  {/* Main text content */}
                  <div className="my-auto flex flex-col justify-center text-center">
                    <h2 className={`text-xl md:text-3xl font-mono uppercase tracking-wider ${getHeaderColor(activeTheme)}`}>
                      {activeSlide.title}
                    </h2>
                    {activeSlide.subtitle && (
                      <p className="text-[11px] md:text-sm text-slate-300 font-mono mt-4 leading-relaxed max-w-2xl mx-auto">
                        {activeSlide.subtitle}
                      </p>
                    )}

                    {activeSlide.bullets && (
                      <div className="flex flex-col gap-2.5 mt-5 text-left font-mono max-w-xl mx-auto">
                        {activeSlide.bullets.map((b, idx) => (
                          <div key={idx} className="flex gap-2 items-start">
                            <span className="text-accent-cyan text-[11px] shrink-0 mt-0.5">▶</span>
                            <p className="text-[10px] md:text-[11px] text-slate-300 leading-relaxed">
                              {b}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeSlide.metrics && (
                      <div className="grid grid-cols-3 gap-4 mt-8 max-w-2xl mx-auto w-full">
                        {activeSlide.metrics.map((m, idx) => (
                          <div key={idx} className="apple-glass bg-white/[0.01] border-white/5 p-4 rounded-2xl text-left">
                            <span className="text-[8px] text-slate-500 block uppercase font-mono">{m.label}</span>
                            <span className="text-[12px] md:text-[13px] text-white font-extrabold block mt-1 font-mono">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Solutions Diagram */}
                    {activeSlide.type === "Solution" && (
                      <div className="flex items-center justify-center mt-6">
                        <svg className="w-64 h-16" viewBox="0 0 200 50">
                          <rect x="5" y="10" width="40" height="25" rx="4" fill="none" stroke="var(--accent-cyan)" strokeWidth="1" />
                          <text x="25" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Code Commit</text>
                          <path d="M45 22 L70 22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3" />
                          <rect x="75" y="10" width="50" height="25" rx="4" fill="none" stroke="var(--accent-purple)" strokeWidth="1" />
                          <text x="100" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Compliance Agent</text>
                          <path d="M125 22 L150 22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3" />
                          <rect x="155" y="10" width="40" height="25" rx="4" fill="none" stroke="var(--accent-emerald)" strokeWidth="1" />
                          <text x="175" y="25" fill="white" fontSize="6" fontFamily="monospace" textAnchor="middle">Banking Gateway</text>
                        </svg>
                      </div>
                    )}

                    {/* Market Opportunity */}
                    {activeSlide.type === "Market Opportunity" && (
                      <div className="flex items-center justify-center mt-5">
                        <div className="relative w-32 h-32 flex items-center justify-center rounded-full border border-dashed border-[#06b6d4]/20 bg-[#06b6d4]/5">
                          <div className="absolute w-22 h-22 flex items-center justify-center rounded-full border border-dashed border-[#a855f7]/30 bg-[#a855f7]/5">
                            <div className="absolute w-14 h-14 flex items-center justify-center rounded-full border border-dashed border-[#10b981]/40 bg-[#10b981]/5 text-center font-mono">
                              <span className="text-[7px] font-bold text-accent-emerald">SOM $1.2B</span>
                            </div>
                            <span className="absolute top-1 text-[7px] font-mono text-accent-purple font-bold">SAM $8.5B</span>
                          </div>
                          <span className="absolute top-1 text-[7px] font-mono text-accent-cyan font-bold">TAM $45B</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* slide footer */}
                  <div className="flex justify-between items-center border-t border-white/5 pt-3 text-[7.5px] font-mono text-slate-500">
                    <span>VEKTOR.AI CONFIG INDEX</span>
                    <span>CONFIDENTIAL • PRE-SEED PREVIEW</span>
                  </div>
                </div>

              </div>

              {/* Right arrow trigger */}
              <button
                onClick={() => activeSlideIndex < slides.length - 1 && handleSelectSlide(activeSlideIndex + 1)}
                disabled={activeSlideIndex === slides.length - 1}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all disabled:opacity-20 cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

              {/* Presenter Notes sidebar */}
              {presenterNotesOpen && (
                <div className="w-80 h-[450px] apple-glass bg-[#080814]/95 border-white/10 rounded-2xl p-5 text-left flex flex-col justify-between font-mono">
                  <div>
                    <h3 className="text-[10px] font-black text-accent-cyan border-b border-white/5 pb-2 mb-3 uppercase tracking-wider">
                      Presenter Speaking Notes
                    </h3>
                    <div className="text-[9.5px] text-slate-300 leading-relaxed flex flex-col gap-2.5">
                      {activeSlide.type === "Cover" && (
                        <p>Welcome the allocators and introduce yourself. Explain that Vektor AI makes financial regulatory compliance as simple as writing code.</p>
                      )}
                      {activeSlide.type === "Problem" && (
                        <p>Emphasize the friction: Startups spend months matching legal rules. Focus on code commitments silently breaching license parameters.</p>
                      )}
                      {activeSlide.type === "Solution" && (
                        <p>Talk about real-time auditing and compliance sandbox triggers. Explain how the automated schema checking loop prevents liability.</p>
                      )}
                      {activeSlide.type !== "Cover" && activeSlide.type !== "Problem" && activeSlide.type !== "Solution" && (
                        <p>Provide insights on slide details. Align team and financial model projections with post-money SAFE dilution cap spreadsheets.</p>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-3 text-[7.5px] text-slate-500">
                    <span>CO-FOUNDER SPEAKING PROMPT SYNCED</span>
                  </div>
                </div>
              )}

            </div>

            {/* Immersive Bottom Control Panel */}
            <div className="p-4 border-t border-white/5 bg-[#04040a] text-center font-mono text-[8.5px] text-slate-500">
              Press <span className="text-white bg-white/10 px-1 py-0.5 rounded">ESC</span> to exit fullscreen presentation • STUDLYF Slide Player V1
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide Content Editing Modal */}
      <AnimatePresence>
        {editingSlide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm pointer-events-auto">
            <div className="absolute inset-0" onClick={() => setEditingSlide(null)} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg apple-glass bg-[#080816] border border-white/10 p-6 rounded-3xl relative z-10 flex flex-col gap-4 text-left font-mono"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <span className="text-[10px] font-black text-accent-cyan uppercase">
                  Modify Slide Content
                </span>
                <button
                  onClick={() => setEditingSlide(null)}
                  className="p-1 rounded bg-white/5 text-slate-400 hover:text-white"
                >
                  <X size={12} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-[8px] text-slate-500 block mb-1">SLIDE TITLE</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 text-[10px] bg-[#020205] border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-cyan/45"
                  />
                </div>

                {editingSlide.subtitle !== undefined && (
                  <div>
                    <label className="text-[8px] text-slate-500 block mb-1">SLIDE SUBTITLE</label>
                    <textarea
                      value={editSubtitle}
                      onChange={(e) => setEditSubtitle(e.target.value)}
                      className="w-full px-3 py-2 text-[10px] bg-[#020205] border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-cyan/45 resize-none h-16"
                    />
                  </div>
                )}

                {editingSlide.bullets !== undefined && (
                  <div>
                    <label className="text-[8px] text-slate-500 block mb-1">BULLETS (ONE PER LINE)</label>
                    <textarea
                      value={editBulletsText}
                      onChange={(e) => setEditBulletsText(e.target.value)}
                      className="w-full px-3 py-2 text-[10px] bg-[#020205] border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-cyan/45 h-28"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 mt-2">
                <button
                  onClick={() => setEditingSlide(null)}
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

    </div>
  );
}
