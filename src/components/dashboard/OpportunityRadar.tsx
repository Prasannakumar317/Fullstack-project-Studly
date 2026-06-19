"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Radio, Rocket, Trophy, Cpu, Bell, BellOff } from "lucide-react";

interface RadarOpportunity {
  id: string;
  title: string;
  category: string; // "Accelerator" | "Competition" | "Program"
  date: string;
  perk: string;
}

interface OpportunityRadarProps {
  opportunities?: RadarOpportunity[];
}

const defaultOpportunities: RadarOpportunity[] = [
  {
    id: "radar_1",
    title: "Y Combinator W27 Batch Applications",
    category: "Accelerator",
    date: "Deadline: Sep 1, 2026",
    perk: "$500k standard terms funding",
  },
  {
    id: "radar_2",
    title: "TechCrunch Disrupt Startup Battlefield",
    category: "Competition",
    date: "Oct 12-14, 2026",
    perk: "$100,000 equity-free prize",
  },
  {
    id: "radar_3",
    title: "AWS GenAI Accelerator Program",
    category: "Program",
    date: "Apply by Jul 30, 2026",
    perk: "$200,000 computing credits",
  },
];

export default function OpportunityRadar({ opportunities = defaultOpportunities }: OpportunityRadarProps) {
  const [reminders, setReminders] = useState<Record<string, boolean>>({});

  const toggleReminder = (id: string) => {
    setReminders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "accelerator":
        return <Rocket size={12} className="text-accent-purple" />;
      case "competition":
        return <Trophy size={12} className="text-accent-cyan" />;
      case "program":
      default:
        return <Cpu size={12} className="text-accent-emerald" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.25 }}
      className="glass-panel p-6 rounded-2xl flex flex-col h-full relative"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <Radio size={18} className="text-accent-purple animate-pulse" />
            Opportunity Radar
          </h2>
          <p className="text-xs text-slate-400">Deadlines and fast-track accelerator access</p>
        </div>
      </div>

      {/* Feed list */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1 hide-scrollbar">
        {opportunities.map((opp) => {
          const isReminded = !!reminders[opp.id];

          return (
            <div
              key={opp.id}
              className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-start gap-3.5 group relative"
            >
              {/* Category Icon Shell */}
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                {getCategoryIcon(opp.category)}
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-slate-400">
                    {opp.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">{opp.date}</span>
                </div>
                <h3 className="text-xs font-bold text-white tracking-wide mt-1.5 group-hover:text-accent-purple transition-colors line-clamp-1">
                  {opp.title}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed truncate">
                  Perk: <span className="text-white font-semibold">{opp.perk}</span>
                </p>
              </div>

              {/* Set Reminder Button */}
              <button
                onClick={() => toggleReminder(opp.id)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  isReminded
                    ? "border-accent-purple/20 bg-accent-purple/10 text-accent-purple"
                    : "border-white/5 bg-transparent text-slate-500 hover:text-white hover:bg-white/5"
                }`}
                title={isReminded ? "Remove Reminder" : "Set Reminder"}
              >
                {isReminded ? <Bell size={12} /> : <BellOff size={12} />}
              </button>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
