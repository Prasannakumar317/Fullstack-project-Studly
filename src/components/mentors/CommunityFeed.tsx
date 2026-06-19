"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, Calendar, Sparkles, MessageSquare, Award, ArrowUpRight, ChevronRight } from "lucide-react";

interface FeedItem {
  id: string;
  type: "AMA" | "Webinar" | "Article" | "Office Hours";
  title: string;
  host: string;
  hostOrg: string;
  time: string;
  description: string;
  attendeesCount?: number;
}

const UPCOMING_AMAS = [
  { label: "Fintech compliance loops", time: "Jun 23, 10:00 AM (PST)", host: "Sarah Jenkins" },
  { label: "AI compiled memory mapping", time: "Jun 24, 02:00 PM (PST)", host: "Dr. Aris Thorne" },
  { label: "SAFE note venture allocations", time: "Jun 26, 11:30 AM (EST)", host: "Roelof Botha" }
];

const DEFAULT_FEED: FeedItem[] = [
  {
    id: "feed_1",
    type: "AMA",
    title: "Navigating Delaware Sandbox Licensing Ledger Audits",
    host: "Sarah Jenkins",
    hostOrg: "Vektor Labs",
    time: "Tomorrow @ 10:00 AM (PST)",
    description: "Live Q&A covering Delaware automated ledgers compliance, pricing schemas, and banking node latency constraints. Bring raw system latency logs.",
    attendeesCount: 42
  },
  {
    id: "feed_2",
    type: "Webinar",
    title: "Scaling early SaaS API volume tier metrics",
    host: "Meera Nair",
    hostOrg: "FinFlow Scaler",
    time: "Jun 24, 04:00 PM (IST)",
    description: "Tactical masterclass showing how we scaled FinFlow's transaction volume. Breakdown of pricing caps limits and subscription retention cohorts.",
    attendeesCount: 156
  },
  {
    id: "feed_3",
    type: "Article",
    title: "Founders Handbook: Co-founder vesting post SAFE conversions",
    host: "Roelof Botha",
    hostOrg: "Sequoia Capital",
    time: "Published 2 hours ago",
    description: "Deep dive analyzing SAFEs post-money dilution conversion multipliers. Safeguard early co-founder equity percentages and avoid common seed allocation gotchas.",
  },
  {
    id: "feed_4",
    type: "Office Hours",
    title: "1-on-1 AI Agent Architecture compiler audits",
    host: "Dr. Aris Thorne",
    hostOrg: "Stanford AI Lab",
    time: "Jun 25, 03:00 PM (EST)",
    description: "Open office hours checks. Pitch compiler schemas, LLM weight persistence loops, and caching latency graphs for personal critique.",
    attendeesCount: 8
  }
];

export default function CommunityFeed() {
  const [feed, setFeed] = useState<FeedItem[]>(DEFAULT_FEED);
  const [toast, setToast] = useState<string | null>(null);

  const handleRegister = (title: string) => {
    setToast(`Successfully registered for: ${title}`);
    setTimeout(() => setToast(null), 3000);
  };

  const getBadgeColor = (type: FeedItem["type"]) => {
    switch (type) {
      case "AMA": return "text-accent-cyan bg-accent-cyan/5 border-accent-cyan/10";
      case "Webinar": return "text-accent-purple bg-accent-purple/5 border-accent-purple/10";
      case "Office Hours": return "text-accent-emerald bg-accent-emerald/5 border-accent-emerald/10";
      case "Article": return "text-white bg-white/5 border-white/10";
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 text-left relative pointer-events-auto">
      
      {/* Horizontal marquee stock-ticker of upcoming events */}
      <div className="w-full bg-[#04040e]/60 border border-white/5 rounded-2xl py-2 px-4 overflow-hidden flex items-center gap-6 select-none font-mono text-[8px]">
        <div className="flex items-center gap-1 text-slate-500 font-bold uppercase shrink-0">
          <Radio size={10} className="text-accent-cyan animate-pulse" />
          Live Office Hours Scheduled:
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
            {UPCOMING_AMAS.concat(UPCOMING_AMAS).map((ama, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-slate-400 font-bold">
                {ama.host} ({ama.label})
                <span className="text-accent-cyan font-bold">
                  {ama.time}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main feed cards panel */}
      <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-2 h-2 bg-accent-cyan rounded-full animate-ping" />
              <span className="relative w-2.5 h-2.5 bg-accent-cyan rounded-full" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                Advisory Community Feed
              </h3>
              <p className="text-[9.5px] text-slate-500 font-mono mt-0.5">
                Join live webinars, AMAs, and read expert reviews
              </p>
            </div>
          </div>
        </div>

        {/* Feed list scrollbox */}
        <div className="flex flex-col gap-3 h-[340px] overflow-y-auto pr-1">
          {feed.map((item) => (
            <div
              key={item.id}
              className="p-3.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl transition-all flex flex-col gap-2.5 font-mono"
            >
              {/* Card Header stats */}
              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[7.5px] font-black uppercase px-2 py-0.5 rounded border ${getBadgeColor(item.type)}`}>
                    {item.type}
                  </span>
                  <span className="text-[8.5px] text-slate-500 font-bold">
                    By <span className="text-white font-extrabold">{item.host}</span> ({item.hostOrg})
                  </span>
                </div>

                <span className="text-[7.5px] text-slate-500 font-bold">
                  {item.time}
                </span>
              </div>

              {/* Title */}
              <div>
                <h4 className="text-[10px] font-black text-white uppercase leading-normal tracking-wide flex justify-between items-center group">
                  {item.title}
                </h4>
                <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Action register */}
              {item.type !== "Article" && (
                <div className="flex justify-between items-center border-t border-white/5 pt-2.5 mt-0.5">
                  <span className="text-[7.5px] text-slate-500 font-bold uppercase">
                    {item.attendeesCount || 20} founders registered
                  </span>
                  <button
                    onClick={() => handleRegister(item.title)}
                    className="px-2.5 py-1 text-[8.5px] font-black font-mono text-accent-cyan bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/20 rounded-md transition-all uppercase tracking-wider flex items-center gap-0.5"
                  >
                    Register Seat <ArrowUpRight size={10} />
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

      {/* Local Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 right-6 p-3 bg-[#08081a] border border-accent-cyan/35 text-accent-cyan font-mono text-[9px] font-bold uppercase rounded-lg z-50 shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
