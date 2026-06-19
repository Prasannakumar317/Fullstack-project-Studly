"use client";

import React from "react";
import { Calendar, CheckCircle2, Circle, Clock, MessageSquare, AlertCircle } from "lucide-react";

interface ScheduleItem {
  id: string;
  title: string;
  provider: string;
  type: "Deadline" | "Interview" | "Document Submission" | "Review Stage";
  date: string;
  time?: string;
  status: "completed" | "active" | "pending";
  desc: string;
}

const initialSchedule: ScheduleItem[] = [
  {
    id: "sch_1",
    title: "Berlin Startup Scholarship Submission",
    provider: "Berlin Senate",
    type: "Deadline",
    date: "2026-07-15",
    status: "active",
    desc: "Submit digital product pitch files, incorporation details, and student certificates if applicable."
  },
  {
    id: "sch_2",
    title: "Vercel Ventures Q3 Applications Close",
    provider: "Vercel",
    type: "Deadline",
    date: "2026-07-28",
    status: "pending",
    desc: "Complete developer ecosystem integrations manifest and sandbox audit log attachments."
  },
  {
    id: "sch_3",
    title: "NSF SBIR Technical Review Panel",
    provider: "National Science Foundation",
    type: "Review Stage",
    date: "2026-08-12",
    status: "pending",
    desc: "AI compliance algorithm feasibility and TAM research evaluation phases."
  },
  {
    id: "sch_4",
    title: "YC W27 Video Pitch Mock Interview",
    provider: "STUDLYF AI Advisor",
    type: "Interview",
    date: "2026-08-15",
    time: "14:00 PST",
    status: "pending",
    desc: "Autonomous conversational mock interview simulation with immediate visual and verbal scoring reviews."
  },
];

export default function FundingTimeline() {
  return (
    <div className="w-full flex flex-col gap-4 select-none relative pointer-events-auto">
      
      {/* Header telemetry info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <Calendar size={13} className="text-accent-purple" />
          Funding Milestone Schedule
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          T-MINUS CALENDAR SYNCED
        </span>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl flex flex-col gap-5">
        
        {/* Timeline Items lists */}
        <div className="flex flex-col gap-4 pl-2 relative border-l border-white/5">
          {initialSchedule.map((item, idx) => {
            const isCompleted = item.status === "completed";
            const isActive = item.status === "active";

            return (
              <div key={item.id} className="relative pl-6 text-left">
                {/* Node indicator */}
                <div className="absolute left-[-5px] top-1 z-20">
                  {isCompleted ? (
                    <CheckCircle2 size={10} className="text-accent-emerald bg-[#020205] rounded-full" />
                  ) : isActive ? (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
                    </span>
                  ) : (
                    <Circle size={8} className="text-slate-600 bg-[#020205] rounded-full" />
                  )}
                </div>

                {/* Card item */}
                <div 
                  className={`p-3.5 rounded-xl border transition-all duration-300 ${
                    isActive 
                      ? "bg-accent-cyan/[0.02] border-accent-cyan/25 shadow-[0_0_12px_rgba(6,182,212,0.05)]" 
                      : "bg-white/[0.005] border-white/5 opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="flex justify-between items-start border-b border-white/5 pb-1.5 mb-1.5 text-[9px] font-mono font-bold uppercase">
                    <div>
                      <span 
                        className={`px-1.5 py-0.5 rounded text-[8px] border font-mono ${
                          item.type === "Deadline" 
                            ? "bg-red-500/10 text-red-400 border-red-500/15" 
                            : item.type === "Interview" 
                            ? "bg-accent-purple/10 text-accent-purple border-accent-purple/15" 
                            : "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/15"
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="text-slate-500 ml-2">{item.provider}</span>
                    </div>

                    <div className="flex items-center gap-1 text-slate-400">
                      <Clock size={10} />
                      <span>{item.date} {item.time ? `• ${item.time}` : ""}</span>
                    </div>
                  </div>

                  <h4 className="text-[10.5px] font-black text-white tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-[9.5px] text-slate-400 mt-1 leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
