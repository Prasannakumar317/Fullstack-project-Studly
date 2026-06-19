"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Clock, Check, ChevronDown, ChevronUp } from "lucide-react";

interface Task {
  name: string;
  done: boolean;
}

interface Milestone {
  id: string;
  title: string;
  status: string; // "completed" | "active" | "pending"
  tasks: Task[];
}

interface RoadmapWidgetProps {
  initialMilestones?: Milestone[];
}

const defaultMilestones: Milestone[] = [
  {
    id: "m1",
    title: "Validate Viability Indexes",
    status: "completed",
    tasks: [
      { name: "Scrape search trends & patents register", done: true },
      { name: "Compile target TAM/SAM estimations", done: true },
      { name: "Generate AI validation viability audit report", done: true },
    ],
  },
  {
    id: "m2",
    title: "Build & Deploy Core API",
    status: "active",
    tasks: [
      { name: "Complete schema mapping hooks for FDIC guidelines", done: true },
      { name: "Build secure sandbox authentication module", done: false },
      { name: "Integrate dashboard metric monitoring panels", done: false },
    ],
  },
  {
    id: "m3",
    title: "Acquire Early Design Partners",
    status: "pending",
    tasks: [
      { name: "Draft SAFEs for early financial advisors", done: false },
      { name: "Establish pilot integrations with 3 fintech partners", done: false },
    ],
  },
];

export default function RoadmapWidget({ initialMilestones = defaultMilestones }: RoadmapWidgetProps) {
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>("m2"); // Default expand active milestone

  const toggleTask = (milestoneId: string, taskIndex: number) => {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== milestoneId) return m;
        const updatedTasks = m.tasks.map((t, idx) =>
          idx === taskIndex ? { ...t, done: !t.done } : t
        );
        // Automatically compute status based on tasks completed
        const total = updatedTasks.length;
        const completedCount = updatedTasks.filter((t) => t.done).length;
        let status = m.status;
        if (completedCount === total) {
          status = "completed";
        } else if (completedCount > 0 || m.id === "m2") {
          status = "active";
        } else {
          status = "pending";
        }

        return { ...m, tasks: updatedTasks, status };
      })
    );
  };

  const toggleExpand = (id: string) => {
    setExpandedMilestone((prev) => (prev === id ? null : id));
  };

  // Calculate overall task progress
  const allTasks = milestones.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.done).length;
  const progressPercent = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 }}
      className="glass-panel p-6 rounded-2xl flex flex-col h-full select-none"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">Execution Roadmap</h2>
          <p className="text-xs text-slate-400">Milestone checklists and validation stages</p>
        </div>
        <span className="text-xs font-semibold text-accent-blue bg-accent-blue/10 border border-accent-blue/20 px-2 py-0.5 rounded-full">
          Sprint 02
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 bg-white/5 border border-white/5 p-3 rounded-xl">
        <div className="flex justify-between text-xs font-semibold mb-1.5">
          <span className="text-slate-400">Overall Execution Progress</span>
          <span className="text-white">{progressPercent}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Milestones List */}
      <div className="flex-1 overflow-y-auto pr-1 gap-3 flex flex-col hide-scrollbar">
        {milestones.map((m) => {
          const isExpanded = expandedMilestone === m.id;
          const completedCount = m.tasks.filter((t) => t.done).length;
          const totalCount = m.tasks.length;

          // Status colors
          const statusConfig =
            m.status === "completed"
              ? { text: "Completed", bg: "bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20" }
              : m.status === "active"
              ? { text: "Active", bg: "bg-accent-blue/10 text-accent-blue border-accent-blue/20 animate-pulse" }
              : { text: "Pending", bg: "bg-slate-500/10 text-slate-400 border-slate-500/15" };

          return (
            <div
              key={m.id}
              className={`rounded-xl border transition-all duration-300 ${
                isExpanded
                  ? "bg-white/[0.02] border-white/10"
                  : "bg-transparent border-white/5 hover:border-white/10"
              }`}
            >
              {/* Accordion Trigger */}
              <div
                onClick={() => toggleExpand(m.id)}
                className="flex items-center justify-between p-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {m.status === "completed" ? (
                    <CheckCircle2 size={18} className="text-accent-emerald shrink-0" />
                  ) : m.status === "active" ? (
                    <div className="w-4.5 h-4.5 rounded-full border-2 border-accent-blue flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-accent-blue" />
                    </div>
                  ) : (
                    <Circle size={18} className="text-slate-600 shrink-0" />
                  )}
                  <div>
                    <h3 className="text-sm font-semibold text-white tracking-wide">{m.title}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {completedCount} of {totalCount} tasks completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${statusConfig.bg}`}>
                    {statusConfig.text}
                  </span>
                  {isExpanded ? (
                    <ChevronUp size={14} className="text-slate-500" />
                  ) : (
                    <ChevronDown size={14} className="text-slate-500" />
                  )}
                </div>
              </div>

              {/* Tasks List Accordion Panel */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
                    className="overflow-hidden border-t border-white/5"
                  >
                    <div className="p-4 pt-1 flex flex-col gap-2.5">
                      {m.tasks.map((t, idx) => (
                        <div
                          key={idx}
                          onClick={() => toggleTask(m.id, idx)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer group text-xs text-slate-300"
                        >
                          <div className="relative flex items-center justify-center">
                            <input
                              type="checkbox"
                              checked={t.done}
                              readOnly
                              className="sr-only"
                            />
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${
                                t.done
                                  ? "border-accent-blue bg-accent-blue text-black"
                                  : "border-slate-600 group-hover:border-slate-400"
                              }`}
                            >
                              {t.done && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                >
                                  <Check size={10} className="stroke-[3.5]" />
                                </motion.div>
                              )}
                            </div>
                          </div>
                          <span
                            className={`flex-1 transition-all ${
                              t.done ? "line-through text-slate-500" : "text-slate-300"
                            }`}
                          >
                            {t.name}
                          </span>
                          {!t.done && m.status === "active" && (
                            <Clock size={11} className="text-slate-500 group-hover:text-accent-blue transition-colors" />
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
