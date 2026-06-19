"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Check,
  TrendingUp,
  Award,
  ShieldAlert,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Share2,
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import ResearchLabBackground from "@/components/effects/ResearchLabBackground";
import ValidationOrb from "@/components/effects/ValidationOrb";
import SolutionMap from "@/components/validation/SolutionMap";
import AudienceClusters from "@/components/validation/AudienceClusters";
import CompetitorGraph from "@/components/validation/CompetitorGraph";
import SwotQuadrant from "@/components/validation/SwotQuadrant";
import { MagneticButton } from "@/components/ui/MagneticButton";
import WarRoomReport from "@/components/validation/WarRoomReport";

const stageOptions = ["Pre-Seed", "Seed", "Series A", "Series B", "Growth"];
const industryOptions = ["Fintech", "Healthtech", "B2B SaaS", "AI/ML", "Web3", "Consumer"];

const tamGraphData = [
  { year: "2024", tam: 45 },
  { year: "2025", tam: 60 },
  { year: "2026", tam: 85 },
  { year: "2027", tam: 110 },
  { year: "2028", tam: 150 },
];

export default function ValidationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [orbMode, setOrbMode] = useState<"idle" | "listening" | "scanning">("idle");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingLog, setProcessingLog] = useState("Analyzing market parameters...");
  const [showReport, setShowReport] = useState(false);

  // Form Parameters
  const [form, setForm] = useState({
    name: "",
    tagline: "",
    industry: "Fintech",
    stage: "Pre-Seed",
    location: "United States",
    problem: "",
    problemFrequency: "Daily",
    solution: "",
    uniqueness: "",
    techStack: "",
    audienceType: "B2B",
    tamSize: "$12.4 Billion",
    growthRate: "15%",
    competitorList: "",
    revenueModel: "Subscription SaaS",
    pricingEstimate: "$99/month",
  });

  // Highlighted Keywords in Problem textarea
  const [highlightedKeywords, setHighlightedKeywords] = useState<string[]>([]);
  
  // Bookmark recommendation IDs
  const [bookmarkedRecs, setBookmarkedRecs] = useState<Record<string, boolean>>({});

  // Analysis Result State
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    // Audit keyboard listening shortcuts for Ctrl+K
    const handleGlobalK = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalK);
    return () => window.removeEventListener("keydown", handleGlobalK);
  }, []);

  // Update highlighted keywords in Problem step as user types
  useEffect(() => {
    const keywords = ["legal", "audit", "compliance", "sec", "fdic", "manual", "waste", "cost", "risk"];
    const matched = keywords.filter((kw) => form.problem.toLowerCase().includes(kw));
    setHighlightedKeywords(matched);
  }, [form.problem]);

  const handleInputChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Trigger listening state on typing
    if (orbMode === "idle") {
      setOrbMode("listening");
      setTimeout(() => setOrbMode("idle"), 2500);
    }
  };

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleValidate = async () => {
    setIsProcessing(true);
    setOrbMode("scanning");

    // Cycle through simulated processing headers
    const logs = [
      { text: "Searching global patent databases...", time: 600 },
      { text: "Auditing compliance schemas against FDIC codes...", time: 1300 },
      { text: "Evaluating TAM growth factors...", time: 2000 },
      { text: "Mapping target competitor market shares...", time: 2800 },
      { text: "Compiling final recommendation cards...", time: 3500 },
    ];

    logs.forEach((log) => {
      setTimeout(() => {
        setProcessingLog(log.text);
      }, log.time);
    });

    try {
      const res = await fetch("/api/validation/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      
      setTimeout(() => {
        setReport(data);
        setIsProcessing(false);
        setOrbMode("idle");
        setShowReport(true);
      }, 4200);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      setOrbMode("idle");
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedRecs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden">
      {/* 3D Holographic Research Canvas */}
      <ResearchLabBackground />

      {/* Sweeper Scanning Light */}
      <div className="scanner-overlay" />

      {/* Navigation Layout */}
      <Sidebar />
      <Topbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        startupName={form.name || "Vektor AI"}
      />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main Panel Content */}
      <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-16 relative z-10 transition-all duration-300">
        <div className="max-w-[1500px] mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: AI Scientist Orb & Live Telemetry Logs */}
          {(!showReport || !report) && (
            <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24 items-center">
              
              {/* The Scientist Orb */}
              <ValidationOrb mode={orbMode} />

              {/* Faint Console Logs Card */}
              <div className="apple-glass p-5 w-full bg-[#05050a]/45">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                  <span>Telemetry Audit</span>
                  <span className="text-accent-cyan animate-pulse">Node Live</span>
                </div>
                <div className="font-mono text-[10.5px] leading-relaxed text-slate-400">
                  {isProcessing ? (
                    <div className="text-accent-purple flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
                      DEEP_COMPILING_STARTUP_SCHEMAS...
                    </div>
                  ) : (
                    <>
                      <div className="text-accent-cyan">CONNECTED: WS_VAL_PORTAL_04</div>
                      <div className="mt-1">ACTIVE_ROOM: AI_RESEARCH_LAB</div>
                      <div className="mt-1">STEP: {showReport ? "SUMMARY_REPORT" : `WIZARD_0${step}`}</div>
                      <div className="mt-3 text-[9px] text-slate-600">
                        LIVE_KEYWORDS: {highlightedKeywords.length > 0 ? highlightedKeywords.join(", ").toUpperCase() : "AWAITING_PARSING"}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Right Column: Interactive Wizard / Report Showcase */}
          <div className={showReport && report ? "col-span-12 w-full" : "lg:col-span-8 w-full"}>
            <AnimatePresence mode="wait">
              
              {/* processing overlay container */}
              {isProcessing && (
                <motion.div
                  key="processing"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="apple-glass p-8 text-center bg-[#07070d]/95 min-h-[420px] flex flex-col items-center justify-center gap-6"
                >
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <span className="absolute w-full h-full rounded-full border-4 border-accent-cyan/10 border-t-accent-cyan animate-spin" />
                    <span className="absolute w-14 h-14 rounded-full border-4 border-accent-purple/10 border-t-accent-purple animate-spin [animation-duration:1.5s]" />
                    <Sparkles className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-wide">Evaluating Startup Ecosystem</h2>
                    <motion.div
                      key={processingLog}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-accent-cyan font-mono tracking-widest mt-2 h-4"
                    >
                      {processingLog}
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* REPORT VISUAL REPORT SCREEN */}
              {!isProcessing && showReport && report && (
                <WarRoomReport
                  form={form}
                  report={report}
                  onClose={() => setShowReport(false)}
                />
              )}

              {/* ACTIVE WIZARD STEPS */}
              {!isProcessing && !showReport && (
                <motion.div
                  key="wizard"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full flex flex-col gap-6"
                >
                  {/* Progress Line */}
                  <div className="apple-glass p-4 bg-[#05050a]/45 flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Validation Journey</span>
                    <span className="text-accent-blue font-bold">Step {step} of 7</span>
                  </div>

                  {/* Step Panels */}
                  <div className="w-full">
                    
                    {/* STEP 1: INTRODUCTION */}
                    {step === 1 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold text-white tracking-wide">Startup Introduction</h2>
                          <p className="text-xs text-slate-400 mt-1">Provide core identity parameters.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Startup Name</label>
                            <input
                              type="text"
                              value={form.name}
                              onChange={(e) => handleInputChange("name", e.target.value)}
                              placeholder="e.g. Vektor AI"
                              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tagline</label>
                            <input
                              type="text"
                              value={form.tagline}
                              onChange={(e) => handleInputChange("tagline", e.target.value)}
                              placeholder="e.g. Autonomous compliance loops"
                              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Industry</label>
                            <select
                              value={form.industry}
                              onChange={(e) => handleInputChange("industry", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-[#090910] border border-white/5 text-xs text-slate-200 focus:outline-none"
                            >
                              {industryOptions.map((ind) => (
                                <option key={ind} value={ind}>{ind}</option>
                              ))}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Stage</label>
                            <select
                              value={form.stage}
                              onChange={(e) => handleInputChange("stage", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-[#090910] border border-white/5 text-xs text-slate-200 focus:outline-none"
                            >
                              {stageOptions.map((st) => (
                                <option key={st} value={st}>{st}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Animated Startup Preview */}
                        <div className="mt-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between text-xs">
                          <div>
                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Startup Preview</span>
                            <h4 className="text-sm font-extrabold text-white mt-1">{form.name || "Unnamed Concept"}</h4>
                            <p className="text-[10px] text-slate-400 mt-1">{form.tagline || "Providing innovative workflows"}</p>
                          </div>
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-accent-cyan to-accent-blue animate-morph opacity-40 shrink-0" />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                          <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                            Next Stage <ChevronRight size={14} className="ml-1" />
                          </MagneticButton>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: PROBLEM DISCOVERY */}
                    {step === 2 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold text-white tracking-wide">Problem Discovery</h2>
                          <p className="text-xs text-slate-400 mt-1">What exact pain points are you validating?</p>
                        </div>
                        
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Problem Statement</label>
                            <textarea
                              rows={5}
                              value={form.problem}
                              onChange={(e) => handleInputChange("problem", e.target.value)}
                              placeholder="Describe the problem in detail (e.g. manuallegal audits waste months)..."
                              className="w-full px-3.5 py-3 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 leading-relaxed font-medium"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Occurrence Frequency</label>
                              <select
                                value={form.problemFrequency}
                                onChange={(e) => handleInputChange("problemFrequency", e.target.value)}
                                className="w-full px-3 py-2 rounded-xl bg-[#090910] border border-white/5 text-xs text-slate-200 focus:outline-none"
                              >
                                <option value="Daily">Daily</option>
                                <option value="Weekly">Weekly</option>
                                <option value="Monthly">Monthly</option>
                              </select>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alternatives</label>
                              <input
                                type="text"
                                value={form.competitorList}
                                onChange={(e) => handleInputChange("competitorList", e.target.value)}
                                placeholder="e.g. legal audits, spreadsheets"
                                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between mt-6">
                          <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                            <ChevronLeft size={14} className="mr-1" /> Back
                          </MagneticButton>
                          <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                            Next Stage <ChevronRight size={14} className="ml-1" />
                          </MagneticButton>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: SOLUTION DIAGRAM */}
                    {step === 3 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 grid grid-cols-1 md:grid-cols-12 gap-8">
                        <div className="md:col-span-7 flex flex-col gap-5">
                          <div>
                            <h2 className="text-lg font-bold text-white tracking-wide">Solution Map</h2>
                            <p className="text-xs text-slate-400 mt-1">Describe how your solution solves the pain.</p>
                          </div>
                          
                          <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Solution Mechanism</label>
                              <textarea
                                rows={3}
                                value={form.solution}
                                onChange={(e) => handleInputChange("solution", e.target.value)}
                                placeholder="How does it solve the problem? (e.g. AI compliance monitoring loops)..."
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 leading-relaxed font-medium"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Unique Value Proposition</label>
                              <input
                                type="text"
                                value={form.uniqueness}
                                onChange={(e) => handleInputChange("uniqueness", e.target.value)}
                                placeholder="Why is it 10x better than alternative channels?"
                                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Technology Stack</label>
                              <input
                                type="text"
                                value={form.techStack}
                                onChange={(e) => handleInputChange("techStack", e.target.value)}
                                placeholder="e.g. Python, LLM API, Next.js"
                                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                          </div>

                          <div className="flex justify-between mt-6">
                            <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                              <ChevronLeft size={14} className="mr-1" /> Back
                            </MagneticButton>
                            <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                              Next Stage <ChevronRight size={14} className="ml-1" />
                            </MagneticButton>
                          </div>
                        </div>

                        {/* Interactive Solution Map visualization */}
                        <div className="md:col-span-5 flex flex-col justify-center">
                          <SolutionMap
                            solutionText={form.solution}
                            uniquenessText={form.uniqueness}
                            techStack={form.techStack}
                          />
                        </div>
                      </div>
                    )}

                    {/* STEP 4: TARGET AUDIENCE CLUSTERS */}
                    {step === 4 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 grid grid-cols-1 md:grid-cols-12 gap-8">
                        <div className="md:col-span-7 flex flex-col gap-5">
                          <div>
                            <h2 className="text-lg font-bold text-white tracking-wide">Target Audience</h2>
                            <p className="text-xs text-slate-400 mt-1">Specify target segment profile vectors.</p>
                          </div>
                          
                          <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Market Orientation</label>
                              <div className="grid grid-cols-3 gap-3">
                                {["B2B", "B2C", "Both"].map((o) => (
                                  <button
                                    key={o}
                                    type="button"
                                    onClick={() => handleInputChange("audienceType", o)}
                                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                      form.audienceType === o ? "bg-accent-blue/15 border-accent-blue/40 text-white" : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
                                    }`}
                                  >
                                    {o}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Demographic Location</label>
                              <input
                                type="text"
                                value={form.location}
                                onChange={(e) => handleInputChange("location", e.target.value)}
                                placeholder="e.g. United States, Global"
                                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                          </div>

                          <div className="flex justify-between mt-6">
                            <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                              <ChevronLeft size={14} className="mr-1" /> Back
                            </MagneticButton>
                            <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                              Next Stage <ChevronRight size={14} className="ml-1" />
                            </MagneticButton>
                          </div>
                        </div>

                        {/* Interactive Audience clusters visualization */}
                        <div className="md:col-span-5 flex flex-col justify-center">
                          <AudienceClusters audienceType={form.audienceType} />
                        </div>
                      </div>
                    )}

                    {/* STEP 5: MARKET GROWTH */}
                    {step === 5 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 grid grid-cols-1 md:grid-cols-12 gap-8">
                        <div className="md:col-span-7 flex flex-col gap-5">
                          <div>
                            <h2 className="text-lg font-bold text-white tracking-wide">Market TAM size</h2>
                            <p className="text-xs text-slate-400 mt-1">Specify estimated TAM parameters.</p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Addressable Market (TAM)</label>
                              <input
                                type="text"
                                value={form.tamSize}
                                onChange={(e) => handleInputChange("tamSize", e.target.value)}
                                placeholder="e.g. $12.4 Billion"
                                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimated Annual Growth</label>
                              <input
                                type="text"
                                value={form.growthRate}
                                onChange={(e) => handleInputChange("growthRate", e.target.value)}
                                placeholder="e.g. 15%"
                                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                              />
                            </div>
                          </div>

                          <div className="flex justify-between mt-6">
                            <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                              <ChevronLeft size={14} className="mr-1" /> Back
                            </MagneticButton>
                            <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                              Next Stage <ChevronRight size={14} className="ml-1" />
                            </MagneticButton>
                          </div>
                        </div>

                        {/* Interactive TAM Line Chart */}
                        <div className="md:col-span-5 h-[180px] self-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={tamGraphData}>
                              <XAxis dataKey="year" fontSize={9} stroke="#475569" axisLine={false} tickLine={false} />
                              <YAxis fontSize={9} stroke="#475569" axisLine={false} tickLine={false} />
                              <Tooltip contentStyle={{ background: "#06060c", border: "1px solid rgba(255,255,255,0.05)", fontSize: "9px" }} />
                              <Line type="monotone" dataKey="tam" stroke="var(--accent-cyan)" strokeWidth={2} dot={{ fill: "var(--accent-cyan)", r: 3 }} />
                            </LineChart>
                          </ResponsiveContainer>
                          <div className="text-center text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mt-2">
                            TAM Projection curves
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 6: BUSINESS MODEL CANVAS */}
                    {step === 6 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold text-white tracking-wide">Business Model</h2>
                          <p className="text-xs text-slate-400 mt-1">Specify how you capture revenue values.</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Revenue Model</label>
                            <input
                              type="text"
                              value={form.revenueModel}
                              onChange={(e) => handleInputChange("revenueModel", e.target.value)}
                              placeholder="e.g. Subscription volume pricing"
                              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average Pricing Tier</label>
                            <input
                              type="text"
                              value={form.pricingEstimate}
                              onChange={(e) => handleInputChange("pricingEstimate", e.target.value)}
                              placeholder="e.g. $99/month"
                              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                            />
                          </div>
                        </div>

                        {/* Interactive Business Model canvas layout */}
                        <div className="mt-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] grid grid-cols-2 gap-4 text-[10px] leading-relaxed">
                          <div>
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Pricing Model</span>
                            <div className="text-white font-bold mt-0.5">{form.revenueModel}</div>
                          </div>
                          <div>
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Pricing Target</span>
                            <div className="text-white font-bold mt-0.5">{form.pricingEstimate}</div>
                          </div>
                        </div>

                        <div className="flex justify-between mt-6">
                          <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                            <ChevronLeft size={14} className="mr-1" /> Back
                          </MagneticButton>
                          <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2">
                            Next Stage <ChevronRight size={14} className="ml-1" />
                          </MagneticButton>
                        </div>
                      </div>
                    )}

                    {/* STEP 7: VALIDATION JOURNEY SUMMARY */}
                    {step === 7 && (
                      <div className="apple-glass p-6 md:p-8 bg-[#08080f]/75 flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold text-white tracking-wide">Validation Summary</h2>
                          <p className="text-xs text-slate-400 mt-1">Audit inputs before generating holographic report.</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01]">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Startup Identity</span>
                            <div className="font-bold text-white mt-1">{form.name || "N/A"}</div>
                            <div className="text-slate-400 mt-0.5">{form.tagline || "N/A"}</div>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01]">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Industry & Stage</span>
                            <div className="font-bold text-white mt-1">{form.industry} • {form.stage}</div>
                            <div className="text-slate-400 mt-0.5">{form.location}</div>
                          </div>
                          <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] sm:col-span-2">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Solution Concept</span>
                            <p className="text-slate-300 mt-1.5 leading-relaxed font-semibold">{form.solution || "N/A"}</p>
                          </div>
                        </div>

                        <div className="flex justify-between mt-8 border-t border-white/5 pt-6">
                          <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2">
                            <ChevronLeft size={14} className="mr-1" /> Back
                          </MagneticButton>
                          <MagneticButton variant="glow" onClick={handleValidate} className="text-xs font-bold px-5 py-2 shadow-lg shadow-accent-cyan/15">
                            Validate Startup <Sparkles size={14} className="ml-1.5 animate-pulse" />
                          </MagneticButton>
                        </div>
                      </div>
                    )}

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}
