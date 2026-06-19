"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, FileText, UserPlus, Layers, History } from "lucide-react";

interface ActivityItem {
  id: string;
  title: string;
  desc: string;
  time: string;
}

interface ActivityTimelineProps {
  activities?: ActivityItem[];
}

const defaultActivities: ActivityItem[] = [
  {
    id: "act_1",
    title: "AI Validation Audit Generated",
    desc: "Market viability index calculated at 94.2% passing score.",
    time: "2 hours ago",
  },
  {
    id: "act_2",
    title: "SAFE Legal Template Created",
    desc: "Vektor AI pre-seed standard SAFE template downloaded.",
    time: "1 day ago",
  },
  {
    id: "act_3",
    title: "Investor Match Identified",
    desc: "Gradient Ventures matching profile saved by AI copilot.",
    time: "2 days ago",
  },
  {
    id: "act_4",
    title: "Ecosystem Workspace Provisioned",
    desc: "STUDLYF founder operating panel created.",
    time: "3 days ago",
  },
];

export default function ActivityTimeline({ activities = defaultActivities }: ActivityTimelineProps) {
  const getActivityIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("audit") || t.includes("validation")) {
      return <Sparkles size={11} className="text-accent-blue" />;
    } else if (t.includes("legal") || t.includes("safe") || t.includes("template")) {
      return <FileText size={11} className="text-accent-purple" />;
    } else if (t.includes("investor") || t.includes("match")) {
      return <UserPlus size={11} className="text-accent-cyan" />;
    } else {
      return <Layers size={11} className="text-accent-emerald" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
      className="glass-panel p-6 rounded-2xl flex flex-col h-full relative"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <History size={18} className="text-accent-emerald" />
            Activity Log
          </h2>
          <p className="text-xs text-slate-400">Chronological history of startup validation milestones</p>
        </div>
      </div>

      {/* Timeline wrapper */}
      <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar relative">
        <div className="absolute left-[15px] top-2 bottom-6 w-[1px] bg-white/5" />

        <div className="flex flex-col gap-6">
          {activities.map((act, idx) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex items-start gap-4 relative group"
            >
              {/* Node Icon */}
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center shrink-0 z-10 group-hover:border-white/15 transition-all">
                <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center">
                  {getActivityIcon(act.title)}
                </div>
              </div>

              {/* Node Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xs font-bold text-slate-200 tracking-wide group-hover:text-white transition-colors">
                    {act.title}
                  </h3>
                  <span className="text-[9px] text-slate-500 font-semibold">{act.time}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
