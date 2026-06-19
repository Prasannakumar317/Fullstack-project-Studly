"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, MapPin, DollarSign, Briefcase, UserCheck, X, Bookmark, ArrowUpRight, ShieldAlert } from "lucide-react";
import PortfolioGalaxy from "./PortfolioGalaxy";
import WarmIntroNetwork from "./WarmIntroNetwork";

interface PortfolioCompany {
  name: string;
  round: "Pre-Seed" | "Seed" | "Series A";
  amount: string;
  industry: string;
  year: number;
  matchFactor: number;
}

interface Investor {
  id: string;
  name: string;
  firm: string;
  role: string;
  type: "VC" | "Angel" | "Corporate" | "Family Office";
  location: string;
  ticketSize: string;
  matchPercentage: number;
  focus: string[];
  reasoning: string;
  responseRate: string;
  bio: string;
  companies: PortfolioCompany[];
}

interface InvestorRecommendationDeckProps {
  onSelectInvestor: (investor: Investor) => void;
  onOpenOutreachCenter: () => void;
}

const DEFAULT_INVESTORS: Investor[] = [
  {
    id: "inv_1",
    name: "Sarah Jenkins",
    firm: "Apex Ventures",
    role: "Managing Partner",
    type: "VC",
    location: "San Francisco, CA",
    ticketSize: "$250k – $1.0M",
    matchPercentage: 96,
    focus: ["AI Infrastructure", "DevTools", "B2B SaaS"],
    reasoning: "Sarah led two seed allocations in similar AI developer middleware in Q1 2026. Aligns with your current dev-focused product trajectory.",
    responseRate: "89% (High)",
    bio: "Sarah brings over 12 years of deeptech investing experience. Formerly an engineering lead at Stripe, she specializes in developer infrastructure, cloud computing, and AI API models.",
    companies: [
      { name: "Aether AI", round: "Seed", amount: "$750k", industry: "DevTools", year: 2025, matchFactor: 94 },
      { name: "Synthetica", round: "Pre-Seed", amount: "$250k", industry: "AI Agents", year: 2024, matchFactor: 89 },
      { name: "Nexus Security", round: "Series A", amount: "$1.5M", industry: "Security", year: 2026, matchFactor: 82 }
    ]
  },
  {
    id: "inv_2",
    name: "David Chen",
    firm: "Horizon Capital",
    role: "Partner",
    type: "VC",
    location: "New York, NY",
    ticketSize: "$500k – $2.0M",
    matchPercentage: 88,
    focus: ["FinTech", "Blockchain", "B2B SaaS"],
    reasoning: "Horizon Capital has an active mandate for finance-adjacent workflow software. David has a strong connection to your technical advisor.",
    responseRate: "76% (Average)",
    bio: "David covers fintech, transaction rails, and decentralized databases. He enjoys collaborating with technical founders scaling complex enterprise sales systems.",
    companies: [
      { name: "FinFlow", round: "Seed", amount: "$500k", industry: "Fintech", year: 2024, matchFactor: 85 },
      { name: "LedgerSafe", round: "Series A", amount: "$2.0M", industry: "Blockchain", year: 2025, matchFactor: 80 }
    ]
  },
  {
    id: "inv_3",
    name: "Roelof Botha",
    firm: "Sequoia Capital",
    role: "Managing Partner",
    type: "VC",
    location: "Menlo Park, CA",
    ticketSize: "$1.5M – $5.0M",
    matchPercentage: 91,
    focus: ["Consumer", "AI/ML", "Enterprise", "Security"],
    reasoning: "Strongest Stanford conduit connection. Sequoia is actively expanding early-stage AI allocations and has been briefed on your tech stack.",
    responseRate: "93% (Very High)",
    bio: "Roelof oversees early and growth stage technology portfolios. He led investments in major consumer and developer systems that defined the last two decades.",
    companies: [
      { name: "DeepVibe", round: "Series A", amount: "$3.5M", industry: "Generative AI", year: 2026, matchFactor: 90 },
      { name: "LangChain", round: "Seed", amount: "$1.2M", industry: "AI Orchestration", year: 2025, matchFactor: 95 }
    ]
  },
  {
    id: "inv_4",
    name: "Elena Rostova",
    firm: "Aether Syndicate",
    role: "Syndicate Lead",
    type: "Angel",
    location: "London, UK",
    ticketSize: "$100k – $400k",
    matchPercentage: 79,
    focus: ["DeepTech", "Cybersecurity", "SaaS"],
    reasoning: "Elena is a high-volume angel investor with 15+ micro investments in cybersecurity tooling. Highly responsive to direct, technical founder pitches.",
    responseRate: "95% (Extreme)",
    bio: "Elena runs a high-caliber European startup syndicate focusing on data privacy, secure encryption models, and developer frameworks. She leads initial checks to build early momentum.",
    companies: [
      { name: "CyberScale", round: "Pre-Seed", amount: "$150k", industry: "Cybersecurity", year: 2025, matchFactor: 76 },
      { name: "GeneTech", round: "Seed", amount: "$400k", industry: "Biotech", year: 2024, matchFactor: 72 }
    ]
  }
];

