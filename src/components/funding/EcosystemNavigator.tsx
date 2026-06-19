"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Award, Radio, Check, Landmark, ExternalLink, X, 
  Sparkles, ShieldCheck, TrendingUp, Coins, Compass 
} from "lucide-react";

interface Investor {
  id: string;
  name: string;
  type: "Venture Capital" | "Accelerator" | "Angel Syndicate";
  fundSize?: string;
  ticketSize: string;
  preferredSectors: string[];
  responseProbability: number; // percentage
  matchRatio: number; // percentage
  recentInvestments: string[];
  description: string;
  thesis: string;
  location: string;
  logoGradient: string;
  logoChar: string;
}

const ecosystemPartners: Investor[] = [
  {
    id: "inv_yc",
    name: "Y Combinator",
    type: "Accelerator",
    ticketSize: "$500,000",
    preferredSectors: ["SaaS", "AI/ML", "DevTools", "Fintech", "BioTech"],
    responseProbability: 92,
    matchRatio: 96,
    recentInvestments: ["Stripe", "Airbnb", "Dropbox", "Linear"],
    description: "The world's most successful startup accelerator. Twice a year, they invest a standard $500,000 in a large number of startups.",
    thesis: "Investing in technical founders building early stage software products that scale infinitely.",
    location: "San Francisco, CA",
    logoGradient: "from-orange-500 to-red-500",
    logoChar: "Y"
  },
  {
    id: "inv_gradient",
    name: "Gradient Ventures",
    type: "Venture Capital",
    fundSize: "$350M",
    ticketSize: "$500k - $2M",
    preferredSectors: ["Artificial Intelligence", "Developer Tools", "Data Security"],
    responseProbability: 80,
    matchRatio: 92,
    recentInvestments: ["Gantry", "Copilot AI", "Retool"],
    description: "Google's early-stage AI venture fund. Providing technical mentorship and product integration paths with Google's research labs.",
    thesis: "Backing founders constructing the developer frameworks and compliance primitives of the agentic AI future.",
    location: "Palo Alto, CA",
    logoGradient: "from-blue-500 to-indigo-600",
    logoChar: "G"
  },
  {
    id: "inv_techstars",
    name: "Techstars Fintech Seattle",
    type: "Accelerator",
    ticketSize: "$120,000",
    preferredSectors: ["Fintech", "Transaction Infrastructure", "Cybersecurity"],
    responseProbability: 88,
    matchRatio: 89,
    recentInvestments: ["Remitly", "Zipline", "Chainlink"],
    description: "A highly-focused program specializing in transaction ledgers, digital securities, and regulatory compliance scaling.",
    thesis: "Fostering regional infrastructure hubs bridging banking legacy ledgers with secure API endpoints.",
    location: "Seattle, WA",
    logoGradient: "from-teal-400 to-cyan-600",
    logoChar: "T"
  },
  {
    id: "inv_sequoia",
    name: "Sequoia Capital (Pathfinder)",
    type: "Venture Capital",
    fundSize: "$8B total",
    ticketSize: "$250k - $1M",
    preferredSectors: ["Enterprise SaaS", "Consumer", "Developer APIs", "Web3"],
    responseProbability: 60,
    matchRatio: 81,
    recentInvestments: ["Linear", "Vercel", "Supabase"],
    description: "Sequoia's stealth pre-seed program that provides quick allocations to high-conviction product founders.",
    thesis: "Backing the outliers who will dominate markets, focusing heavily on engineering excellence and developer adoption loops.",
    location: "Menlo Park, CA",
    logoGradient: "from-green-600 to-emerald-800",
    logoChar: "S"
  },
  {
    id: "inv_antler",
    name: "Antler Global Accelerator",
    type: "Accelerator",
    ticketSize: "$150,000",
    preferredSectors: ["SaaS", "ClimateTech", "Marketplaces", "Healthtech"],
    responseProbability: 85,
    matchRatio: 74,
    recentInvestments: ["Airalo", "Relo", "Settle"],
    description: "Global early-stage incubator backing founders from day zero, offering co-founder matchmaking and institutional seed tracks.",
    thesis: "Broad structural backing for founders constructing SaaS layers on legacy operational verticals globally.",
    location: "Singapore / Global",
    logoGradient: "from-pink-500 to-rose-600",
    logoChar: "A"
  },
  {
    id: "inv_nvidia",
    name: "NVIDIA Inception Program",
    type: "Accelerator",
    ticketSize: "Credits & Hardware",
    preferredSectors: ["AI/ML Agents", "Compute", "Autonomous Tech", "Graphics"],
    responseProbability: 95,
    matchRatio: 94,
    recentInvestments: ["Runway", "Perplexity", "Cognition AI"],
    description: "NVIDIA's virtual incubator supporting AI startups with free GPU compute credits, technical deep-dives, and hardware access.",
    thesis: "Supporting computing-heavy startups that push the boundaries of neural network architectures and agentic orchestration.",
    location: "Santa Clara, CA",
    logoGradient: "from-lime-400 to-green-600",
    logoChar: "N"
  },
  {
    id: "inv_google",
    name: "Google for Startups Hub",
    type: "Accelerator",
    ticketSize: "$100k - $250k",
    preferredSectors: ["ClimateTech", "AI", "B2B SaaS", "Web Apps"],
    responseProbability: 90,
    matchRatio: 85,
    recentInvestments: ["Pachama", "DynamoFL", "Grid"],
    description: "Acceleration modules connecting startups with Google's cloud architects, machine learning engineers, and global sales channels.",
    thesis: "Catalyzing tech platforms solving global structural challenges in climate mitigation, AI, and developer tools.",
    location: "San Francisco, CA",
    logoGradient: "from-yellow-500 to-orange-600",
    logoChar: "G"
  },
  {
    id: "inv_angellist",
    name: "AL Pre-Seed Syndicate",
    type: "Angel Syndicate",
    ticketSize: "$150k - $400k",
    preferredSectors: ["Fintech", "Developer Tools", "SecOps"],
    responseProbability: 75,
    matchRatio: 88,
    recentInvestments: ["Retool", "Substack", "Mercury"],
    description: "A curated syndicate of tech executives and exit-proven founders investing collectively in developer tools.",
    thesis: "Rapid deployment syndication driven by founder-to-founder references, scaling developer-focused SaaS.",
    location: "New York, NY",
    logoGradient: "from-purple-500 to-pink-700",
    logoChar: "A"
  }
];

