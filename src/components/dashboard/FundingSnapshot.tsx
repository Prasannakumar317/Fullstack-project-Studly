"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Bookmark, BookmarkCheck, ExternalLink, Sparkles, Check } from "lucide-react";

interface FundOpportunity {
  id: string;
  name: string;
  provider: string;
  amount: string;
  type: string;
  matchRate: number;
  deadline: string;
}

interface FundingSnapshotProps {
  opportunities?: FundOpportunity[];
}

const defaultOpportunities: FundOpportunity[] = [
  {
    id: "fund_1",
    name: "NSF SBIR Phase I Grant",
    provider: "National Science Foundation",
    amount: "$275,000",
    type: "Non-Dilutive Grant",
    matchRate: 91,
    deadline: "Aug 12, 2026",
  },
  {
    id: "fund_2",
    name: "Vercel Startup Accelerator",
    provider: "Vercel Ventures",
    amount: "$150,000 + Credits",
    type: "Accelerator Equity",
    matchRate: 88,
    deadline: "Jul 28, 2026",
  },
  {
    id: "fund_3",
    name: "Pre-Seed Allocation Syndicate",
    provider: "Gradient Ventures Match",
    amount: "$500,000 SAFE",
    type: "Venture Capital",
    matchRate: 84,
    deadline: "Rolling",
  },
];

export default function FundingSnapshot({ opportunities = defaultOpportunities }: FundingSnapshotProps) {
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({
    fund_1: true, // Mark NSF SBIR as pre-bookmarked to match AIInsightPanel state
  });
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleApply = (id: string) => {
    if (appliedIds[id]) return;
    setApplyingId(id);
    // Simulate API apply payload delay
    setTimeout(() => {
      setApplyingId(null);
      setAppliedIds((prev) => ({ ...prev, [id]: true }));
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
      className="glass-panel p-6 rounded-2xl flex flex-col h-full relative"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <Compass size={18} className="text-accent-cyan" />
            Funding Navigator
          </h2>
          <p className="text-xs text-slate-400">Curated non-dilutive and venture matches</p>
        </div>
      </div>

      {/* Cards list */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1 hide-scrollbar">
        {opportunities.map((opp) => {
          const isBookmarked = !!bookmarks[opp.id];
          const isApplying = applyingId === opp.id;
          const isApplied = !!appliedIds[opp.id];

          return (
            <div
              key={opp.id}
              className="p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex flex-col gap-3 group relative overflow-hidden"
            >
              {/* Top Row: Provider and Match rate */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase block">
                    {opp.provider}
                  </span>
                  <h3 className="text-xs font-bold text-white tracking-wide mt-0.5 line-clamp-1">
                    {opp.name}
                  </h3>
                </div>
                {/* AI Match rate badge */}
                <div className="flex items-center gap-1 bg-accent-cyan/10 border border-accent-cyan/20 px-2 py-0.5 rounded text-[10px] text-accent-cyan font-extrabold shadow-sm shrink-0">
                  <Sparkles size={8} className="animate-pulse" />
                  {opp.matchRate}%
                </div>
              </div>

              {/* Middle Row: Amount and Deadline Details */}
              <div className="flex items-center justify-between text-xs py-1 border-y border-white/5 my-0.5">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-semibold">EST. CAPITAL</span>
                  <span className="text-white font-extrabold tracking-tight">{opp.amount}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-slate-500 font-semibold">CLOSING DATE</span>
                  <span className="text-white font-extrabold tracking-tight">{opp.deadline}</span>
                </div>
              </div>

              {/* Bottom Row: Actions */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-400">
                  {opp.type}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(opp.id)}
                    className={`p-2 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                      isBookmarked
                        ? "border-accent-cyan/20 bg-accent-cyan/10 text-accent-cyan"
                        : "border-white/5 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {isBookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                  </button>

                  <button
                    onClick={() => handleApply(opp.id)}
                    disabled={isApplying || isApplied}
                    className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all select-none cursor-pointer ${
                      isApplied
                        ? "bg-accent-emerald/20 border border-accent-emerald/20 text-accent-emerald cursor-default"
                        : isApplying
                        ? "bg-white/10 text-slate-400 border border-white/5 cursor-wait"
                        : "bg-white text-black hover:bg-slate-200 border border-transparent shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check size={11} className="stroke-[3.5]" />
                        Matched
                      </>
                    ) : isApplying ? (
                      "Connecting..."
                    ) : (
                      <>
                        Apply
                        <ExternalLink size={10} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
