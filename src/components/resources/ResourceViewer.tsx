"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, FileText, Sparkles, Download, ChevronRight, 
  BrainCircuit, Save, HelpCircle 
} from "lucide-react";
import { ResourceItem } from "./SemanticSearch";

interface ResourceViewerProps {
  resource: ResourceItem | null;
  onClose: () => void;
}

interface MockResourceData {
  summary: string;
  takeaways: string[];
  insights: { title: string; desc: string }[];
  flashcards: { q: string; a: string }[];
}

const MOCK_RESOURCE_DETAILS: Record<string, MockResourceData> = {
  res_1: {
    summary: "Comprehensive step-by-step regulatory guidance for fintech startups navigating sandbox authorization. Focuses on minimizing upfront compliance expenditures while securing banking rails.",
    takeaways: [
      "Leverage Section 12-A exemptions to test asset-backed transfers before locking capital.",
      "Limit sandbox exposure to 24 months, trigger extension audits by Month 18.",
      "Integrate ring-fenced bank escrow accounts to guarantee deposit security."
    ],
    insights: [
      { title: "Escrow Ringfencing", desc: "Keep all client transactions in isolated ledger nodes to prevent parent entity liability exposure." },
      { title: "Velocity Thresholds", desc: "Sandbox rules restrict maximum transaction volume to $5M before full licensing is mandated." },
      { title: "Interoperability", desc: "API connections must utilize AES-256 wrapping with pre-approved banking partner gateways." }
    ],
    flashcards: [
      { q: "What is the primary duration cap of the Delaware compliance sandbox?", a: "24 months, with a single 6-month extension option." },
      { q: "What transaction velocity triggers automatic sandbox graduation?", a: "Reaching $5,000,000 in cumulative volume or 10,000 active retail accounts." },
      { q: "How are consumer assets protected from startup insolvency?", a: "By depositing them into ring-fenced escrow accounts under state-chartered partner banks." }
    ]
  },
  res_2: {
    summary: "Advanced capitalization model designed to calculate founder, advisor, and employee equity dilution through consecutive SAFE Note funding rounds (pre and post-money conversion triggers).",
    takeaways: [
      "Analyze post-money SAFE dilution cap formulas to model co-founder shares.",
      "Understand valuation caps vs. discount rates impact on share allocation.",
      "Keep option pool expansion schedules separate to prevent unexpected dilution."
    ],
    insights: [
      { title: "Post-Money Cap conversion", desc: "Converts shares based on the target post-money valuation cap rather than pre-round share counts." },
      { title: "Dilution Formula", desc: "SAFE shares = SAFE Investment / (Valuation Cap / Post-Money Capitalization)." },
      { title: "Unallocated Option Pools", desc: "Expanding option pools directly dilutes existing founders before SAFE conversions trigger." }
    ],
    flashcards: [
      { q: "What is the difference between a pre-money and post-money SAFE?", a: "Post-money SAFEs lock in ownership percentages before the new round; pre-money SAFEs dilute dynamically alongside the new equity round." },
      { q: "How does a discount rate (e.g. 20%) affect SAFE conversions?", a: "It guarantees SAFE holders purchase shares at 80% of the price paid by series investors, in the absence of a valuation cap hit." },
      { q: "What does Post-Money Capitalization include?", a: "Includes all pre-round shares plus all outstanding options, warrants, and all SAFE conversions combined." }
    ]
  },
  res_3: {
    summary: "Chronological documentation checklists required for valid corporate setup, shareholder consensus, intellectual property assignment, and board governance in Delaware.",
    takeaways: [
      "Prepare certificate of incorporation with 10M shares authorized at $0.0001 par value.",
      "Ensure all founders sign IP Assignment Agreements before writing code.",
      "Implement standard 4-year vesting with a 1-year cliff for co-founder stock agreements."
    ],
    insights: [
      { title: "Par Value Rules", desc: "Always set low par value ($0.0001) to minimize Delaware Franchise tax liability computations." },
      { title: "Section 83(b) Election", desc: "File with IRS within 30 days of stock purchase to lock tax rates based on initial low value." },
      { title: "IP Assignment", desc: "All background intellectual property must be officially sold to the corporation for $1." }
    ],
    flashcards: [
      { q: "Within how many days must a founder file an IRS Section 83(b) election?", a: "Within 30 calendar days of purchasing or being issued stock, with zero exceptions." },
      { q: "What is a standard vesting schedule for early tech startups?", a: "4 years vesting with a 1-year cliff (25% vest at month 12, then monthly thereafter)." },
      { q: "Why set Par Value to $0.0001 rather than $1.00?", a: "To minimize Delaware franchise tax calculation, which scales with asset size and par values." }
    ]
  },
  res_4: {
    summary: "Operational criteria for the Monetary Authority of Singapore (MAS) Fintech Regulatory Sandbox. Details eligibility for direct non-dilutive development grant capital.",
    takeaways: [
      "Eligible startups must present novel tech solutions not currently available in local markets.",
      "Grant allocations of up to $200k support trial operations and security audits.",
      "Relaxed regulatory requirements include temporary exemptions from capital adequacy ratio ratios."
    ],
    insights: [
      { title: "Exemption Thresholds", desc: "Allows operation under relaxed licensing mandates for up to 18 months." },
      { title: "Grant Co-Funding", desc: "Co-funds up to 70% of third-party audit expenses and technical security compliance." },
      { title: "Exit Planning", desc: "Startups must showcase pathways to transition into full license compliance upon exiting." }
    ],
    flashcards: [
      { q: "What is the maximum duration under the MAS Sandbox?", a: "Usually 12 to 18 months depending on the specific fintech vertical under review." },
      { q: "What key relaxation is offered for sandbox applicants?", a: "Temporary exemptions from standard paid-up capital and minimum liquidity requirements." },
      { q: "How much co-funding does the MAS Sandbox Grant offer?", a: "Up to 70% of qualifying expenses, capped at $200,000 SGD." }
    ]
  },
  res_5: {
    summary: "High-performance database and caching strategies for blockchain networks and high-throughput startup platforms. Evaluates write replica distributions.",
    takeaways: [
      "Implement Redis caching nodes in front of relational DBs to eliminate query bottlenecks.",
      "Use read replicas for analysis, reserving main databases for transactions.",
      "Secure API pathways with Redis Rate Limiting tokens to stop DDoS attacks."
    ],
    insights: [
      { title: "Cache Eviction", desc: "Utilize Least Recently Used (LRU) rules to maintain low RAM footprints." },
      { title: "Write Replication Lag", desc: "Expect 50-200ms latency between master database updates and read replicas." },
      { title: "Rate Limits", desc: "Apply token bucket algorithms to filter incoming web client traffic." }
    ],
    flashcards: [
      { q: "What is the primary risk of using read-replicas for active UI updates?", a: "Replication lag may cause the UI to load stale data before replica updates are synchronized." },
      { q: "What is an LRU cache eviction policy?", a: "It automatically discards the least recently used keys when memory limits are reached." },
      { q: "How does Redis Rate Limiting protect APIs?", a: "It tracks client IPs via fast RAM tokens, blocking queries exceeding designated thresholds." }
    ]
  },
  res_6: {
    summary: "A formulaic spreadsheet guide detailing bottom-up sizing metrics to isolate real, addressable target user populations rather than relying on top-down estimations.",
    takeaways: [
      "Calculate TAM by multiplying total customer count by average annual contract value (ACV).",
      "Differentiate between Total Addressable (TAM), Serviceable Addressable (SAM), and Obtainable (SOM) markets.",
      "Base buyer populations on verified business registry metrics."
    ],
    insights: [
      { title: "Bottom-Up Precision", desc: "Calculated via: (Number of buyers in segment) x (Price of product) = Total TAM." },
      { title: "SAM Identification", desc: "The share of TAM that fits your specific product distribution channel constraints." },
      { title: "SOM Realism", desc: "The percentage of SAM you can realistically capture in the next 12-24 months." }
    ],
    flashcards: [
      { q: "Why is bottom-up TAM preferred over top-down TAM by top VCs?", a: "Bottom-up relies on verified customer volume and pricing data, whereas top-down depends on broad, unproven analyst estimations." },
      { q: "What does ACV stand for in market sizing?", a: "Annual Contract Value: the average revenue generated per customer contract per year." },
      { q: "How is SOM calculated?", a: "Determined by your current GTM capability, sales capacity, and competitor market share targets." }
    ]
  }
};

