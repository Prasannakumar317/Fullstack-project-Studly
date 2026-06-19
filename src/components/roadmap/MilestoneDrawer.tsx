"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, CheckSquare, Square, Bookmark, Hammer, Terminal, AlertTriangle } from "lucide-react";
import { Milestone } from "./RoadmapCanvas";

interface MilestoneDrawerProps {
  milestone: Milestone | null;
  onClose: () => void;
  onToggleTask: (milestoneId: string, taskIdx: number) => void;
  onSaveNotes: (milestoneId: string, notes: string) => void;
  savedNotes: Record<string, string>;
}

export default function MilestoneDrawer({
  milestone,
  onClose,
  onToggleTask,
  onSaveNotes,
  savedNotes,
}: MilestoneDrawerProps) {
  const [noteInput, setNoteInput] = useState("");

  useEffect(() => {
    if (milestone) {
      setNoteInput(savedNotes[milestone.id] || "");
    }
  }, [milestone, savedNotes]);

  if (!milestone) return null;

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNoteInput(val);
    onSaveNotes(milestone.id, val);
  };

  // Generate mock tools based on phase
  const getToolsAndResources = (phase: number) => {
    if (phase <= 3) {
      return {
        tools: ["SurveyMonkey", "Stripe Pricing Calculator", "Figma wireframes"],
        templates: ["B2B SaaS Business Model Model", "Ecosystem map checklist"],
        articles: ["Calculating fintech TAM limits", "Stripe volumetric subscription design"],
      };
    } else if (phase <= 6) {
      return {
        tools: ["Docker API Sandbox", "GitHub actions policy checker", "Clerky incorporation"],
        templates: ["FDIC secure API validation boilerplate", "Standard Pre-Seed SAFE Agreement"],
        articles: ["Building secure sandbox databases", "Guide to founder share vest schedules"],
      };
    } else {
      return {
        tools: ["HubSpot outbound integrations", "Google Analytics", "Notion roadmap sync"],
        templates: ["Accelerator application pitches outline", "PR launch briefs template"],
        articles: ["Accelerator pitching advice logs", "How to raise VC seed syndicates"],
      };
    }
  };

  const currentResources = getToolsAndResources(milestone.phase);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none select-none">
      
      {/* Dim backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 pointer-events-auto cursor-pointer"
      />

      {/* Slide-over panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 220, damping: 25 }}
        className="absolute right-0 top-0 bottom-0 w-[420px] max-w-full bg-[#05050b]/98 border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto pointer-events-auto text-left"
      >
        <div>
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
            <div>
              <span className="text-[8px] font-mono font-bold uppercase tracking-wider" style={{ color: milestone.color }}>
                Phase {milestone.phase} • Milestone Details
              </span>
              <h3 className="text-sm font-black text-white tracking-wide mt-0.5">
                {milestone.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-4 text-xs">
            
            {/* Status & Deadline Metadata */}
            <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] grid grid-cols-2 gap-3 font-mono text-[9.5px]">
              <div>
                <span className="text-slate-500 font-bold uppercase block text-[7.5px] tracking-wider">Launch Target</span>
                <span className="text-white font-bold block mt-0.5">{milestone.deadline}</span>
              </div>
              <div>
                <span className="text-slate-500 font-bold uppercase block text-[7.5px] tracking-wider">Priority Level</span>
                <span className="text-white font-bold block mt-0.5">{milestone.priority}</span>
              </div>
              <div className="col-span-2 border-t border-white/5 pt-2 mt-1">
                <span className="text-slate-500 font-bold uppercase block text-[7.5px] tracking-wider">Dependency</span>
                <span className="text-slate-400 italic block mt-0.5">{milestone.dependency}</span>
              </div>
            </div>

            {/* Checklist items */}
            <div className="flex flex-col gap-2">
              <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                Execution Tasks Checklist
              </span>
              <ul className="flex flex-col gap-1.5 font-semibold text-slate-300">
                {milestone.tasks.map((task, idx) => (
                  <li
                    key={idx}
                    onClick={() => onToggleTask(milestone.id, idx)}
                    className="flex gap-2.5 items-center cursor-pointer hover:text-white transition-colors"
                  >
                    {task.done ? (
                      <CheckSquare size={13} className="text-accent-cyan shrink-0" />
                    ) : (
                      <Square size={13} className="text-slate-600 shrink-0" />
                    )}
                    <span className={task.done ? "line-through text-slate-500" : ""}>
                      {task.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI suggestions */}
            <div className="p-4 rounded-xl border border-accent-purple/20 bg-accent-purple/[0.02] flex flex-col gap-2 relative overflow-hidden">
              <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-accent-purple font-bold uppercase tracking-widest border-b border-accent-purple/10 pb-1.5">
                <Terminal size={11} className="animate-pulse" /> AI CSO Suggestion
              </div>
              <p className="text-[10px] leading-relaxed text-slate-300 font-medium">
                {milestone.phase <= 3 ? (
                  "Target the $12.4B fintech compliance sector first. Align transactional billing tiers with early pilot volumes to secure validation before building custom code bases."
                ) : milestone.phase <= 6 ? (
                  "Prioritize building isolated API sandbox containers. Corporate sponsor banks will demand clean, sandboxed testing scopes before executing co-design pilot trials."
                ) : (
                  "Prepare pitch documents early using NSF Phase I grant guidelines. The 91% topic match represents a vital $275k non-dilutive bridge capital for pre-seed run rates."
                )}
              </p>
            </div>

            {/* Resources list */}
            <div className="flex flex-col gap-2.5 border-t border-white/5 pt-3">
              <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                Recommended Resources & Tools
              </span>
              <div className="flex flex-col gap-2 font-semibold">
                
                {/* Tools */}
                <div className="flex gap-2 items-start">
                  <Hammer size={12} className="text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[7.5px] text-slate-500 uppercase tracking-widest block font-mono">Tools</span>
                    <span className="text-[10.5px] text-slate-300 mt-0.5 block">
                      {currentResources.tools.join(", ")}
                    </span>
                  </div>
                </div>

                {/* Templates */}
                <div className="flex gap-2 items-start">
                  <Bookmark size={12} className="text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[7.5px] text-slate-500 uppercase tracking-widest block font-mono">Templates</span>
                    <span className="text-[10.5px] text-slate-300 mt-0.5 block text-accent-cyan">
                      {currentResources.templates.join(" • ")}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Notes Section */}
            <div className="flex flex-col gap-2 border-t border-white/5 pt-3">
              <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                Founder Notes
              </span>
              <textarea
                rows={3}
                value={noteInput}
                onChange={handleNotesChange}
                placeholder="Write specific milestone details, resource bookmarks, or tasks logs here..."
                className="w-full p-2.5 rounded-xl bg-white/5 border border-white/5 text-[10.5px] text-slate-200 focus:outline-none focus:border-accent-cyan/40 resize-none font-mono leading-relaxed"
              />
            </div>

          </div>
        </div>

        {/* Footer */}
        <button
          onClick={onClose}
          className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-center text-xs font-bold text-white transition-colors cursor-pointer mt-4"
        >
          Close Panel
        </button>
      </motion.div>

    </div>
  );
}
