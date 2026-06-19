"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Milestone } from "./RoadmapCanvas";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

interface RoadmapCalendarProps {
  milestones: Milestone[];
  onUpdateMilestoneDate: (id: string, newDate: string) => void;
  onSelectMilestone: (ms: Milestone) => void;
}

export default function RoadmapCalendar({ 
  milestones, 
  onUpdateMilestoneDate, 
  onSelectMilestone 
}: RoadmapCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState("June 2026");

  // Generate June 2026 grid (June starts on Monday 1st, ends on Tuesday 30th)
  // Grid has 35 cells (June 1st to June 30th + some empty/filler slots)
  const daysInJune = 30;
  const gridCells = Array.from({ length: 35 }, (_, i) => {
    const dayNumber = i + 1;
    if (dayNumber > daysInJune) return null;
    return dayNumber;
  });

  const getMilestonesForDay = (day: number) => {
    const dateStr = `2026-06-${day.toString().padStart(2, "0")}`;
    return milestones.filter((m) => m.deadline === dateStr);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e: React.DragEvent, day: number) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const newDate = `2026-06-${day.toString().padStart(2, "0")}`;
    onUpdateMilestoneDate(id, newDate);
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header Info */}
      <div className="flex justify-between items-center px-1 border-b border-white/5 pb-2.5">
        <div className="flex items-center gap-2">
          <CalendarIcon size={14} className="text-accent-cyan animate-pulse" />
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Mission Launch Calendar
          </h3>
        </div>
        
        {/* Month Toggle mockup */}
        <div className="flex items-center gap-3 text-xs font-bold font-mono">
          <button className="p-1 rounded text-slate-500 hover:text-white transition-colors cursor-pointer">
            <ChevronLeft size={14} />
          </button>
          <span className="text-white uppercase tracking-wider">{currentMonth}</span>
          <button className="p-1 rounded text-slate-500 hover:text-white transition-colors cursor-pointer">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="w-full bg-[#05050b]/85 border border-white/5 rounded-3xl p-5 flex flex-col gap-4 pointer-events-auto">
        {/* Week headers */}
        <div className="grid grid-cols-7 gap-2 text-center text-[8.5px] font-mono font-bold text-slate-500 uppercase tracking-wider">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>

        {/* Calendar Grid cells */}
        <div className="grid grid-cols-7 gap-2">
          {gridCells.map((day, cellIdx) => {
            if (day === null) {
              return (
                <div 
                  key={`empty-${cellIdx}`} 
                  className="min-h-[82px] bg-white/[0.005] rounded-xl border border-dashed border-white/[0.02] opacity-35" 
                />
              );
            }

            const dayMilestones = getMilestonesForDay(day);

            return (
              <div
                key={`day-${day}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, day)}
                className="min-h-[82px] p-2 bg-[#090910]/40 border border-white/5 rounded-xl flex flex-col gap-1.5 justify-between transition-colors hover:border-white/10"
              >
                {/* Day indicator */}
                <span className="text-[9px] font-mono font-bold text-slate-500 self-start">
                  {day.toString().padStart(2, "0")}
                </span>

                {/* Milestone pills */}
                <div className="flex flex-col gap-1 w-full justify-start overflow-y-auto">
                  {dayMilestones.map((ms) => (
                    <div
                      key={ms.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ms.id)}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectMilestone(ms);
                      }}
                      style={{
                        borderColor: ms.color,
                        boxShadow: `0 0 8px ${ms.glow}`,
                      }}
                      className="px-1.5 py-0.5 rounded-md text-[7.5px] font-bold text-white truncate cursor-grab active:cursor-grabbing border bg-[#05050c]/90 text-left hover:scale-[1.03] transition-transform"
                    >
                      {ms.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
