"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Sparkles, FileText, Bookmark, Calendar, 
  MapPin, ShieldAlert, CheckCircle, ArrowRight, PlayCircle,
  RefreshCw, Star
} from "lucide-react";

export interface ResourceItem {
  id: string;
  title: string;
  category: "AI" | "Technology" | "Fundraising" | "Legal" | "Product" | "Marketing";
  type: "Playbook" | "Template" | "Document" | "Scheme" | "Course";
  desc: string;
  recommendedBy: string;
  matchScore: number;
  readTime: string;
  stars: number;
}

export const ALL_RESOURCES: ResourceItem[] = [
  {
    id: "res_1",
    title: "Delaware Sandbox Compliance Playbook",
    category: "Legal",
    type: "Playbook",
    desc: "Sequential checklist to clear regulatory testing loops, minimize licensing overheads, and coordinate bank-node API channels.",
    recommendedBy: "Sarah Jenkins",
    matchScore: 98,
    readTime: "15 min review",
    stars: 5
  },
  {
    id: "res_2",
    title: "Seed SAFE Note Dilution Cap Sheet",
    category: "Fundraising",
    type: "Template",
    desc: "Excel ledger model mapping SAFE caps post-money conversion dilution formulas to compare co-founder vesting percentages.",
    recommendedBy: "Sequoia Advisors",
    matchScore: 94,
    readTime: "Interactive tool",
    stars: 4
  },
  {
    id: "res_3",
    title: "Delaware incorporation certification checklists",
    category: "Legal",
    type: "Document",
    desc: "Delaware board templates, standard corporate bylaws, and founder stock purchase agreements.",
    recommendedBy: "Justice Partners",
    matchScore: 89,
    readTime: "25 min review",
    stars: 4
  },
  {
    id: "res_4",
    title: "MAS Singapore Fintech Sandbox Scheme",
    category: "Legal",
    type: "Scheme",
    desc: "Singapore Government non-dilutive grant sandbox supporting fintech startup operations with $200k allocations.",
    recommendedBy: "Apex Ventures",
    matchScore: 85,
    readTime: "Government Scheme",
    stars: 5
  },
  {
    id: "res_5",
    title: "Distributed Ledger Caching Architectures",
    category: "Technology",
    type: "Course",
    desc: "Stanford syllabus detailing thread caching optimizations, database read replicas design, and low-latency API wrappers.",
    recommendedBy: "Dr. Aris Thorne",
    matchScore: 91,
    readTime: "8 modules",
    stars: 4
  },
  {
    id: "res_6",
    title: "Bottom-Up TAM Sizing Calculator",
    category: "Marketing",
    type: "Template",
    desc: "SaaS framework mapping average user transaction pricing models to isolate realistic regional market segments.",
    recommendedBy: "Horizon Analysts",
    matchScore: 88,
    readTime: "Spreadsheet tool",
    stars: 4
  }
];

interface SemanticSearchProps {
  onOpenResource: (resource: ResourceItem) => void;
  selectedCategoryKey: string | null;
}