export default function ResourceViewer({ resource, onClose }: ResourceViewerProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "insights" | "flashcards" | "notes">("summary");
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState<string>("");
  const [isSaved, setIsSaved] = useState(false);

  // Initialize or load notes for specific resource
  React.useEffect(() => {
    if (resource) {
      const savedNotes = localStorage.getItem(`notes_${resource.id}`);
      setNotes(savedNotes || `// Interactive Notepad for: ${resource.title}\n\n- Write your takeaways, questions, and action items here...\n\n`);
      setIsSaved(false);
      setActiveTab("summary");
      setFlippedCards({});
    }
  }, [resource]);

  if (!resource) return null;

  const details = MOCK_RESOURCE_DETAILS[resource.id] || {
    summary: "No additional summary details loaded for this document module.",
    takeaways: ["Verify resource index references", "Check database telemetry connectivity"],
    insights: [{ title: "Null Dataset", desc: "No specific telemetry mapped for this resource code." }],
    flashcards: [{ q: "Check configuration?", a: "Details are missing in mockDb." }]
  };

  const handleSaveNotes = () => {
    localStorage.setItem(`notes_${resource.id}`, notes);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleExportNotes = () => {
    const element = document.createElement("a");
    const file = new Blob([notes], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${resource.title.replace(/\s+/g, "_")}_Notes.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const toggleCardFlip = (idx: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010103]/85 backdrop-blur-md pointer-events-auto">
        
        {/* Backdrop click close */}
        <div className="absolute inset-0 cursor-default" onClick={onClose} />

        {/* Modal body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-full max-w-4xl h-[85vh] apple-glass bg-[#080816]/90 border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between relative shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
        >
          {/* Scanner Overlay Line */}
          <div className="scanner-overlay" />

          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 relative z-10 bg-[#060612]/75">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent-cyan/10 border border-accent-cyan/20 rounded-xl">
                <FileText size={16} className="text-accent-cyan" />
              </div>
              <div>
                <span className="text-[7px] font-mono font-black text-slate-500 uppercase tracking-widest block">
                  IN-PLATFORM READER // CATEGORY: {resource.category}
                </span>
                <h2 className="text-xs font-black font-mono text-white uppercase tracking-wide mt-0.5">
                  {resource.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-accent-cyan text-[9px] font-black font-mono flex items-center gap-0.5 bg-accent-cyan/5 border border-accent-cyan/20 px-2 py-0.5 rounded-lg">
                <Sparkles size={9} className="animate-pulse" /> {resource.matchScore}% Match
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer border border-white/5"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/5 px-6 py-1 bg-[#04040a]/40 relative z-10">
            {[
              { id: "summary", label: "AI Summary" },
              { id: "insights", label: "Key Insights" },
              { id: "flashcards", label: "Flashcards" },
              { id: "notes", label: "Founder Notes" }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2.5 font-mono text-[9px] font-black uppercase tracking-wider transition-colors relative cursor-pointer ${
                    isActive ? "text-accent-cyan" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div 
                      layoutId="viewerTabGlow"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Content Space (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-6 relative z-10 bg-[#04040a]/20">
            {activeTab === "summary" && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                <div className="apple-glass bg-[#08081a]/55 border border-white/5 p-5 rounded-2xl">
                  <h3 className="text-[10px] font-black font-mono text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <BrainCircuit size={13} className="text-accent-cyan" />
                    AI Overview Briefing
                  </h3>
                  <p className="text-[10px] text-slate-300 font-mono leading-relaxed">
                    {details.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-[9.5px] font-black font-mono text-slate-400 uppercase tracking-widest mb-3">
                    Core Operational Takeaways
                  </h3>
                  <div className="flex flex-col gap-3">
                    {details.takeaways.map((takeaway, idx) => (
                      <div key={idx} className="flex gap-3 bg-white/[0.01] border border-white/5 p-4 rounded-xl items-start">
                        <span className="w-5 h-5 rounded-md bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan text-[9px] font-mono font-bold shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-[10px] text-slate-300 font-mono leading-normal">
                          {takeaway}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "insights" && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {details.insights.map((ins, idx) => (
                  <div key={idx} className="apple-glass bg-[#08081a]/65 border border-white/5 p-5 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-all min-h-[160px]">
                    <div>
                      <div className="text-[7.5px] font-mono text-accent-cyan font-bold uppercase tracking-widest mb-2">
                        METRIC NODE // 0{idx + 1}
                      </div>
                      <h4 className="text-[10.5px] font-black font-mono text-white uppercase tracking-wider">
                        {ins.title}
                      </h4>
                      <p className="text-[9.5px] text-slate-400 font-mono mt-2 leading-relaxed">
                        {ins.desc}
                      </p>
                    </div>
                    <ChevronRight size={14} className="text-slate-600 self-end mt-4" />
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "flashcards" && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[8px] font-mono text-slate-500 uppercase font-black">
                    Interactive Recall Deck (Click to Flip)
                  </span>
                  <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-accent-cyan font-bold">
                    <HelpCircle size={10} /> Flip to test memory
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {details.flashcards.map((card, idx) => {
                    const isFlipped = flippedCards[idx] || false;
                    return (
                      <div 
                        key={idx}
                        onClick={() => toggleCardFlip(idx)}
                        className="relative h-64 w-full perspective cursor-pointer group"
                      >
                        {/* 3D Card Shell */}
                        <motion.div
                          animate={{ rotateY: isFlipped ? 180 : 0 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                          className="w-full h-full relative"
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          {/* Front Side */}
                          <div 
                            className="absolute inset-0 apple-glass bg-[#09091c]/85 border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-lg"
                            style={{ backfaceVisibility: "hidden" }}
                          >
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                              <span className="text-[7.5px] font-mono text-slate-500 uppercase font-black">
                                FLASHCARD 0{idx + 1}
                              </span>
                              <span className="text-[7px] font-mono text-accent-cyan font-bold uppercase tracking-wider">
                                QUESTION
                              </span>
                            </div>
                            <p className="text-[10.5px] text-white font-mono font-bold leading-normal text-center my-auto">
                              {card.q}
                            </p>
                            <span className="text-[8px] text-slate-500 font-mono text-center block uppercase tracking-wider group-hover:text-accent-cyan transition-colors">
                              Click to Flip
                            </span>
                          </div>

                          {/* Back Side */}
                          <div 
                            className="absolute inset-0 apple-glass bg-[#060e18]/90 border border-accent-cyan/30 rounded-2xl p-5 flex flex-col justify-between shadow-lg"
                            style={{ 
                              backfaceVisibility: "hidden", 
                              transform: "rotateY(180deg)" 
                            }}
                          >
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                              <span className="text-[7.5px] font-mono text-accent-cyan font-bold uppercase">
                                FLASHCARD 0{idx + 1}
                              </span>
                              <span className="text-[7px] font-mono text-accent-emerald font-bold uppercase tracking-wider">
                                EXPLAINED
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-200 font-mono leading-relaxed text-center my-auto">
                              {card.a}
                            </p>
                            <span className="text-[8px] text-slate-400 font-mono text-center block uppercase tracking-wider">
                              Click to Return
                            </span>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "notes" && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-mono text-slate-500 uppercase font-black">
                    Founder Sandbox Notepad
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveNotes}
                      className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[9px] font-black uppercase rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save size={11} className="text-accent-cyan" />
                      {isSaved ? "Saved to Memory" : "Save Notes"}
                    </button>
                    <button
                      onClick={handleExportNotes}
                      className="px-3 py-1 bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/30 text-accent-cyan font-mono text-[9px] font-black uppercase rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={11} />
                      Export (.txt)
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-[250px] relative border border-white/10 rounded-2xl overflow-hidden bg-[#030308]/90">
                  <div className="absolute right-3 top-3 text-[7.5px] font-mono text-slate-600 pointer-events-none select-none">
                    LOCAL SYNC ACTIVE
                  </div>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full h-full p-5 text-[10px] font-mono bg-transparent text-slate-200 border-none outline-none focus:ring-0 resize-none leading-relaxed"
                  />
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer controls */}
          <div className="p-4 bg-[#05050f]/80 border-t border-white/5 flex justify-between items-center relative z-10 text-slate-500 font-mono text-[8.5px]">
            <div>
              <span>Status: </span>
              <span className="text-accent-emerald font-bold">READY TO DEPLOY</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[7.5px] text-slate-600 block uppercase font-bold">READ TIME: </span>
              <span className="text-white font-extrabold">{resource.readTime}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
