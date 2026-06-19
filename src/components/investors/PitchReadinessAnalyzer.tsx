"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Award, AlertTriangle, CheckCircle, ChevronRight, Sparkles, TrendingUp, DollarSign } from "lucide-react";

interface AuditItem {
  id: string;
  category: "deck" | "traction" | "financials";
  label: string;
  weight: number;
  completed: boolean;
  tip: string;
}

export default function PitchReadinessAnalyzer() {
  const [items, setItems] = useState<AuditItem[]>([
    // Pitch Deck (35% total weight)
    { id: "item_1", category: "deck", label: "Clear Problem-Solution Hook", weight: 8, completed: true, tip: "Open with a relatable story or massive macro statistic." },
    { id: "item_2", category: "deck", label: "TAM / SAM / SOM Market Sizing", weight: 9, completed: true, tip: "Break down bottom-up calculations, not just top-down Gartner stats." },
    { id: "item_3", category: "deck", label: "Founder-Market Fit Validation", weight: 8, completed: false, tip: "Elaborate on why your specific team has a unique edge to solve this." },
    { id: "item_4", category: "deck", label: "Competitive Landscape Matrix", weight: 10, completed: true, tip: "Use a feature matrix. Avoid placing competitors as simple quadrants." },
    
    // Traction (35% total weight)
    { id: "item_5", category: "traction", label: "Validated User Retention / MoM Growth", weight: 12, completed: true, tip: "Highlight 15%+ MoM growth rates or strong user retention cohorts." },
    { id: "item_6", category: "traction", label: "Customer Acquisition Cost (CAC) vs LTV", weight: 13, completed: false, tip: "Prove LTV is at least 3x CAC using real channel cost attribution." },
    { id: "item_7", category: "traction", label: "Enterprise Letter of Intents (LOIs)", weight: 10, completed: false, tip: "Secure 2-3 soft commitments or paid pilot agreements for B2B validation." },
    
    // Financials (30% total weight)
    { id: "item_8", category: "financials", label: "18-Month Capital Use Plan", weight: 10, completed: true, tip: "Clearly divide funds between Engineering, Marketing, Operations, and Reserve." },
    { id: "item_9", category: "financials", label: "Detailed 3-5 Year Financial Forecast", weight: 10, completed: false, tip: "Provide variable cost models showing clear gross margin escalation." },
    { id: "item_10", category: "financials", label: "Cap Table Share Distribution", weight: 10, completed: true, tip: "Confirm post-money dilution sits between 15% and 25% for seed." },
  ]);

  const [activeCategory, setActiveCategory] = useState<"all" | "deck" | "traction" | "financials">("all");
  const [overallScore, setOverallScore] = useState(0);

  // Recalculate score whenever checklist changes
  useEffect(() => {
    const totalWeight = items.reduce((acc, item) => acc + item.weight, 0);
    const completedWeight = items
      .filter((item) => item.completed)
      .reduce((acc, item) => acc + item.weight, 0);
    
    const score = Math.round((completedWeight / totalWeight) * 100);
    setOverallScore(score);
  }, [items]);

  const toggleItem = (id: string) => {
    setItems(items.map((item) => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const getCategoryProgress = (cat: "deck" | "traction" | "financials") => {
    const catItems = items.filter((i) => i.category === cat);
    const completed = catItems.filter((i) => i.completed).length;
    return Math.round((completed / catItems.length) * 100);
  };

  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter((i) => i.category === activeCategory);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-accent-emerald stroke-accent-emerald";
    if (score >= 55) return "text-accent-cyan stroke-accent-cyan";
    return "text-accent-purple stroke-accent-purple";
  };

  const incompleteItems = items.filter((item) => !item.completed);

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      
      {/* 2-Column Split: Dynamic Dials/Stats & Interactive Audit */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Score & Category Progress Dials */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col items-center gap-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-accent-cyan/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="w-full flex items-center justify-between">
              <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                <Award size={14} className="text-accent-cyan" />
                AI Readiness Rating
              </h3>
              <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">
                Audit Mode: Live
              </span>
            </div>

            {/* Main Radial Dial */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Track circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-white/[0.03] fill-transparent"
                  strokeWidth="8"
                />
                {/* Score Fill circle */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  className={`fill-transparent ${getScoreColor(overallScore)} transition-colors duration-500`}
                  strokeWidth="8"
                  strokeDasharray="263.8"
                  animate={{ strokeDashoffset: 263.8 - (263.8 * overallScore) / 100 }}
                  transition={{ type: "spring", stiffness: 40, damping: 12 }}
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white tracking-tighter leading-none font-mono">
                  {overallScore}%
                </span>
                <span className="text-[7.5px] font-mono text-slate-500 font-bold uppercase tracking-wider mt-1.5">
                  {overallScore >= 80 ? "Venture Ready" : overallScore >= 55 ? "Needs Tweaks" : "Action Required"}
                </span>
              </div>
            </div>

            {/* Sector Dials */}
            <div className="w-full flex flex-col gap-2.5 font-mono text-[9px] border-t border-white/5 pt-4">
              
              {/* Category 1: Pitch Deck */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <FileText size={10} className="text-accent-purple" />
                    PITCH DECK COHERENCE
                  </span>
                  <span>{getCategoryProgress("deck")}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.02] border border-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${getCategoryProgress("deck")}%` }}
                    className="h-full bg-accent-purple rounded-full"
                  />
                </div>
              </div>

              {/* Category 2: Traction */}
              <div className="flex flex-col gap-1 mt-1">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <TrendingUp size={10} className="text-accent-cyan" />
                    TRACTION & VELOCITY
                  </span>
                  <span>{getCategoryProgress("traction")}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.02] border border-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${getCategoryProgress("traction")}%` }}
                    className="h-full bg-accent-cyan rounded-full"
                  />
                </div>
              </div>

              {/* Category 3: Financials */}
              <div className="flex flex-col gap-1 mt-1">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span className="flex items-center gap-1">
                    <DollarSign size={10} className="text-accent-emerald" />
                    FINANCIAL MODEL INTEGRITY
                  </span>
                  <span>{getCategoryProgress("financials")}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.02] border border-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${getCategoryProgress("financials")}%` }}
                    className="h-full bg-accent-emerald rounded-full"
                  />
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Right Side: Interactive Checklist & Recommendations */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full">
            
            {/* Filters Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <Sparkles size={14} className="text-accent-purple" />
                  Readiness Audit Checklist
                </h3>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-1 bg-white/[0.02] border border-white/5 p-0.5 rounded-lg">
                {(["all", "deck", "traction", "financials"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 py-1 text-[8.5px] font-bold font-mono uppercase rounded-md transition-all ${
                      activeCategory === cat 
                        ? "bg-white/5 text-white border border-white/10" 
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Checklist items list */}
            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    onClick={() => toggleItem(item.id)}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer select-none ${
                      item.completed 
                        ? "bg-emerald-500/[0.01] border-emerald-500/10 hover:border-emerald-500/20" 
                        : "bg-white/[0.01] border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center">
                        {item.completed ? (
                          <CheckCircle size={15} className="text-accent-emerald fill-accent-emerald/10" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-md border border-white/20 hover:border-white/40 transition-colors" />
                        )}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className={`text-[10px] font-mono font-bold leading-tight ${item.completed ? "text-slate-400 line-through" : "text-white"}`}>
                          {item.label}
                        </span>
                        <span className="text-[7.5px] font-mono text-slate-500 mt-0.5">
                          {item.category.toUpperCase()} • IMPACT: {item.weight}% WEIGHT
                        </span>
                      </div>
                    </div>

                    <span className={`text-[8px] font-mono px-2 py-0.5 rounded uppercase font-black ${
                      item.category === "deck" 
                        ? "bg-purple-500/5 text-purple-400 border border-purple-500/10" 
                        : item.category === "traction" 
                        ? "bg-cyan-500/5 text-cyan-400 border border-cyan-500/10" 
                        : "bg-emerald-500/5 text-emerald-400 border border-emerald-500/10"
                    }`}>
                      {item.category}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Bottom Section: AI Strategic Recommendations */}
            <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
              <h4 className="text-[9.5px] font-black font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles size={11} className="text-accent-cyan animate-pulse" />
                AI Strategy Recommendations
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {incompleteItems.slice(0, 2).map((item) => (
                  <div key={`rec_${item.id}`} className="p-3 bg-red-500/[0.01] border border-red-500/10 rounded-2xl flex gap-2.5 text-left font-mono">
                    <AlertTriangle size={14} className="text-accent-purple shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[9px] font-black text-slate-300 uppercase leading-none">
                        CRITICAL GAP: {item.label}
                      </div>
                      <p className="text-[8.5px] text-slate-500 mt-1 leading-normal">
                        {item.tip}
                      </p>
                    </div>
                  </div>
                ))}
                
                {incompleteItems.length === 0 && (
                  <div className="col-span-2 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-2.5 text-left font-mono">
                    <CheckCircle size={15} className="text-accent-emerald" />
                    <div>
                      <div className="text-[9.5px] font-black text-white uppercase leading-none">
                        ALL PITCH TARGETS MET!
                      </div>
                      <p className="text-[8.5px] text-slate-500 mt-1">
                        Your deck matches maximum VC allocation indices. Go send out those intros!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
