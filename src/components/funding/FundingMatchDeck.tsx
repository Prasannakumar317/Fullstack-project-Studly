"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Bookmark, BookmarkCheck, Calendar, ShieldCheck, 
  HelpCircle, ArrowRight, Share2, Scale, ExternalLink 
} from "lucide-react";

export interface Opportunity {
  id: string;
  name: string;
  provider: string;
  amount: string;
  type: "Grant" | "Accelerator" | "Venture Capital" | "Debt";
  matchRate: number;
  approvalChance: number;
  deadline: string;
  difficulty: "Easy" | "Medium" | "Hard";
  timeRequired: string;
  hubId: string; // matches hub
  description: string;
  aiExplanation: string;
  eligibility: string;
  
  // Advanced Filter attributes
  country: string;
  industry: "Fintech" | "AI" | "DeepTech" | "HealthTech" | "ClimateTech" | "EdTech" | "SaaS";
  stage: "Pre-Seed" | "Seed" | "Series A";
  amountNumeric: number;
  sourceType: ("Grant" | "Investor" | "Accelerator" | "Incubator" | "Government" | "CSR")[];
  dealTerms: ("Equity" | "Debt" | "Revenue Based" | "No Equity")[];
  founderType: ("Women Founder" | "Student Founder" | "General")[];
  techFocus: ("DeepTech" | "ClimateTech" | "HealthTech" | "AI" | "FinTech" | "EdTech")[];
}

