"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, FileText, Download, Play, Compass, ExternalLink, Sparkles } from "lucide-react";

interface Resource {
  id: string;
  title: string;
  type: "Playbook" | "Book" | "Course" | "Template" | "Framework";
  desc: string;
  recommendedBy: string;
  matchScore: number;
  readTime: string;
}

const DEFAULT_RESOURCES: Resource[] = [
  {
    id: "res_1",
    title: "Delaware Sandbox Compliance Playbook",
    type: "Playbook",
    desc: "Sequential checklist to clear regulatory testing loops, minimize licensing overheads, and coordinate bank-node API channels.",
    recommendedBy: "Sarah Jenkins",
    matchScore: 98,
    readTime: "15 min review"
  },
  {
    id: "res_2",
    title: "High Growth Handbook",
    type: "Book",
    desc: "Elad Gil's tactical advisor manual outlining organizational chart design, early product execution, and late stage scaling rails.",
    recommendedBy: "Roelof Botha",
    matchScore: 94,
    readTime: "4 hour study"
  },
  {
    id: "res_3",
    title: "Distributed Ledger Caching Architectures",
    type: "Course",
    desc: "Stanford syllabus detailing thread caching optimizations, database read replicas design, and low-latency API wrappers.",
    recommendedBy: "Dr. Aris Thorne",
    matchScore: 91,
    readTime: "8 modules"
  },
  {
    id: "res_4",
    title: "Seed SAFE Note Dilution Cap Sheet",
    type: "Template",
    desc: "Excel ledger model mapping SAFE caps post-money conversion dilution formulas to compare co-founder vesting percentages.",
    recommendedBy: "Sequoia Advisors",
    matchScore: 88,
    readTime: "Interactive tool"
  },
  {
    id: "res_5",
    title: "Bottom-Up TAM Sizing Calculator",
    type: "Framework",
    desc: "SaaS framework mapping average user transaction pricing models to isolate realistic regional market segments.",
    recommendedBy: "Horizon Analysts",
    matchScore: 85,
    readTime: "Spreadsheet tool"
  }
];

export default function LearningHub() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "PLAYBOOK" | "BOOK" | "TEMPLATE" | "COURSE">("ALL");

  const filteredResources = activeFilter === "ALL"
    ? DEFAULT_RESOURCES
    : DEFAULT_RESOURCES.filter((r) => r.type.toUpperCase() === activeFilter);

  const getIcon = (type: Resource["type"]) => {
    switch (type) {
      case "Playbook":
      case "Framework":
        return <Compass size={14} className="text-accent-cyan" />;
      case "Book":
        return <BookOpen size={14} className="text-accent-purple" />;
      case "Course":
        return <Play size={14} className="text-accent-emerald" />;
      case "Template":
        return <FileText size={14} className="text-accent-pink" />;
    }
  };

  const handleDownloadResource = (res: Resource) => {
    const content = `================================================
STUDLYF LEARNING HUB MANIFESTO
================================================
Resource: ${res.title}
Category: ${res.type}
AI Recommendation Index: ${res.matchScore}% Match
Recommended By: ${res.recommendedBy}

Manifest Details:
${res.desc}

Status: Ready for Sandbox Execution.
`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${res.title.replace(/\s+/g, "_")}_Manifest.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      
      {/* Visual Header & Filter Pills */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <BookOpen size={13} className="text-accent-purple animate-spin [animation-duration:8s]" />
          AI Learning Hub & Frameworks
        </div>

        {/* Filter buttons */}
        <div className="bg-[#05050b]/80 p-1 rounded-xl border border-white/5 flex gap-1 font-mono text-[8px] font-bold self-stretch sm:self-auto justify-start overflow-x-auto">
          {["ALL", "PLAYBOOK", "BOOK", "TEMPLATE", "COURSE"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type as any)}
              className={`px-2 py-1 rounded-lg cursor-pointer transition-all ${
                activeFilter === type 
                  ? "bg-white/10 text-white border border-white/5" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Resource Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredResources.map((res, index) => (
            <motion.div
              key={res.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="apple-glass bg-[#080814]/75 border border-white/5 hover:border-white/10 rounded-3xl p-5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[200px] relative group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl pointer-events-none group-hover:bg-white/[0.02] transition-all" />
              
              <div>
                {/* Header card HUD */}
                <div className="flex items-center justify-between mb-3.5 border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-mono text-[8.5px] font-bold text-slate-400">
                    {getIcon(res.type)}
                    <span className="uppercase">{res.type}</span>
                  </div>

                  <span className="text-accent-cyan text-[8.5px] font-black font-mono flex items-center gap-0.5">
                    <Sparkles size={9} className="animate-pulse" /> {res.matchScore}% AI Match
                  </span>
                </div>

                {/* Resource Title */}
                <h4 className="text-[11px] font-black font-mono text-white leading-normal uppercase group-hover:text-accent-cyan transition-colors">
                  {res.title}
                </h4>

                {/* Description */}
                <p className="text-[9.5px] text-slate-400 font-mono leading-relaxed mt-2 line-clamp-3">
                  {res.desc}
                </p>
              </div>

              {/* Footer specs details & download triggers */}
              <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center font-mono text-[8px] text-slate-500">
                <div>
                  <span className="text-slate-600 block uppercase font-bold">RECS BY</span>
                  <span className="text-white font-extrabold block mt-0.5">{res.recommendedBy}</span>
                </div>

                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-white/5 rounded text-slate-300 font-bold self-center">
                    {res.readTime}
                  </span>
                  <button
                    onClick={() => handleDownloadResource(res)}
                    className="p-1.5 rounded-lg bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/25 text-accent-cyan transition-all"
                    title="Download Template / Playbook"
                  >
                    <Download size={11} />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
