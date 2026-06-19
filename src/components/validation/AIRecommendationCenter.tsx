"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, BookmarkCheck, Share2, ArrowRight, Activity, Terminal, Shield, Rocket } from "lucide-react";

interface RecommendationCard {
  id: string;
  category: "Market" | "Product" | "Technology" | "Growth" | "Funding" | "Hiring" | "Legal" | "Marketing" | "Operations";
  title: string;
  desc: string;
  action: string;
  deepAuditLogs: string[];
}

const recommendations: RecommendationCard[] = [
  {
    id: "rec_legal",
    category: "Legal",
    title: "FDIC Audit Preparedness",
    desc: "Map active compliance hooks to sponsor bank contracts to guarantee SLA requirements.",
    action: "Deploy FDIC audit checks",
    deepAuditLogs: [
      "Targeting schema endpoint: https://api.sponsorbank.com/v1/compliance",
      "Analyzing request payloads against FDIC guidelines Section 343...",
      "Found 4 mandatory fields matching transaction insurance criteria.",
      "Result: Automatic verification scripts compiled successfully (94.2% match rate).",
    ],
  },
  {
    id: "rec_tech",
    category: "Technology",
    title: "Secure API Sandbox Architecture",
    desc: "Construct an isolated simulation sandbox environment allowing design partners to verify schema compliance without exposing database parameters.",
    action: "Generate Sandbox specs",
    deepAuditLogs: [
      "Initializing environment variables for secure sandbox docker instance...",
      "Provisioning isolated RDS mockup databases...",
      "Applying TLS 1.3 protocol validation criteria...",
      "Result: Isolated security audit wrapper complete. Sandbox is ready for deploy.",
    ],
  },
  {
    id: "rec_funding",
    category: "Funding",
    title: "NSF SBIR Topic Mapping",
    desc: "The National Science Foundation matches your compliance engine at 91% for their Financial Data Security grant ($275,000). Applications close in 42 days.",
    action: "Draft Grant Proposal",
    deepAuditLogs: [
      "Parsing NSF SBIR Phase I technical requirements PDF...",
      "Matching keyphrase 'Autonomous Data Integrity and Regulatory Audit Automation'...",
      "Alignment Index matches at 91.4% passing score.",
      "Result: Generated 4-page grant outline containing technical risk mitigation maps.",
    ],
  },
  {
    id: "rec_growth",
    category: "Growth",
    title: "Volumetric Pricing Models",
    desc: "Shift from flat license seats to volumetric usage tiers. Charging based on transaction scanning volume yields 3x revenue upside.",
    action: "Model pricing cap structures",
    deepAuditLogs: [
      "Simulating volume checks for 3 design partner cohorts (Tier A, Tier B, Tier C)...",
      "Mapping monthly scans against API cost overhead...",
      "Marginal profit calculations forecast at 94.6% operating margin.",
      "Result: Volumetric billing rules generated for Stripe Webhook dispatchers.",
    ],
  },
];

export default function AIRecommendationCenter() {
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("All");

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const startAnalysis = (rec: RecommendationCard) => {
    setAnalyzingId(rec.id);
    setTerminalLogs(["Connecting strategy compile engines..."]);
    
    rec.deepAuditLogs.forEach((log, idx) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, log]);
      }, (idx + 1) * 800);
    });
  };

  const categories = ["All", "Legal", "Technology", "Funding", "Growth"];
  
  const filteredRecs = activeTab === "All" 
    ? recommendations 
    : recommendations.filter(r => r.category === activeTab);

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header Info */}
      <div className="border-b border-white/5 pb-2 mb-1 flex justify-between items-center px-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">AI Action Recommendation Center</h3>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase border transition-all cursor-pointer ${
              activeTab === cat ? "bg-accent-blue/15 border-accent-blue/40 text-white" : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredRecs.map((rec) => {
          const isBookmarked = !!bookmarked[rec.id];
          const isAnalyzing = analyzingId === rec.id;

          return (
            <motion.div
              key={rec.id}
              layout
              className="apple-glass p-5 bg-[#08080f]/50 flex flex-col justify-between min-h-[170px] border-white/5"
            >
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-accent-blue/15 text-accent-blue border border-accent-blue/20 uppercase tracking-wider">
                    {rec.category}
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleBookmark(rec.id)}
                      className={`p-1.5 rounded border transition-colors cursor-pointer ${
                        isBookmarked ? "border-accent-purple/20 bg-accent-purple/10 text-accent-purple" : "border-white/5 text-slate-500 hover:text-white"
                      }`}
                    >
                      {isBookmarked ? <BookmarkCheck size={11} /> : <Bookmark size={11} />}
                    </button>
                    <button className="p-1.5 rounded border border-white/5 text-slate-500 hover:text-white transition-colors cursor-pointer">
                      <Share2 size={11} />
                    </button>
                  </div>
                </div>

                <h4 className="text-xs font-bold text-white tracking-wide mt-1">{rec.title}</h4>
                <p className="text-[10.5px] text-slate-400 leading-relaxed font-semibold">{rec.desc}</p>
              </div>

              {/* Action buttons */}
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => startAnalysis(rec)}
                  className="text-[9px] font-mono text-slate-400 hover:text-accent-cyan flex items-center gap-1.5 uppercase tracking-wider cursor-pointer self-start"
                >
                  <Terminal size={10} /> Generate Deeper Analysis
                </button>
                
                <button className="text-[10px] font-bold text-accent-cyan hover:underline flex items-center gap-1.5 uppercase tracking-wider cursor-pointer self-start">
                  {rec.action} <ArrowRight size={10} />
                </button>
              </div>

              {/* Terminal Diagnostics popover */}
              <AnimatePresence>
                {isAnalyzing && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.5 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setAnalyzingId(null)}
                      className="fixed inset-0 bg-black/60 z-40 pointer-events-auto"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 30 }}
                      className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] max-w-full apple-glass p-5 bg-[#05050a]/98 border border-accent-cyan/30 z-50 rounded-2xl flex flex-col gap-3.5 pointer-events-auto shadow-[0_0_40px_rgba(6,182,212,0.2)]"
                    >
                      {/* Header */}
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <div className="flex items-center gap-1.5 text-xs text-accent-cyan font-mono font-bold uppercase tracking-wider">
                          <Activity size={12} className="animate-pulse" /> Diagnostics Terminal
                        </div>
                        <button
                          onClick={() => setAnalyzingId(null)}
                          className="p-1 rounded text-slate-500 hover:text-white transition-colors cursor-pointer"
                        >
                          Close
                        </button>
                      </div>

                      {/* Log Screen */}
                      <div className="w-full h-44 bg-black/80 rounded-xl p-3 font-mono text-[10px] leading-relaxed text-accent-emerald overflow-y-auto flex flex-col gap-1.5 border border-white/5 select-text">
                        {terminalLogs.map((log, idx) => (
                          <div key={idx} className="flex gap-1.5 items-start">
                            <span className="text-slate-600 shrink-0 select-none">&gt;</span>
                            <span className={idx === 0 ? "text-accent-purple font-bold animate-pulse" : ""}>
                              {log}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => setAnalyzingId(null)}
                        className="w-full py-2.5 bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/20 rounded-xl text-center text-xs font-bold text-white transition-colors cursor-pointer uppercase tracking-wider"
                      >
                        Accept audit findings
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