export const defaultOpportunities: Opportunity[] = [
  {
    id: "opp_yc",
    name: "Y Combinator W27 Batch",
    provider: "Y Combinator",
    amount: "$500,000",
    type: "Accelerator",
    matchRate: 95,
    approvalChance: 78,
    deadline: "2026-09-01",
    difficulty: "Hard",
    timeRequired: "4 weeks",
    hubId: "sf",
    description: "Standard terms accelerator program providing $500k ($125k for 7% and $375k on an MFN SAFE).",
    aiExplanation: "Vektor AI matches 95% due to its autonomous compliance agents targeting highly scalable API developer infrastructure.",
    eligibility: "Early-stage software tech startups with technical co-founders.",
    country: "United States",
    industry: "Fintech",
    stage: "Pre-Seed",
    amountNumeric: 500000,
    sourceType: ["Accelerator", "Incubator", "Investor"],
    dealTerms: ["Equity"],
    founderType: ["General"],
    techFocus: ["AI", "FinTech"]
  },
  {
    id: "opp_nsf",
    name: "NSF SBIR Phase I Grant",
    provider: "National Science Foundation",
    amount: "$275,000",
    type: "Grant",
    matchRate: 91,
    approvalChance: 82,
    deadline: "2026-08-12",
    difficulty: "Hard",
    timeRequired: "6 weeks",
    hubId: "ny",
    description: "Non-dilutive funding for early-stage development of high-risk, high-impact scientific and technological innovations.",
    aiExplanation: "High research alignment (91%) on public safety compliance algorithms and FDIC transaction monitoring loops.",
    eligibility: "US-based small business, under 500 employees, technology innovation focus.",
    country: "United States",
    industry: "DeepTech",
    stage: "Seed",
    amountNumeric: 275000,
    sourceType: ["Grant", "Government"],
    dealTerms: ["No Equity"],
    founderType: ["General"],
    techFocus: ["DeepTech", "AI"]
  },
  {
    id: "opp_gradient",
    name: "Pre-Seed SAFE Allocation",
    provider: "Gradient Ventures",
    amount: "$500,000",
    type: "Venture Capital",
    matchRate: 84,
    approvalChance: 70,
    deadline: "Rolling",
    difficulty: "Hard",
    timeRequired: "3 weeks",
    hubId: "sf",
    description: "Pre-seed equity SAFE note funding targeting artificial intelligence startups building developer frameworks.",
    aiExplanation: "Gradient is highly aligned with AI/ML agentic frameworks. The core Vektor engine fits their developer tools investment focus.",
    eligibility: "Pre-seed AI-native startups with working sandbox prototype.",
    country: "United States",
    industry: "AI",
    stage: "Pre-Seed",
    amountNumeric: 500000,
    sourceType: ["Investor"],
    dealTerms: ["Equity"],
    founderType: ["General"],
    techFocus: ["AI", "DeepTech"]
  },
  {
    id: "opp_vercel",
    name: "Vercel Ventures Accelerator",
    provider: "Vercel",
    amount: "$150,000",
    type: "Accelerator",
    matchRate: 88,
    approvalChance: 85,
    deadline: "2026-07-28",
    difficulty: "Medium",
    timeRequired: "2 weeks",
    hubId: "ny",
    description: "Vercel's accelerator program offering direct cash investment and $50,000 hosting & edge credit allocations.",
    aiExplanation: "Excellent developer stack match. Edge runtime compliance checks align with Vercel's web systems architectures.",
    eligibility: "Startups building dev-tools or SaaS using next-generation stack frameworks.",
    country: "United States",
    industry: "SaaS",
    stage: "Pre-Seed",
    amountNumeric: 150000,
    sourceType: ["Accelerator", "Investor"],
    dealTerms: ["Equity"],
    founderType: ["General"],
    techFocus: ["AI"]
  },
  {
    id: "opp_innovate_uk",
    name: "Innovate UK Smart Grant",
    provider: "Innovate UK",
    amount: "£100,000",
    type: "Grant",
    matchRate: 92,
    approvalChance: 80,
    deadline: "2026-08-30",
    difficulty: "Hard",
    timeRequired: "5 weeks",
    hubId: "london",
    description: "UK government scheme funding disruptive research and development proposals with massive market potential.",
    aiExplanation: "Matches because of Vektor's regulatory automation layers targeting London's booming fintech banking sectors.",
    eligibility: "UK registered businesses carrying out research and development.",
    country: "United Kingdom",
    industry: "DeepTech",
    stage: "Seed",
    amountNumeric: 130000,
    sourceType: ["Grant", "Government"],
    dealTerms: ["No Equity"],
    founderType: ["General"],
    techFocus: ["DeepTech", "ClimateTech"]
  },
  {
    id: "opp_berlin_start",
    name: "Berlin Startup Scholarship",
    provider: "Senate Department for Economics",
    amount: "€48,000",
    type: "Grant",
    matchRate: 78,
    approvalChance: 72,
    deadline: "2026-07-15",
    difficulty: "Easy",
    timeRequired: "1 week",
    hubId: "berlin",
    description: "Non-dilutive stipend program supporting digital technologies and platform foundations.",
    aiExplanation: "Great starting point for European validation, but smaller ticket sizes will yield only temporary runway extensions.",
    eligibility: "Berlin-based founders with innovative software solutions.",
    country: "Germany",
    industry: "SaaS",
    stage: "Pre-Seed",
    amountNumeric: 50000,
    sourceType: ["Grant", "Government"],
    dealTerms: ["No Equity"],
    founderType: ["Student Founder"],
    techFocus: ["AI", "FinTech"]
  },
  {
    id: "opp_singapore_mas",
    name: "MAS Fintech Innovation Grant",
    provider: "Monetary Authority of Singapore",
    amount: "S$150,000",
    type: "Grant",
    matchRate: 87,
    approvalChance: 75,
    deadline: "2026-09-15",
    difficulty: "Medium",
    timeRequired: "4 weeks",
    hubId: "singapore",
    description: "Regulatory sandbox co-funding for technology solutions addressing institutional compliance gaps.",
    aiExplanation: "Direct overlap with banking compliance automation. High conversion rates in the Singapore financial regulatory sandbox.",
    eligibility: "Singapore incorporated companies or partners testing fintech prototypes.",
    country: "Singapore",
    industry: "Fintech",
    stage: "Seed",
    amountNumeric: 110000,
    sourceType: ["Grant", "Government"],
    dealTerms: ["No Equity"],
    founderType: ["Women Founder"],
    techFocus: ["FinTech", "AI"]
  },
  {
    id: "opp_toyota_frontier",
    name: "Frontier Research Incubator",
    provider: "Toyota Ventures",
    amount: "$120,000",
    type: "Accelerator",
    matchRate: 70,
    approvalChance: 65,
    deadline: "2026-08-20",
    difficulty: "Medium",
    timeRequired: "3 weeks",
    hubId: "tokyo",
    description: "Incubator program focused on artificial intelligence, robotics, and cybernetic infrastructure.",
    aiExplanation: "Lower fit for pure API software SaaS models, but valid if compliance agents pivot to hardware supply chain networks.",
    eligibility: "Pre-seed software or hardware startups globally.",
    country: "Japan",
    industry: "DeepTech",
    stage: "Pre-Seed",
    amountNumeric: 120000,
    sourceType: ["Incubator", "Accelerator"],
    dealTerms: ["Equity"],
    founderType: ["General"],
    techFocus: ["DeepTech", "AI"]
  },
  {
    id: "opp_google_climate",
    name: "Google ClimateTech Accelerator",
    provider: "Google for Startups",
    amount: "$200,000",
    type: "Accelerator",
    matchRate: 89,
    approvalChance: 80,
    deadline: "2026-10-05",
    difficulty: "Medium",
    timeRequired: "3 weeks",
    hubId: "sf",
    description: "Equity-free acceleration and mentoring for climate tech startups operating in North America.",
    aiExplanation: "Google's CSR initiative matches climate compliance tracking modules of Vektor AI.",
    eligibility: "Early-stage sustainability or climate tech startups.",
    country: "United States",
    industry: "ClimateTech",
    stage: "Pre-Seed",
    amountNumeric: 200000,
    sourceType: ["Accelerator", "CSR"],
    dealTerms: ["No Equity"],
    founderType: ["General"],
    techFocus: ["ClimateTech", "AI"]
  },
  {
    id: "opp_antler_female",
    name: "Antler Female Founders Cohort",
    provider: "Antler Global",
    amount: "$150,000",
    type: "Accelerator",
    matchRate: 93,
    approvalChance: 85,
    deadline: "2026-09-20",
    difficulty: "Medium",
    timeRequired: "2 weeks",
    hubId: "singapore",
    description: "Venture generation and seed funding platform supporting women-led tech companies.",
    aiExplanation: "High match score since Sarah Jenkins is a female tech founder with a strong engineering background.",
    eligibility: "Startups with at least one female co-founder.",
    country: "Singapore",
    industry: "Fintech",
    stage: "Pre-Seed",
    amountNumeric: 150000,
    sourceType: ["Accelerator", "Incubator", "Investor"],
    dealTerms: ["Equity"],
    founderType: ["Women Founder"],
    techFocus: ["FinTech", "AI"]
  },
  {
    id: "opp_bangalore_deep",
    name: "Karnataka DeepTech Seed Grant",
    provider: "Govt of Karnataka",
    amount: "$30,000",
    type: "Grant",
    matchRate: 85,
    approvalChance: 75,
    deadline: "2026-08-30",
    difficulty: "Medium",
    timeRequired: "4 weeks",
    hubId: "bangalore",
    description: "Government seed funding for early stage AI, hardware, and deep tech startups in Bangalore.",
    aiExplanation: "Matches Vektor's deep tech security audit loop for Indian fintech guidelines.",
    eligibility: "Registered startup in Karnataka, working on deep tech solutions.",
    country: "India",
    industry: "DeepTech",
    stage: "Pre-Seed",
    amountNumeric: 30000,
    sourceType: ["Grant", "Government"],
    dealTerms: ["No Equity"],
    founderType: ["General"],
    techFocus: ["DeepTech", "AI"]
  },
  {
    id: "opp_lumina_debt",
    name: "EdTech Capital Debt Syndicate",
    provider: "Lumina Foundation",
    amount: "$250,000",
    type: "Debt",
    matchRate: 75,
    approvalChance: 82,
    deadline: "Rolling",
    difficulty: "Easy",
    timeRequired: "2 weeks",
    hubId: "ny",
    description: "Low-interest venture debt facility for compliance tutoring and training SaaS systems.",
    aiExplanation: "Useful for Vektor's corporate training and API compliance onboarding simulations.",
    eligibility: "EdTech or training platforms with over $5k MRR.",
    country: "United States",
    industry: "EdTech",
    stage: "Seed",
    amountNumeric: 250000,
    sourceType: ["Investor"],
    dealTerms: ["Debt", "Revenue Based"],
    founderType: ["General"],
    techFocus: ["EdTech"]
  }
];

