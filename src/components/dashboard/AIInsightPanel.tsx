"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Bookmark, EyeOff, MessageSquare, ChevronDown, Award, AlertTriangle, Lightbulb } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";
import { MagneticButton } from "../ui/MagneticButton";

interface Insight {
  id: string;
  type: string;
  title: string;
  desc: string;
  impact: string;
  category: string;
  isBookmarked: boolean;
}

const initialInsights: Insight[] = [
  {
    id: "insight_1",
    type: "competitor",
    title: "New Competitor Signal",
    desc: "A stealth-stage compliance platform registered a domain targeting 'fintech KYC auditing'. We recommend prioritizing your proprietary banking API integration data moat.",
    impact: "Medium",
    category: "Competitor Alert",
    isBookmarked: false,
  },
  {
    id: "insight_2",
    type: "funding",
    title: "NSF SBIR Phase I Grant Matching",
    desc: "Matching algorithm identifies a 91% alignment with NSF's 'Financial Data Security and Privacy' non-dilutive topic ($275,000). Applications close in 42 days.",
    impact: "High",
    category: "Funding Match",
    isBookmarked: true,
  },
  {
    id: "insight_3",
    type: "product",
    title: "Runway & Hiring Optimization",
    desc: "Based on your pre-seed target runway (18 months), AI suggests delaying dedicated in-house legal hires and utilizing vetted STUDLYF legal frameworks to conserve $12k/mo.",
    impact: "High",
    category: "Growth Recommendation",
    isBookmarked: false,
  },
];

export default function AIInsightPanel() {
  const [insights, setInsights] = useState<Insight[]>(initialInsights);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleBookmark = (id: string) => {
    setInsights((prev) =>
      prev.map((i) => (i.id === id ? { ...i, isBookmarked: !i.isBookmarked } : i))
    );
  };

  const dismissInsight = (id: string) => {
    setInsights((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <GlassCard glowColor="purple" interactive={false} className="p-6 bg-[#08080f]/75 border-white/5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent-purple/15 border border-accent-purple/30 flex items-center justify-center text-accent-purple">
            <Sparkles size={16} />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">AI Copilot Recommendations</h3>
            <p className="text-[10px] text-slate-500 font-medium uppercase mt-0.5">Real-time matching logs</p>
          </div>
        </div>
        <span className="text-[10px] font-bold text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded border border-accent-purple/20">
          {insights.length} Matches Found
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {insights.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-10 text-xs text-slate-500 font-mono tracking-widest"
            >
              ALL COMPLIANCE ALERTS CLEARED.
            </motion.div>
          ) : (
            insights.map((insight) => {
              const isExpanded = expandedId === insight.id;
              return (
                <motion.div
                  key={insight.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-white/5 bg-white/[0.01] overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div className="flex gap-3 items-start flex-1 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : insight.id)}>
                      {/* Icon */}
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                        {insight.type === "competitor" && <AlertTriangle size={14} className="text-yellow-500" />}
                        {insight.type === "funding" && <Award size={14} className="text-accent-blue" />}
                        {insight.type === "product" && <Lightbulb size={14} className="text-accent-purple" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white leading-normal">{insight.title}</span>
                          <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${
                            insight.impact === "High" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                          }`}>
                            {insight.impact} Priority
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mt-1">
                          {insight.category}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => toggleBookmark(insight.id)}
                        className={`w-7 h-7 rounded bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer ${
                          insight.isBookmarked ? "text-accent-purple border-accent-purple/30" : "text-slate-400"
                        }`}
                      >
                        <Bookmark size={12} className={insight.isBookmarked ? "fill-accent-purple/20" : ""} />
                      </button>
                      <button
                        onClick={() => dismissInsight(insight.id)}
                        className="w-7 h-7 rounded bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <EyeOff size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Body description (Expandable) */}
                  <div className="px-4 pb-4 pl-15">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {insight.desc}
                    </p>
                    
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-3"
                      >
                        <MagneticButton variant="glass" size="sm" className="text-[10px] font-bold">
                          <MessageSquare size={10} /> Ask Follow-Up
                        </MagneticButton>
                        <a href="#funding">
                          <MagneticButton variant="glow" size="sm" className="text-[10px] font-bold">
                            Generate Action Plan
                          </MagneticButton>
                        </a>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
