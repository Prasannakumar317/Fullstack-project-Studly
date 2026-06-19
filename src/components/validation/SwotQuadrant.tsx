"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, CheckCircle, AlertTriangle, Lightbulb, Skull } from "lucide-react";

interface SwotItem {
  title: string;
  points: string[];
  icon: React.ComponentType<{ className?: string; size?: number | string }>;
  color: string;
  glow: string;
}

const defaultSwotData: Record<string, SwotItem> = {
  strengths: {
    title: "Strengths",
    points: [
      "Autonomous real-time compliance validation API loops.",
      "Developer-centric sandbox integrations.",
      "High founder efficiency via vetted legal frameworks.",
    ],
    icon: CheckCircle,
    color: "text-accent-emerald bg-accent-emerald/10 border-accent-emerald/20",
    glow: "rgba(16, 185, 129, 0.25)",
  },
  weaknesses: {
    title: "Weaknesses",
    points: [
      "High reliance on third-party banking compliance schemas.",
      "Requires continuous monitoring parameters.",
      "Limited historical data auditing records.",
    ],
    icon: AlertTriangle,
    color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
    glow: "rgba(234, 179, 8, 0.25)",
  },
  opportunities: {
    title: "Opportunities",
    points: [
      "Expanding banking-as-a-service compliance auditing needs.",
      "Non-dilutive grant integrations (NSF SBIR aligns at 91%).",
      "Drafting SAFEs for pre-seed syndicates.",
    ],
    icon: Lightbulb,
    color: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20",
    glow: "rgba(6, 182, 212, 0.25)",
  },
  threats: {
    title: "Threats",
    points: [
      "Aggressive domain targeting by stealth-stage KYC competitors.",
      "Rapid updates in regional FDIC guidelines.",
      "Investor matching latency.",
    ],
    icon: Skull,
    color: "text-red-400 bg-red-500/10 border-red-500/20",
    glow: "rgba(239, 68, 68, 0.25)",
  },
};

export default function SwotQuadrant() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const toggleExpand = (key: string) => {
    setActiveKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full select-none">
      {Object.entries(defaultSwotData).map(([key, item]) => {
        const Icon = item.icon;
        const isExpanded = activeKey === key;

        return (
          <motion.div
            key={key}
            layout
            onClick={() => toggleExpand(key)}
            className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden bg-white/[0.01] border-white/5 hover:border-white/12 ${
              isExpanded ? "md:col-span-2 shadow-2xl bg-white/[0.02] border-white/15" : ""
            }`}
            style={{
              boxShadow: isExpanded ? `0 12px 40px -10px rgba(0, 0, 0, 0.6), 0 0 25px ${item.glow}` : "none",
            }}
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${item.color}`}>
                    <Icon size={14} />
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">{item.title}</h3>
                </div>
                
                <button className="text-slate-500 hover:text-white transition-colors cursor-pointer">
                  {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                </button>
              </div>

              {/* Point lists (Expanded vs Summary) */}
              <div className="mt-3 flex flex-col gap-2.5">
                <AnimatePresence initial={false}>
                  {isExpanded ? (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="text-xs text-slate-300 list-disc list-inside leading-relaxed flex flex-col gap-2 pl-1.5"
                    >
                      {item.points.map((p, idx) => (
                        <li key={idx} className="marker:text-slate-600">
                          {p}
                        </li>
                      ))}
                    </motion.ul>
                  ) : (
                    <p className="text-xs text-slate-400 leading-normal line-clamp-1">
                      {item.points[0]}
                    </p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