interface FundingMatchDeckProps {
  opportunities: Opportunity[];
  onApply: (opp: Opportunity) => void;
  onCompare: (opp: Opportunity) => void;
  bookmarkedIds: Record<string, boolean>;
  onToggleBookmark: (id: string) => void;
}

export default function FundingMatchDeck({ 
  opportunities, 
  onApply, 
  onCompare, 
  bookmarkedIds, 
  onToggleBookmark 
}: FundingMatchDeckProps) {
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);

  return (
    <div className="w-full flex flex-col gap-4">
      
      {/* Search Header counter */}
      <div className="flex justify-between items-center px-1">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
            AI Matched Opportunities
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Matching startup profiles against global venture brackets, accelerators, and government grants.
          </p>
        </div>
        <span className="text-[9.5px] font-mono font-bold text-slate-500 uppercase">
          Matches Found: {opportunities.length}
        </span>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pointer-events-auto">
        <AnimatePresence>
          {opportunities.map((opp) => {
            const isBookmarked = !!bookmarkedIds[opp.id];
            const isSelected = selectedOppId === opp.id;

            return (
              <motion.div
                key={opp.id}
                layoutId={`opp-card-${opp.id}`}
                whileHover={{ y: -3 }}
                style={{
                  borderColor: isSelected ? "rgba(6,182,212,0.4)" : "rgba(255,255,255,0.06)",
                  boxShadow: isSelected ? "0 0 20px rgba(6,182,212,0.12)" : "none",
                }}
                className="apple-glass p-5 bg-[#05050c]/90 rounded-2xl border text-left flex flex-col justify-between gap-4 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual badge top overlay */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-accent-cyan via-accent-purple to-transparent opacity-30" />

                <div>
                  {/* Header Row */}
                  <div className="flex justify-between items-start border-b border-white/5 pb-2.5 mb-2.5">
                    <div>
                      <span className="text-[7.5px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        {opp.provider}
                      </span>
                      <h4 className="text-xs font-black text-white tracking-wide mt-0.5">
                        {opp.name}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[8px] font-mono font-bold px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5 uppercase">
                        {opp.type}
                      </span>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(opp.id);
                        }}
                        className="p-1 rounded text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        {isBookmarked ? (
                          <BookmarkCheck size={14} className="text-accent-cyan" />
                        ) : (
                          <Bookmark size={14} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Funding amount & Match info */}
                  <div className="grid grid-cols-3 gap-2.5 bg-white/[0.01] border border-white/5 rounded-xl p-3 font-mono text-[9px] mb-3">
                    <div>
                      <span className="text-slate-500 font-bold block text-[7.5px] uppercase">Amount</span>
                      <span className="text-white font-extrabold block text-glow-blue mt-0.5">{opp.amount}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block text-[7.5px] uppercase">Match Score</span>
                      <span className="text-accent-emerald font-extrabold block mt-0.5">{opp.matchRate}% Match</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block text-[7.5px] uppercase">Approval Chance</span>
                      <span className="text-accent-cyan font-bold block mt-0.5">~{opp.approvalChance}%</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                    {opp.description}
                  </p>

                  {/* AI Explanation dropdown toggler */}
                  <div className="mt-3">
                    <button
                      onClick={() => setSelectedOppId(isSelected ? null : opp.id)}
                      className="text-[8px] font-mono font-bold text-accent-purple hover:text-accent-purple/80 uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles size={9} className="animate-pulse" />
                      {isSelected ? "Hide AI Reasoning" : "Analyze AI Match Reason"}
                    </button>

                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-2 p-3 rounded-lg border border-accent-purple/20 bg-accent-purple/[0.01] text-[9.5px]"
                        >
                          <p className="text-slate-300 leading-relaxed font-semibold">
                            {opp.aiExplanation}
                          </p>
                          <div className="border-t border-white/5 pt-2 mt-2 font-mono text-[8.5px] text-slate-400">
                            <span className="text-slate-500 block uppercase font-bold text-[7.5px]">Eligibility Constraints</span>
                            <span className="block mt-0.5 italic">{opp.eligibility}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Footer Action buttons */}
                <div className="flex justify-between items-center border-t border-white/5 pt-3.5 mt-2.5 text-[8.5px] font-mono uppercase font-bold">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onCompare(opp)}
                      className="px-2.5 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer transition-colors flex items-center gap-1"
                    >
                      <Scale size={10} /> Compare
                    </button>
                    <button 
                      onClick={() => onApply(opp)}
                      className="px-2.5 py-1.5 rounded-lg border border-accent-cyan/15 bg-accent-cyan/5 hover:bg-accent-cyan/10 text-accent-cyan cursor-pointer transition-colors flex items-center gap-1"
                    >
                      Apply Center <ExternalLink size={10} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-slate-500">
                    <Calendar size={10} />
                    <span>Deadline: {opp.deadline}</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
