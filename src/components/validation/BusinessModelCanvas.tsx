"use client";

import React, { useState } from "react";
import { Edit2, Check, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CanvasBlock {
  id: string;
  title: string;
  defaultVal: string;
  aiTip: string;
  gridClasses: string;
}

const defaultBlocks: CanvasBlock[] = [
  {
    id: "partners",
    title: "Key Partners",
    defaultVal: "• Early-stage fintech advisory networks\n• Vetted startup compliance law firms\n• Sandbox banking providers",
    aiTip: "Partner with regional sponsor banks to pre-validate your compliance templates, increasing customer trust.",
    gridClasses: "md:col-span-2 md:row-span-2",
  },
  {
    id: "activities",
    title: "Key Activities",
    defaultVal: "• Continuous schema monitoring\n• Automatic policy translation\n• API developer portal updates",
    aiTip: "Automate policy parsing of FDIC and SEC regulation filings using localized LLM pipelines.",
    gridClasses: "md:col-span-2 md:row-span-1",
  },
  {
    id: "resources",
    title: "Key Resources",
    defaultVal: "• Compliance parser algorithms\n• Secured testing sandbox\n• Proprietary banking audit registries",
    aiTip: "File utility patents for your automatic API compliance scanning parser to defend against competitors.",
    gridClasses: "md:col-span-2 md:row-span-1",
  },
  {
    id: "propositions",
    title: "Value Propositions",
    defaultVal: "• 10x faster regulatory audits\n• Continuous transactional compliance monitoring\n• Vetted, ready-to-use policy schemas",
    aiTip: "Focus marketing on engineering cost reduction (saving developer hours spent on manual audits).",
    gridClasses: "md:col-span-2 md:row-span-2",
  },
  {
    id: "relationships",
    title: "Customer Relationships",
    defaultVal: "• Developer discord channel\n• Co-design pilot frameworks\n• Standardized SLA contract guidelines",
    aiTip: "Offer pre-seed founders a 'free audit simulator' to build high initial usage loops.",
    gridClasses: "md:col-span-2 md:row-span-1",
  },
  {
    id: "channels",
    title: "Channels",
    defaultVal: "• GitHub developer marketplaces\n• Fintech startup accelerators\n• Direct cold outbound outreach",
    aiTip: "Leverage YC and startup syndicate directory databases for rapid, direct founder reach.",
    gridClasses: "md:col-span-2 md:row-span-1",
  },
  {
    id: "segments",
    title: "Customer Segments",
    defaultVal: "• Pre-seed/Seed fintech companies\n• Mid-stage banking API providers\n• Tech-focused compliance consultants",
    aiTip: "Target SaaS platforms that handle user wallet funds first, as they face the highest compliance friction.",
    gridClasses: "md:col-span-2 md:row-span-2",
  },
  {
    id: "costs",
    title: "Cost Structure",
    defaultVal: "• AI query inference infrastructure\n• Senior compliance engineering team\n• Premium security auditing certifications",
    aiTip: "Run smaller, fine-tuned policy models instead of heavy GPT-4 endpoints to cut API costs by 70%.",
    gridClasses: "md:col-span-5 md:row-span-1",
  },
  {
    id: "revenues",
    title: "Revenue Streams",
    defaultVal: "• Subscription SaaS API volume pricing\n• Standard flat-fee developer seats\n• Premium compliance setup consulting",
    aiTip: "Introduce volumetric usage caps: billing scales directly with the volume of compliance API checks.",
    gridClasses: "md:col-span-5 md:row-span-1",
  },
];

export default function BusinessModelCanvas() {
  const [blocks, setBlocks] = useState<Record<string, string>>(
    defaultBlocks.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.defaultVal }), {})
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempText, setTempText] = useState("");
  const [hoveredTipId, setHoveredTipId] = useState<string | null>(null);

  const startEdit = (id: string) => {
    setEditingId(id);
    setTempText(blocks[id]);
  };

  const saveEdit = (id: string) => {
    setBlocks((prev) => ({ ...prev, [id]: tempText }));
    setEditingId(null);
  };

  return (
    <div className="w-full flex flex-col gap-5 select-none">
      
      {/* Header telemetry info */}
      <div className="flex justify-between items-center px-1">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Business Model Canvas</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Click cells to edit details; hover info badges for AI optimization advice.</p>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-10 gap-4 w-full">
        {defaultBlocks.map((block) => {
          const isEditing = editingId === block.id;
          const contentText = blocks[block.id];
          const isTipHovered = hoveredTipId === block.id;

          return (
            <motion.div
              key={block.id}
              layout
              className={`apple-glass p-4 bg-[#08080f]/45 min-h-[160px] flex flex-col justify-between relative group border border-white/5 hover:border-white/10 ${block.gridClasses}`}
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {block.title}
                  </span>
                  
                  <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                    <button
                      onMouseEnter={() => setHoveredTipId(block.id)}
                      onMouseLeave={() => setHoveredTipId(null)}
                      className="p-1 rounded text-slate-400 hover:text-accent-cyan cursor-pointer transition-colors relative"
                    >
                      <Info size={11} />
                      
                      {/* Floating Tip Popover */}
                      <AnimatePresence>
                        {isTipHovered && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            className="absolute bottom-6 right-0 w-56 apple-glass p-2.5 bg-[#0b0b14]/98 text-left z-20 pointer-events-none border border-accent-cyan/20"
                          >
                            <span className="text-[8px] font-bold text-accent-cyan uppercase tracking-wider block mb-1">
                              AI Recommendation
                            </span>
                            <p className="text-[9.5px] leading-relaxed text-slate-300 font-medium">
                              {block.aiTip}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                    
                    <button
                      onClick={() => (isEditing ? saveEdit(block.id) : startEdit(block.id))}
                      className="p-1 rounded text-slate-400 hover:text-white cursor-pointer transition-colors"
                    >
                      {isEditing ? <Check size={11} className="text-accent-emerald" /> : <Edit2 size={11} />}
                    </button>
                  </div>
                </div>

                {/* Content */}
                {isEditing ? (
                  <textarea
                    rows={4}
                    value={tempText}
                    onChange={(e) => setTempText(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-[10px] text-slate-200 focus:outline-none focus:border-accent-purple/40 resize-none font-mono"
                  />
                ) : (
                  <p className="text-[10px] text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">
                    {contentText}
                  </p>
                )}
              </div>

              {/* Edit feedback strip */}
              {isEditing && (
                <button
                  onClick={() => saveEdit(block.id)}
                  className="mt-2 text-[8px] font-bold text-accent-cyan hover:underline cursor-pointer uppercase tracking-wider self-start"
                >
                  Save changes
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
