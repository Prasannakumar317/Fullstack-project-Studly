"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, Play, Pause, Activity, TrendingUp, Info, Briefcase, Zap } from "lucide-react";

interface ActivityItem {
  id: string;
  category: "allocation" | "milestone" | "hire" | "announcement";
  source: string;
  detail: string;
  timestamp: string;
  impactScore: number; // 0-100 score
}

const SECTOR_METRICS = [
  { label: "B2B SaaS", val: "+4.2%", positive: true },
  { label: "AI Infra", val: "+18.7%", positive: true },
  { label: "Fintech", val: "-1.8%", positive: false },
  { label: "Healthtech", val: "+2.1%", positive: true },
  { label: "Security", val: "+6.5%", positive: true },
];

export default function LiveActivityFeed() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [feed, setFeed] = useState<ActivityItem[]>([
    { id: "act_1", category: "allocation", source: "Sequoia Capital", detail: "Allocated $22M for Series A round in DeepVibe Logic.", timestamp: "Just Now", impactScore: 92 },
    { id: "act_2", category: "announcement", source: "a16z", detail: "Closed new $1.2B AI Infrastructure Fund targeting early stage startups.", timestamp: "2 mins ago", impactScore: 98 },
    { id: "act_3", category: "hire", source: "Apex Ventures", detail: "Appointed Sarah Jenkins as Managing Partner to oversee SaaS portfolios.", timestamp: "12 mins ago", impactScore: 78 },
    { id: "act_4", category: "milestone", source: "CyberScale", detail: "Portfolio startup raised $45M Series B valuation leading cybersecurity sector.", timestamp: "35 mins ago", impactScore: 88 },
    { id: "act_5", category: "allocation", source: "Founders Fund", detail: "Led seed round of $6.5M in autonomous agent network Synthetica AI.", timestamp: "1 hour ago", impactScore: 84 },
    { id: "act_6", category: "announcement", source: "Y Combinator", detail: "Released application counts showing record-high AI tool submissions.", timestamp: "2 hours ago", impactScore: 72 },
  ]);

  const poolRef = useRef<Omit<ActivityItem, "id" | "timestamp">[]>([
    { category: "allocation", source: "Benchmark", detail: "Committed $15M lead ticket for Web3 protocol node validator scaling.", impactScore: 85 },
    { category: "milestone", source: "Orbital Bio", detail: "Received FDA clearance for automated pathology screening software.", impactScore: 94 },
    { category: "hire", source: "Lightspeed", detail: "Welcomed Michael Vance as General Partner for EMEA deeptech investments.", impactScore: 81 },
    { category: "announcement", source: "Khosla Ventures", detail: "Pledged 20% of current fund reserves exclusively for Quantum Cryptography.", impactScore: 96 },
    { category: "allocation", source: "Bessemer", detail: "Closed $8.2M seed extension in serverless database layer EdgeBase.", impactScore: 79 },
    { category: "milestone", source: "FinFlow", detail: "Surpassed $1.5B yearly transactional volume across micro-lending portals.", impactScore: 90 },
    { category: "allocation", source: "Google Ventures", detail: "Led $28M funding round for privacy-first AI dataset processor DataShield.", impactScore: 89 },
  ]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Pick random item from pool
      const randomIndex = Math.floor(Math.random() * poolRef.current.length);
      const template = poolRef.current[randomIndex];
      
      const newActivityItem: ActivityItem = {
        ...template,
        id: `act_${Date.now()}`,
        timestamp: "Just Now"
      };

      setFeed((prevFeed) => {
        // Shift timestamps of previous items
        const updatedFeed = prevFeed.map((item, index) => {
          if (item.timestamp === "Just Now") return { ...item, timestamp: "1 min ago" };
          if (item.timestamp.includes("min ago")) {
            const mins = parseInt(item.timestamp) + 1;
            return { ...item, timestamp: `${mins} mins ago` };
          }
          return item;
        });

        // Limit feed to max 8 items
        return [newActivityItem, ...updatedFeed.slice(0, 7)];
      });
    }, 6000); // add new item every 6 seconds

    return () => clearInterval(interval);
  }, [isPlaying]);

  const getCategoryColor = (cat: ActivityItem["category"]) => {
    switch (cat) {
      case "allocation": return "text-accent-emerald bg-accent-emerald/5 border-accent-emerald/10";
      case "milestone": return "text-accent-cyan bg-accent-cyan/5 border-accent-cyan/10";
      case "hire": return "text-accent-purple bg-accent-purple/5 border-accent-purple/10";
      case "announcement": return "text-white bg-white/5 border-white/10";
    }
  };

  const getImpactBadge = (score: number) => {
    if (score >= 90) return { label: "HIGH VOL", color: "bg-red-500/10 text-red-400 border-red-500/20" };
    if (score >= 80) return { label: "MEDIUM IMPACT", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" };
    return { label: "STABLE", color: "bg-slate-500/10 text-slate-400 border-slate-500/20" };
  };

  return (
    <div className="w-full flex flex-col gap-4 text-left relative pointer-events-auto">
      
      {/* Horizontal mini stock ticker */}
      <div className="w-full bg-[#04040e]/60 border border-white/5 rounded-2xl py-2 px-4 overflow-hidden flex items-center gap-6 select-none font-mono text-[8px]">
        <div className="flex items-center gap-1 text-slate-500 font-bold uppercase shrink-0">
          <Activity size={10} className="text-accent-cyan animate-pulse" />
          Market Yields:
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
            {SECTOR_METRICS.concat(SECTOR_METRICS).map((m, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 text-slate-400 font-bold">
                {m.label} 
                <span className={m.positive ? "text-accent-emerald" : "text-accent-purple"}>
                  {m.val}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Activity Ledgers Feed Box */}
      <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full">
        
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <span className="relative w-2.5 h-2.5 bg-red-500 rounded-full" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                Capital Ledger Announcements
              </h3>
              <p className="text-[9.5px] text-slate-500 font-mono mt-0.5">
                Real-time capital flows and organizational updates
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            title={isPlaying ? "Pause Feed" : "Resume Feed"}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>

        {/* Live Ledger Activity Items */}
        <div className="flex flex-col gap-2.5 h-[340px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {feed.map((act) => {
              const impact = getImpactBadge(act.impactScore);

              return (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, height: 0, y: -20 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="p-3.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl transition-all flex flex-col gap-2 font-mono"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[7.5px] font-black uppercase px-2 py-0.5 rounded border ${getCategoryColor(act.category)}`}>
                        {act.category}
                      </span>
                      <span className="text-[10px] text-white font-black">
                        {act.source}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[7px] font-black px-1.5 py-0.5 border rounded uppercase ${impact.color}`}>
                        {impact.label}
                      </span>
                      <span className="text-[7.5px] text-slate-500 font-bold">
                        {act.timestamp}
                      </span>
                    </div>
                  </div>

                  <p className="text-[9.5px] text-slate-400 font-medium leading-relaxed text-left">
                    {act.detail}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