export default function InvestorRecommendationDeck({ onSelectInvestor, onOpenOutreachCenter }: InvestorRecommendationDeckProps) {
  const [selectedInvestor, setSelectedInvestor] = useState<Investor | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeType, setActiveType] = useState<"ALL" | "VC" | "Angel" | "Corporate">("ALL");

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const filteredInvestors = DEFAULT_INVESTORS.filter(inv => {
    const matchesSearch = inv.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inv.firm.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.focus.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = activeType === "ALL" || inv.type === activeType;
    return matchesSearch && matchesType;
  });

  const getMatchBorder = (percentage: number) => {
    if (percentage >= 90) return "border-accent-emerald/25 hover:border-accent-emerald/50";
    if (percentage >= 80) return "border-accent-cyan/25 hover:border-accent-cyan/50";
    return "border-accent-purple/25 hover:border-accent-purple/50";
  };

  const getMatchText = (percentage: number) => {
    if (percentage >= 90) return "text-accent-emerald";
    if (percentage >= 80) return "text-accent-cyan";
    return "text-accent-purple";
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      
      {/* 1. Filtering & Search Header */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-[#04040e]/60 border border-white/5 p-3 rounded-2xl">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search sector, name, or firm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#030308]/80 border border-white/10 rounded-xl px-3 py-1.5 text-[10px] font-mono text-white focus:outline-none focus:border-accent-cyan/40 placeholder-slate-600"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/5 p-0.5 rounded-lg">
          {(["ALL", "VC", "Angel"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t as any)}
              className={`px-3 py-1 text-[8.5px] font-bold font-mono uppercase rounded-md transition-all ${
                activeType === t 
                  ? "bg-white/5 text-white border border-white/10" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {t}s
            </button>
          ))}
        </div>
      </div>

      {/* 2. Grid Deck Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredInvestors.map((inv) => {
          const isFavorited = favorites.includes(inv.id);
          const matchColor = getMatchText(inv.matchPercentage);
          const borderColor = getMatchBorder(inv.matchPercentage);

          return (
            <div
              key={inv.id}
              onClick={() => setSelectedInvestor(inv)}
              className={`apple-glass bg-[#080814]/75 border rounded-3xl p-5 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[200px] ${borderColor}`}
            >
              <div>
                {/* Match HUD & Bookmark */}
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[7px] font-mono font-bold text-slate-400 uppercase">
                      {inv.type}
                    </span>
                    <span className={`text-[10px] font-black font-mono flex items-center gap-1 ${matchColor}`}>
                      <Sparkles size={11} className="animate-pulse" />
                      {inv.matchPercentage}% Match Rating
                    </span>
                  </div>

                  <button
                    onClick={(e) => toggleFavorite(inv.id, e)}
                    className="p-1 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-all"
                  >
                    <Bookmark size={12} className={isFavorited ? "text-accent-cyan fill-accent-cyan" : ""} />
                  </button>
                </div>

                {/* Profile Brief */}
                <div>
                  <h4 className="text-sm font-black text-white group-hover:text-accent-cyan transition-colors leading-tight">
                    {inv.name}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider block mt-0.5">
                    {inv.role} @ {inv.firm}
                  </span>
                </div>

                {/* Match Reasoning */}
                <p className="text-[9.5px] text-slate-400 mt-3 font-mono leading-relaxed line-clamp-2">
                  {inv.reasoning}
                </p>
              </div>

              {/* Bottom Specs Ticker */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[8.5px] border-t border-white/5 pt-3 mt-4 text-slate-500">
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">Ticket Size</span>
                  <span className="text-white font-extrabold block mt-0.5">{inv.ticketSize}</span>
                </div>
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">Geography</span>
                  <span className="text-white font-extrabold block mt-0.5 truncate">{inv.location.split(",")[0]}</span>
                </div>
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">Response Index</span>
                  <span className="text-accent-emerald font-extrabold block mt-0.5">{inv.responseRate}</span>
                </div>
              </div>

            </div>
          );
        })}

        {filteredInvestors.length === 0 && (
          <div className="col-span-2 border border-dashed border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center gap-3">
            <ShieldAlert size={28} className="text-accent-purple" />
            <div className="font-mono text-xs text-slate-500 font-bold uppercase">
              No matching capital allocators found
            </div>
            <button
              onClick={() => { setSearchQuery(""); setActiveType("ALL"); }}
              className="text-[9px] font-mono font-black text-accent-cyan uppercase tracking-wider bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded hover:bg-accent-cyan/25 transition-all"
            >
              Reset Search Parameters
            </button>
          </div>
        )}
      </div>

      {/* 3. Full-Screen Details Modal Overlay */}
      <AnimatePresence>
        {selectedInvestor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-5xl bg-[#05050f] border border-white/10 rounded-3xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedInvestor(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-all z-40"
              >
                <X size={14} />
              </button>

              {/* Modal Core Layout */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col lg:flex-row gap-6">
                
                {/* Left Profile Panel (35% width) */}
                <div className="lg:w-[35%] flex flex-col gap-5 border-r border-white/5 pr-0 lg:pr-6">
                  
                  {/* Avatar Sphere */}
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent-purple via-accent-cyan to-accent-emerald flex items-center justify-center font-mono font-extrabold text-sm text-white shadow-lg">
                      {selectedInvestor.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="text-md font-black text-white">
                        {selectedInvestor.name}
                      </h3>
                      <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider block">
                        {selectedInvestor.role} @ {selectedInvestor.firm}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 font-mono text-[9.5px]">
                    <span className="text-slate-500 font-bold uppercase text-[7.5px]">Focus Thesis</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedInvestor.focus.map((f, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan font-bold uppercase text-[7.5px]">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="flex flex-col gap-1 font-mono text-[9px] leading-relaxed text-slate-400">
                    <span className="text-slate-500 font-bold uppercase text-[7.5px]">Investor Biography</span>
                    <p className="mt-1">{selectedInvestor.bio}</p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4 mt-1 font-mono text-[9px]">
                    <div>
                      <span className="text-slate-500 block text-[7px] uppercase font-bold">Ticket target</span>
                      <span className="text-white font-extrabold block mt-0.5">{selectedInvestor.ticketSize}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[7px] uppercase font-bold">HQ Office</span>
                      <span className="text-white font-extrabold block mt-0.5 truncate">{selectedInvestor.location}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[7px] uppercase font-bold">Avg Response</span>
                      <span className="text-accent-cyan font-extrabold block mt-0.5">{selectedInvestor.responseRate}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[7px] uppercase font-bold">Match rating</span>
                      <span className="text-accent-emerald font-extrabold block mt-0.5">{selectedInvestor.matchPercentage}%</span>
                    </div>
                  </div>

                  {/* CTA: Outreach Sequencer */}
                  <button
                    onClick={() => {
                      onSelectInvestor(selectedInvestor);
                      setSelectedInvestor(null);
                      onOpenOutreachCenter();
                    }}
                    className="w-full mt-4 bg-gradient-to-tr from-accent-purple to-accent-cyan hover:brightness-110 text-white font-mono text-[10px] font-black uppercase py-2.5 rounded-xl transition-all tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-accent-purple/10"
                  >
                    Initiate AI Outreach Sequence
                    <ArrowUpRight size={12} />
                  </button>

                </div>

                {/* Right Interactive Models (65% width) */}
                <div className="lg:w-[65%] flex flex-col gap-6">
                  
                  {/* Model 1: Portfolio Galaxy model */}
                  <PortfolioGalaxy
                    investorName={selectedInvestor.name}
                    companies={selectedInvestor.companies}
                  />

                  {/* Model 2: Warm Introduction Path */}
                  <WarmIntroNetwork
                    targetInvestorName={selectedInvestor.name}
                  />

                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