export default function SemanticSearch({ onOpenResource, selectedCategoryKey }: SemanticSearchProps) {
  const [query, setQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter(b => b !== id));
    } else {
      setBookmarks([...bookmarks, id]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 800);
  };

  const getFilteredResources = () => {
    let list = ALL_RESOURCES;

    // Filter by visual category planet click
    if (selectedCategoryKey) {
      const matchCat = selectedCategoryKey.replace("cat_", "").toLowerCase();
      list = list.filter(r => r.category.toLowerCase() === matchCat || 
                             (matchCat === "ai" && r.category === "Technology"));
    }

    // Filter by query parser
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(r => {
        const matchesWords = r.title.toLowerCase().includes(q) || 
                             r.desc.toLowerCase().includes(q) ||
                             r.category.toLowerCase().includes(q) ||
                             r.type.toLowerCase().includes(q);
        
        // Semantic intent matching rules
        const matchesIntent = 
          (q.includes("funding") || q.includes("seed") || q.includes("investor")) && r.category === "Fundraising" ||
          (q.includes("legal") || q.includes("delaware") || q.includes("sandbox") || q.includes("incorporation")) && r.category === "Legal" ||
          (q.includes("tech") || q.includes("database") || q.includes("compile")) && r.category === "Technology";
        
        return matchesWords || matchesIntent;
      });
    }

    return list;
  };

  const currentResources = getFilteredResources();

  const getBadgeColor = (type: ResourceItem["type"]) => {
    switch (type) {
      case "Playbook": return "text-accent-cyan bg-accent-cyan/5 border-accent-cyan/15";
      case "Template": return "text-accent-purple bg-accent-purple/5 border-accent-purple/15";
      case "Scheme": return "text-accent-emerald bg-accent-emerald/5 border-accent-emerald/15";
      case "Course": return "text-accent-pink bg-accent-pink/5 border-accent-pink/15";
      default: return "text-white bg-white/5 border-white/10";
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      
      {/* Semantic Search Input form */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2 bg-[#04040e]/60 border border-white/5 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search sandbox legal checks, TAM models, Safe cap projections..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-[10.5px] bg-[#030308]/80 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40 font-mono"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all tracking-wider flex items-center justify-center gap-1.5 shrink-0"
        >
          {isSearching ? <RefreshCw size={11} className="animate-spin" /> : "Semantic Search"}
        </button>
      </form>

      {/* Suggested prompts list */}
      <div className="flex flex-wrap gap-1.5 font-mono text-[8px] text-slate-500 leading-normal select-none -mt-2">
        <span className="font-bold uppercase self-center mr-1">Suggestions:</span>
        {[
          "Preparing for seed funding",
          "Delaware incorporation checklists",
          "Singapore fintech sandbox grants"
        ].map((sug) => (
          <button
            key={sug}
            type="button"
            onClick={() => setQuery(sug)}
            className="px-2 py-0.5 rounded bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all"
          >
            "{sug}"
          </button>
        ))}
      </div>

      {/* Grid of Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentResources.map((res) => {
          const isBookmarked = bookmarks.includes(res.id);
          const badgeClass = getBadgeColor(res.type);

          return (
            <div
              key={res.id}
              onClick={() => onOpenResource(res)}
              className="apple-glass bg-[#080814]/75 border border-white/5 hover:border-white/10 rounded-3xl p-5 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[200px]"
            >
              <div>
                {/* HUD Header */}
                <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[7.5px] font-mono font-bold uppercase border ${badgeClass}`}>
                      {res.type}
                    </span>
                    <span className="text-accent-cyan text-[9px] font-black font-mono flex items-center gap-0.5">
                      <Sparkles size={10} className="animate-pulse" /> {res.matchScore}% Match
                    </span>
                  </div>

                  <button
                    onClick={(e) => toggleBookmark(res.id, e)}
                    className="p-1 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-all"
                  >
                    <Bookmark size={11} className={isBookmarked ? "text-accent-cyan fill-accent-cyan" : ""} />
                  </button>
                </div>

                {/* Title */}
                <div>
                  <h4 className="text-[11px] font-black font-mono text-white leading-normal uppercase group-hover:text-accent-cyan transition-colors">
                    {res.title}
                  </h4>
                  <p className="text-[9.5px] text-slate-400 mt-2 font-mono leading-relaxed line-clamp-3">
                    {res.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Telemetry details */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[8.5px] border-t border-white/5 pt-3 mt-4 text-slate-500">
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">RECS BY</span>
                  <span className="text-white font-extrabold block mt-0.5 truncate">{res.recommendedBy.split(" ")[0]}</span>
                </div>
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">Scope</span>
                  <span className="text-white font-extrabold block mt-0.5 truncate">{res.readTime}</span>
                </div>
                <div>
                  <span className="text-[6.5px] text-slate-600 block uppercase font-bold">User Rating</span>
                  <span className="text-accent-emerald font-extrabold block mt-0.5 flex gap-0.5 items-center">
                    {Array.from({ length: res.stars }).map((_, i) => (
                      <Star key={i} size={8} className="fill-accent-emerald" />
                    ))}
                  </span>
                </div>
              </div>

            </div>
          );
        })}

        {currentResources.length === 0 && (
          <div className="col-span-2 border border-dashed border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center gap-3">
            <ShieldAlert size={28} className="text-accent-purple" />
            <div className="font-mono text-xs text-slate-500 font-bold uppercase">
              No matching resources discovered
            </div>
            <button
              onClick={() => { setQuery(""); }}
              className="text-[9px] font-mono font-black text-accent-cyan uppercase tracking-wider bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded hover:bg-accent-cyan/25 transition-all"
            >
              Reset Search Parameters
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
