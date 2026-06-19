"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Volume2, VolumeX, Sparkles, ChevronRight, Share2, Clipboard, 
  ChevronLeft, Award, TrendingUp, ShieldAlert, Cpu, ArrowRight 
} from "lucide-react";

import WarRoomBackground from "@/components/effects/WarRoomBackground";
import StrategyOrb, { OrbState } from "@/components/effects/StrategyOrb";
import ScoreWheel, { SegmentData } from "@/components/validation/ScoreWheel";
import SwotQuadrant from "@/components/validation/SwotQuadrant";
import CompetitorIntelligence from "@/components/validation/CompetitorIntelligence";
import MarketDashboard from "@/components/validation/MarketDashboard";
import FundingAttractiveness from "@/components/validation/FundingAttractiveness";
import BusinessModelCanvas from "@/components/validation/BusinessModelCanvas";
import RiskRadar, { RiskAxis } from "@/components/validation/RiskRadar";
import RoadmapPreview from "@/components/validation/RoadmapPreview";
import AIRecommendationCenter from "@/components/validation/AIRecommendationCenter";
import DocumentExport from "@/components/validation/DocumentExport";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface WarRoomReportProps {
  form: {
    name: string;
    tagline: string;
    industry: string;
    stage: string;
    problem: string;
    solution: string;
    audienceType: string;
    tamSize: string;
    growthRate: string;
    competitorList: string;
    revenueModel: string;
    pricingEstimate: string;
    location: string;
  };
  report: any;
  onClose: () => void;
}

