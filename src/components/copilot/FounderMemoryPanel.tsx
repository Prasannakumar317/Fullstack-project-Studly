"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, Bookmark, Clock, CheckCircle, AlertTriangle, 
  Sparkles, Calendar, BookOpen, UserCheck, ArrowRight
} from "lucide-react";

interface DecisionLog {
  id: string;
  title: string;
  date: string;
  notes: string;
}

export default function FounderMemoryPanel() {
  const [decisions, setDecisions] = useState<DecisionLog[]>([
    { id: "dec_1", title: "Targeted $500k SAFE Cap", date: "2026-06-19", notes: "Set dilution cap at 18.5% post-money max." },
    { id: "dec_2", title: "Delaware loop setup", date: "2026-06-18", notes: "Sarah Jenkins reviews API sandbox schemas." }
  ]);

  // Bookmarks lists
  const bookmarksList = [
    { label: "Sarah Jenkins", desc: "VC/Tech advisor (Ex-Stripe)" },
    { label: "Apex Ventures", desc: "Seed funding ($250k check)" }
  ];

  // Proactive suggestions and warnings popping up naturally
  const suggestions = [
    { id: "sug_1", type: "warning", text: "Delaware Sandbox API checks fail validation parameters. Ask Sarah Jenkins.", impact: "HIGH RISK" },
    { id: "sug_2", type: "opportunity", text: "Y Combinator W26 Cohort applications close in 5 days.", impact: "ACCELERATOR" },
    { id: "sug_3", type: "insight", text: "Bottom-up TAM calculations completed. Ready to compile into SAFE deck.", impact: "STRENGTH" }
  ];

  return (
    <div className="w-full flex flex-col gap-4 text-left relative pointer-events-auto font-mono text-[9.5px]">
      
      {/* 1. Co-Founder Neural Memory Database */}
      <div className="apple-glass bg-[#080814]/75 border border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="border-b border-white/5 pb-2 flex items-center justify-between">
          <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
            <Database size={13} className="text-accent-purple animate-pulse" />
            Founder Memory Ledgers
          </h4>
          <span className="text-[7.5px] font-bold text-slate-500 uppercase">
            Confidence: 98%
          </span>
        </div>

        {/* Pinned Decisions Timeline */}
        <div className="flex flex-col gap-3">
          <span className="text-slate-500 text-[7px] uppercase font-black tracking-wider block border-b border-white/5 pb-1">Pinned Decisions</span>
          
          <div className="flex flex-col gap-3 relative pl-3.5 border-l border-white/5 ml-1">
            {decisions.map((dec) => (
              <div key={dec.id} className="relative">
                <span className="absolute left-[-18.5px] top-1 w-2 h-2 rounded-full bg-accent-purple border border-black" />
                <div className="text-[9px] font-black text-white uppercase">{dec.title}</div>
                <p className="text-[8.5px] text-slate-500 mt-0.5 font-semibold leading-relaxed">{dec.notes}</p>
                <span className="text-[7px] text-slate-600 block mt-0.5">{dec.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bookmarks */}
        <div className="flex flex-col gap-2 border-t border-white/5 pt-3.5">
          <span className="text-slate-500 text-[7px] uppercase font-black tracking-wider block">Shortlist Bookmarks</span>
          <div className="flex flex-col gap-2 mt-1.5">
            {bookmarksList.map((b, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-white/[0.01] border border-white/5 flex justify-between items-center gap-3">
                <div>
                  <span className="text-white font-bold block">{b.label}</span>
                  <span className="text-[7.5px] text-slate-500 block mt-0.5">{b.desc}</span>
                </div>
                <Bookmark size={10} className="text-accent-cyan fill-accent-cyan/10 shrink-0" />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 2. Proactive Smart Suggestions & Warnings */}
      <div className="apple-glass bg-[#080814]/75 border border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="border-b border-white/5 pb-2">
          <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent-cyan animate-pulse" />
            AI Proactive Signals
          </h4>
        </div>

        <div className="flex flex-col gap-2.5">
          {suggestions.map((sug) => {
            const isWarning = sug.type === "warning";
            const isOpportunity = sug.type === "opportunity";
            
            return (
              <div 
                key={sug.id} 
                className={`p-3 border rounded-2xl flex gap-2.5 items-start ${
                  isWarning 
                    ? "bg-orange-500/[0.01] border-orange-500/10" 
                    : isOpportunity 
                    ? "bg-accent-cyan/[0.01] border-accent-cyan/10" 
                    : "bg-emerald-500/[0.01] border-emerald-500/10"
                }`}
              >
                {isWarning ? (
                  <AlertTriangle size={14} className="text-orange-400 shrink-0 mt-0.5 animate-pulse" />
                ) : (
                  <Sparkles size={14} className={isOpportunity ? "text-accent-cyan shrink-0 mt-0.5" : "text-accent-emerald shrink-0 mt-0.5"} />
                )}

                <div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1 mb-1">
                    <span className="text-[8px] font-black uppercase text-white tracking-wider">
                      {sug.type} Actionable Signal
                    </span>
                    <span className={`text-[6.5px] font-black px-1.5 py-0.2 rounded border ${
                      isWarning 
                        ? "bg-orange-500/10 border-orange-500/20 text-orange-400" 
                        : isOpportunity 
                        ? "bg-cyan-500/10 border-cyan-500/20 text-accent-cyan" 
                        : "bg-emerald-500/10 border-emerald-500/20 text-accent-emerald"
                    }`}>
                      {sug.impact}
                    </span>
                  </div>
                  <p className="text-[8.5px] text-slate-400 font-semibold leading-relaxed">
                    {sug.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