export default function EcosystemNavigator() {
  const [activeType, setActiveType] = useState<"All" | "Accelerator" | "Venture Capital" | "Angel Syndicate">("All");
  const [selectedPartner, setSelectedPartner] = useState<Investor | null>(null);

  const filteredPartners = ecosystemPartners.filter(
    (p) => activeType === "All" || p.type === activeType
  );

  return (
    <div className="w-full flex flex-col gap-4 select-none pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Landmark size={13} className="text-accent-cyan" />
          Ecosystem Partners & Backers
        </div>

        {/* View toggles */}
        <div className="bg-[#05050b]/80 p-1 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold">
          {["All", "Accelerator", "Venture Capital", "Angel Syndicate"].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t as any)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                activeType === t 
                  ? "bg-white/10 text-white" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {t === "Angel Syndicate" ? "ANGELS" : t === "Venture Capital" ? "VC" : t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Partners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPartners.map((partner) => (
          <div 
            key={partner.id}
            onClick={() => setSelectedPartner(partner)}
            className="apple-glass p-4 bg-[#05050c]/90 hover:bg-[#090915]/95 rounded-2xl border border-white/5 flex flex-col justify-between gap-4 text-left relative overflow-hidden cursor-pointer group transition-all duration-300 hover:border-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.02)]"
          >
            {/* Visual glow top overlay */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-accent-cyan/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Header row */}
              <div className="flex justify-between items-start border-b border-white/5 pb-2.5 mb-2.5">
                <div className="flex items-center gap-2.5">
                  {/* Glowing Logo */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${partner.logoGradient} flex items-center justify-center font-black text-black text-xs shadow-md shrink-0`}>
                    {partner.logoChar}
                  </div>
                  <div>
                    <span className="text-[7.5px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      {partner.type}
                    </span>
                    <h4 className="text-[10.5px] font-black text-white tracking-wide mt-0.5 group-hover:text-accent-cyan transition-colors">
                      {partner.name}
                    </h4>
                  </div>
                </div>

                <div className="text-right font-mono text-[9px] font-bold">
                  <span className="text-slate-500 uppercase text-[7px] block">Match Fit</span>
                  <span className="text-accent-emerald block mt-0.5">{partner.matchRatio}% Match</span>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-2 font-mono text-[8.5px] mb-3">
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[7px]">Avg Ticket</span>
                  <span className="text-white block mt-0.5">{partner.ticketSize}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[7px]">Location</span>
                  <span className="text-white block mt-0.5 truncate max-w-[100px]">{partner.location}</span>
                </div>
                <div className="col-span-2 mt-1">
                  <span className="text-slate-500 font-bold uppercase block text-[7px]">Response Probability</span>
                  <span className="text-accent-cyan block mt-0.5">~{partner.responseProbability}% reply odds</span>
                </div>
              </div>

              {/* Sectors */}
              <div className="flex flex-wrap gap-1 mb-1">
                {partner.preferredSectors.slice(0, 3).map((sec) => (
                  <span 
                    key={sec}
                    className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[7px] font-mono font-bold text-slate-400 uppercase"
                  >
                    {sec}
                  </span>
                ))}
                {partner.preferredSectors.length > 3 && (
                  <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[7px] font-mono font-bold text-slate-500">
                    +{partner.preferredSectors.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Recent Investments & CTA */}
            <div className="border-t border-white/5 pt-3 flex justify-between items-center text-[8px] font-mono uppercase font-bold mt-1.5">
              <div>
                <span className="text-[7px] text-slate-500 block font-bold">Deals Ledger</span>
                <span className="text-slate-400 block mt-0.5 truncate max-w-[130px]">
                  {partner.recentInvestments.slice(0, 3).join(" • ")}
                </span>
              </div>
              <span className="text-slate-500 group-hover:text-white transition-colors flex items-center gap-1.5">
                VET PROFILE <ExternalLink size={9} />
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Glassmorphic Holographic Profile Detail Modal */}
      <AnimatePresence>
        {selectedPartner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay click-out */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPartner(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="w-full max-w-xl bg-[#06060f]/95 border border-white/10 rounded-3xl p-6 relative overflow-hidden text-left z-10 shadow-2xl backdrop-blur-3xl"
            >
              {/* Glowing vector line overlay */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-emerald" />
              
              {/* Close button */}
              <button
                onClick={() => setSelectedPartner(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X size={14} />
              </button>

              {/* Modal Content */}
              <div className="flex flex-col gap-6">
                
                {/* Header Profile Section */}
                <div className="flex gap-4 items-center border-b border-white/5 pb-4.5 mt-2">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${selectedPartner.logoGradient} flex items-center justify-center font-black text-black text-xl shadow-lg shrink-0`}>
                    {selectedPartner.logoChar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                        {selectedPartner.type}
                      </span>
                      <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
                        📍 {selectedPartner.location}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white mt-1.5 tracking-tight">
                      {selectedPartner.name}
                    </h3>
                  </div>
                </div>

                {/* Grid details match statistics */}
                <div className="grid grid-cols-3 gap-3.5 font-mono text-[9.5px] text-slate-400">
                  <div className="apple-glass p-3 bg-[#0a0a15]/50 border-white/5 flex flex-col justify-between">
                    <span className="text-[7.5px] text-slate-500 font-bold uppercase block">AI Match Factor</span>
                    <span className="text-accent-emerald font-black text-xs mt-1 block flex items-center gap-1">
                      <Sparkles size={11} className="animate-pulse" />
                      {selectedPartner.matchRatio}%
                    </span>
                  </div>
                  <div className="apple-glass p-3 bg-[#0a0a15]/50 border-white/5 flex flex-col justify-between">
                    <span className="text-[7.5px] text-slate-500 font-bold uppercase block">Reply Probability</span>
                    <span className="text-accent-cyan font-black text-xs mt-1 block flex items-center gap-1">
                      <TrendingUp size={11} />
                      ~{selectedPartner.responseProbability}%
                    </span>
                  </div>
                  <div className="apple-glass p-3 bg-[#0a0a15]/50 border-white/5 flex flex-col justify-between">
                    <span className="text-[7.5px] text-slate-500 font-bold uppercase block">Funding Target</span>
                    <span className="text-white font-black text-xs mt-1 block flex items-center gap-1">
                      <Coins size={11} className="text-accent-purple" />
                      {selectedPartner.ticketSize}
                    </span>
                  </div>
                </div>

                {/* Description & thesis */}
                <div className="flex flex-col gap-2.5">
                  <div>
                    <span className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Operational Overview</span>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed font-medium">
                      {selectedPartner.description}
                    </p>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Investment Thesis</span>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed font-semibold italic">
                      "{selectedPartner.thesis}"
                    </p>
                  </div>
                </div>

                {/* Preferred sectors & Deals */}
                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4.5">
                  <div>
                    <span className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Focus Sectors</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedPartner.preferredSectors.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[7.5px] font-mono font-bold text-slate-300 uppercase">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Recent Portfolio Deals</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedPartner.recentInvestments.map((inv) => (
                        <span key={inv} className="px-2 py-0.5 rounded bg-accent-purple/10 border border-accent-purple/20 text-[7.5px] font-mono font-bold text-accent-purple uppercase">
                          {inv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTA buttons */}
                <div className="border-t border-white/5 pt-5 mt-2.5 flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedPartner(null);
                      window.location.hash = "#checkers";
                    }}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 hover:text-white rounded-xl text-center font-bold text-xs uppercase tracking-wider font-mono cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck size={13} /> Verify Doc Readiness
                  </button>
                  
                  <button
                    onClick={() => {
                      alert(`Connection pipeline established with ${selectedPartner.name}! Pitch deck telemetry logs synchronized.`);
                      setSelectedPartner(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-accent-emerald to-accent-cyan hover:opacity-95 text-black font-black text-xs uppercase tracking-wider font-mono rounded-xl cursor-pointer shadow-[0_0_25px_rgba(16,185,129,0.35)] flex items-center justify-center gap-1.5"
                  >
                    <Compass size={13} /> Initiate Pathway
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