export default function WarRoomReport({ form, report, onClose }: WarRoomReportProps) {
  const router = useRouter();
  const [introStep, setIntroStep] = useState<"darkness" | "powerOn" | "active">("darkness");
  const [orbMode, setOrbMode] = useState<OrbState>("idle");
  const [orbText, setOrbText] = useState("");
  
  // Executive Summary text
  const summaryText = `CSO STRATEGY SUMMARY: ${form.name || "NeoSec AI"} validates as a highly viable opportunity with an Overall score of 94%. By automating policy validation check loops directly at the API endpoint tier, you disrupt manual contract auditing processes. Volumetric pricing capturing transactional checkpoints yields 3x upsides over flat subscriptions. To secure runway, immediate engineering prioritizes building data auditing sandboxes, while parallel GTM alignment capitalizes on the 91% matching NSF SBIR grant funding ($275,000).`;

  // Typewriter effect state
  const [summaryTyped, setSummaryTyped] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  // Audio TTS states
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Intro cinematic sequences
  useEffect(() => {
    // Stage 1: Darkness (0 to 1.8s)
    // Stage 2: PowerOn (1.8s to 3.6s)
    // Stage 3: Active
    const t1 = setTimeout(() => {
      setIntroStep("powerOn");
      setOrbMode("thinking");
    }, 1800);

    const t2 = setTimeout(() => {
      setIntroStep("active");
      setOrbMode("projecting");
    }, 3600);

    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Summary typewriter effect when report materializes
  useEffect(() => {
    if (introStep !== "active") return;

    let index = 0;
    const speed = 15; // Typewriter speed (ms)
    
    const interval = setInterval(() => {
      setSummaryTyped((prev) => prev + summaryText.charAt(index));
      index++;
      if (index >= summaryText.length) {
        clearInterval(interval);
        setOrbMode("idle");
      }
    }, speed);

    return () => clearInterval(interval);
  }, [introStep]);

  // Audio Speech Synthesis Player
  const toggleTTS = () => {
    if (!synthRef.current) return;

    if (isSpeaking) {
      synthRef.current.cancel();
      setIsSpeaking(false);
      setOrbMode("idle");
    } else {
      synthRef.current.cancel(); // Reset
      utteranceRef.current = new SpeechSynthesisUtterance(summaryText);
      utteranceRef.current.onend = () => {
        setIsSpeaking(false);
        setOrbMode("idle");
      };
      utteranceRef.current.onerror = () => {
        setIsSpeaking(false);
        setOrbMode("idle");
      };
      
      setOrbMode("explaining");
      setOrbText("Reading the Executive Briefing... Focus on high-margin scaling targets and SBIR grant matching.");
      setIsSpeaking(true);
      synthRef.current.speak(utteranceRef.current);
    }
  };

  // Callback when hovering over circular segment dials
  const handleHoverSegment = (seg: SegmentData | null) => {
    if (!seg) {
      setOrbMode("idle");
      setOrbText("");
      return;
    }
    
    // Choose appropriate CSO state
    if (seg.name === "Risk Profile") {
      setOrbMode("warning");
    } else if (seg.name === "Funding Potential" || seg.name === "Revenue" || seg.name === "Innovation") {
      setOrbMode("celebrating");
    } else {
      setOrbMode("explaining");
    }
    setOrbText(`${seg.name} grade is at ${seg.score}%. ${seg.details}`);
  };

  // Callback when hovering over risk radar points
  const handleHoverRisk = (risk: RiskAxis | null) => {
    if (!risk) {
      setOrbMode("idle");
      setOrbText("");
      return;
    }
    
    if (risk.level >= 60) {
      setOrbMode("warning");
    } else {
      setOrbMode("explaining");
    }
    setOrbText(`Audit Log: ${risk.name} Risk level is ${risk.level}%. Mitigation: ${risk.mitigation}`);
  };

  const copySummary = () => {
    navigator.clipboard.writeText(summaryText);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  // Highlights important keywords in typed summary
  const renderHighlightedSummary = () => {
    const keywords = [
      "94%", "volumetric pricing", "transactional checkpoints", 
      "data auditing sandboxes", "91%", "NSF SBIR"
    ];
    
    let text = summaryTyped;
    if (!text) return "";

    // Regex match to highlight key metrics in neon colors
    let parts: React.ReactNode[] = [text];
    
    keywords.forEach((kw) => {
      const nextParts: React.ReactNode[] = [];
      parts.forEach((part) => {
        if (typeof part === "string") {
          const split = part.split(kw);
          split.forEach((subPart, sIdx) => {
            nextParts.push(subPart);
            if (sIdx < split.length - 1) {
              nextParts.push(
                <span key={kw + sIdx} className="text-accent-cyan font-extrabold text-glow-blue">
                  {kw}
                </span>
              );
            }
          });
        } else {
          nextParts.push(part);
        }
      });
      parts = nextParts;
    });

    return parts;
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative">
      
      {/* War Room perspective 3D grid and pulses */}
      <WarRoomBackground />

      {/* Sweeper Scanning line */}
      <div className="scanner-overlay" />

      {/* INTRO CINEMATIC SLIDES */}
      <AnimatePresence>
        {introStep !== "active" && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 w-full h-full bg-[#010103] z-[999] flex flex-col items-center justify-center gap-8"
          >
            {/* Cinematic sweeps telemetry messages */}
            <div className="text-center flex flex-col items-center gap-4">
              
              <div className="relative w-24 h-24 flex items-center justify-center">
                <span className="absolute w-full h-full rounded-full border-4 border-accent-purple/10 border-t-accent-purple animate-spin" />
                <Sparkles className="w-6 h-6 text-white animate-pulse" />
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <motion.h3
                  key={introStep}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-xs uppercase tracking-widest text-accent-cyan h-4"
                >
                  {introStep === "darkness" 
                    ? "INITIALIZING CSO STRATEGY ENGINE..." 
                    : "CALIBRATING HOLOGRAPHIC ENVIRONMENT..."}
                </motion.h3>
                <span className="text-[10px] text-slate-500 font-mono">
                  ROOM_WS_BOARDROOM_05 // SECURITY_TOKEN_SET
                </span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT WORKSPACE */}
      {introStep === "active" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[1500px] mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
        >
          
          {/* Left Column: AI Strategy Orb (CSO) & Interactive Dialogue Feed */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24 items-center">
            
            {/* Morphing CSO Strategy Orb with mouse tracks */}
            <StrategyOrb mode={orbMode} explanationText={orbText} />

            {/* Strategic telemetry readouts */}
            <div className="apple-glass p-5 w-full bg-[#05050a]/45">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                <span>CSO Advisory Stream</span>
                <span className="text-accent-purple animate-pulse">Consult Mode</span>
              </div>
              <div className="font-mono text-[10.5px] leading-relaxed text-slate-400">
                <div className="text-accent-cyan font-bold">CONNECTED: WS_BI_BOARDROOM_05</div>
                <div className="mt-1">ACTIVE_ROLE: CHIEF_STRATEGY_OFFICER</div>
                <div className="mt-1">SUMMARY: GRADE_VIABLE_INDEX_94</div>
                <div className="mt-3 text-[9.5px] text-slate-500">
                  Click dashboard widgets or hover radar nodes to audit compliance factors. The CSO will present findings in real-time.
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 w-full">
              <MagneticButton
                variant="glass"
                onClick={onClose}
                className="w-1/2 text-xs font-bold py-2.5"
              >
                Back to Lab
              </MagneticButton>
              <MagneticButton
                variant="primary"
                onClick={() => router.push("/dashboard")}
                className="w-1/2 text-xs font-bold py-2.5"
              >
                Dashboard
              </MagneticButton>
            </div>

          </div>

          {/* Right Column: Holographic Boardroom Grid Panels */}
          <div className="lg:col-span-8 w-full flex flex-col gap-8">
            
            {/* Holographic Header Panel */}
            <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
              <div className="text-left">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  AI strategy war room
                </span>
                <h1 className="text-3xl font-black text-white mt-1 tracking-tight">
                  {form.name || "NeoSec AI"} Boardroom
                </h1>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Principal Strategy Officer validation logs generated on {new Date().toLocaleDateString()}.
                </p>
              </div>

              {/* Aggregated Score rings */}
              <div className="flex gap-4">
                
                {/* Viability circular display */}
                <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="3.2" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15.915"
                      fill="transparent"
                      className="stroke-accent-cyan"
                      strokeWidth="3.2"
                      strokeDasharray="100 100"
                      initial={{ strokeDashoffset: 100 }}
                      animate={{ strokeDashoffset: 6 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-sm font-black text-white text-glow-blue">94%</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase">Viability</span>
                  </div>
                </div>

                {/* AI Confidence circular display */}
                <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="3.2" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15.915"
                      fill="transparent"
                      className="stroke-accent-purple"
                      strokeWidth="3.2"
                      strokeDasharray="100 100"
                      initial={{ strokeDashoffset: 100 }}
                      animate={{ strokeDashoffset: 4 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-sm font-black text-white text-glow-purple">96%</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase">Confidence</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Executive Summary with Live TTS */}
            <div className="apple-glass p-6 bg-[#08080f]/50 flex flex-col gap-4 relative">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Executive Strategy Summary
                </span>
                
                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTTS}
                    className={`p-1.5 rounded border transition-colors cursor-pointer flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider ${
                      isSpeaking ? "border-accent-purple/20 bg-accent-purple/10 text-accent-purple animate-pulse" : "border-white/5 text-slate-400 hover:text-white"
                    }`}
                  >
                    {isSpeaking ? <VolumeX size={11} /> : <Volume2 size={11} />}
                    <span>{isSpeaking ? "Mute" : "Listen"}</span>
                  </button>
                  <button
                    onClick={copySummary}
                    className="p-1.5 rounded border border-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider"
                  >
                    <Clipboard size={11} />
                    <span>{copyFeedback ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-200 font-medium">
                {renderHighlightedSummary()}
              </p>
            </div>

            {/* Grid Split: Score Wheel scorecard & SWOT quadrants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Viability Metrics</h3>
                <ScoreWheel onHoverSegment={handleHoverSegment} />
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">SWOT Quadrants</h3>
                <SwotQuadrant />
              </div>

            </div>

            {/* Competitor Map comparisons */}
            <CompetitorIntelligence />

            {/* Market Dashboard metrics */}
            <MarketDashboard />

            {/* Funding Attractiveness */}
            <FundingAttractiveness />

            {/* Business Model Canvas */}
            <BusinessModelCanvas />

            {/* Risk Radar */}
            <div className="grid grid-cols-1 gap-6">
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Risk Assessment</h3>
                <RiskRadar onHoverRisk={handleHoverRisk} />
              </div>
            </div>

            {/* Roadmap milestones */}
            <RoadmapPreview />

            {/* AI Recommendation Center */}
            <AIRecommendationCenter />

            {/* Document Export Hub */}
            <DocumentExport startupName={form.name} industry={form.industry} />

            {/* Prominent Footer CTA to Roadmap Module */}
            <div className="mt-8 border-t border-white/5 pt-8 flex justify-center pb-12">
              <MagneticButton
                variant="glow"
                size="lg"
                onClick={() => router.push("/roadmap")}
                className="shadow-[0_0_30px_rgba(59,130,246,0.25)] text-sm font-bold tracking-wider uppercase px-8 py-4 flex items-center gap-2"
              >
                Generate Founder Roadmap <ChevronRight size={18} className="animate-pulse" />
              </MagneticButton>
            </div>

          </div>

        </motion.div>
      )}

    </div>
  );
}
