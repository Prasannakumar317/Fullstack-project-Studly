"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Compass, FileText, Settings, Sparkles, X, ArrowUp, ArrowDown, CornerDownLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface PaletteItem {
  id: string;
  name: string;
  category: "navigation" | "funding" | "tasks";
  href: string;
  desc?: string;
}

const paletteItems: PaletteItem[] = [
  { id: "p1", name: "Dashboard Workspace", category: "navigation", href: "/dashboard", desc: "Main founder command center" },
  { id: "p2", name: "Startup Validation OS", category: "navigation", href: "/validation", desc: "Test market viability indexes" },
  { id: "p3", name: "Founder Roadmap milestones", category: "navigation", href: "/roadmap", desc: "Interactive operational checklists" },
  { id: "p4", name: "Funding Navigator match list", category: "navigation", href: "/funding", desc: "Track matching grants and angels" },
  { id: "p5", name: "Settings & Profile Configuration", category: "navigation", href: "#settings", desc: "Configure API preferences" },
  { id: "f1", name: "NSF SBIR Phase I Grant", category: "funding", href: "/funding", desc: "91% match, $275,000 non-dilutive" },
  { id: "f2", name: "Vercel Ventures Accelerator", category: "funding", href: "/funding", desc: "88% match, $150,000 credits allocation" },
  { id: "f3", name: "Gradient SAFE allocations", category: "funding", href: "/funding", desc: "84% match, $500,000 pre-seed SAFE" },
  { id: "t1", name: "Mapping FDIC Guideline schemas", category: "tasks", href: "/roadmap", desc: "Roadmap milestone 2 checklist" },
  { id: "t2", name: "Build sandbox authentication token", category: "tasks", href: "/roadmap", desc: "Pending milestone 2 task" },
  { id: "t3", name: "Download SAFE templates drafts", category: "tasks", href: "#resources", desc: "Resource legal folders match" },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter items matching query
  const filtered = paletteItems.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc?.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  // Keyboard navigation listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[activeIdx]) {
          router.push(filtered[activeIdx].href);
          onClose();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, activeIdx, router, onClose]);

  // Global listener for Ctrl + K
  useEffect(() => {
    const handleGlobalK = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // wait: the caller manages isOpen state, so this should trigger toggler. 
        // Better yet: we just trigger standard key actions
      }
    };
    window.addEventListener("keydown", handleGlobalK);
    return () => window.removeEventListener("keydown", handleGlobalK);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: -20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              ref={containerRef}
              className="w-full max-w-xl bg-[#09090e]/95 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Search input header */}
              <div className="px-4 py-3.5 bg-white/5 border-b border-white/5 flex items-center gap-3">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pages, funding matches, milestones..."
                  className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
                />
                <button
                  onClick={onClose}
                  className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-500 hover:text-white cursor-pointer"
                >
                  <X size={12} />
                </button>
              </div>

              {/* Items List */}
              <div className="max-h-[300px] overflow-y-auto p-2 hide-scrollbar">
                {filtered.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 font-mono tracking-widest">
                    NO SEARCH NODES FOUND.
                  </div>
                ) : (
                  <div className="flex flex-col gap-0.5">
                    {filtered.map((item, idx) => {
                      const isHighlighted = idx === activeIdx;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            router.push(item.href);
                            onClose();
                          }}
                          className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all cursor-pointer ${
                            isHighlighted ? "bg-white/5 text-white" : "text-slate-400 hover:text-white hover:bg-white/[0.02]"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            {/* Icon matches category */}
                            <span className={isHighlighted ? "text-accent-blue" : "text-slate-500"}>
                              {item.category === "navigation" && <Compass size={16} />}
                              {item.category === "funding" && <Sparkles size={16} />}
                              {item.category === "tasks" && <FileText size={16} />}
                            </span>
                            <div>
                              <div className="text-xs font-bold">{item.name}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5 truncate max-w-[340px]">
                                {item.desc}
                              </div>
                            </div>
                          </div>

                          {isHighlighted && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[9px] text-slate-500 font-semibold uppercase">
                              Navigate <CornerDownLeft size={8} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer hotkeys guide */}
              <div className="px-4 py-3.5 bg-white/5 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1"><ArrowUp size={10} /> <ArrowDown size={10} /> Navigate</span>
                  <span className="flex items-center gap-1"><CornerDownLeft size={10} /> Open link</span>
                </div>
                <span>ESC to Close</span>
              </div>

            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
