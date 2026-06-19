"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Video, Plus, Trash2, Check, Sparkles, Globe, Download } from "lucide-react";
import { MentorNode } from "./KnowledgeConstellation";

interface SessionCenterProps {
  activeMentor: MentorNode | null;
  onSessionBooked: (sessionDetails: any) => void;
}

interface BookedSession {
  id: string;
  mentorName: string;
  date: string;
  timeSlot: string;
  timezone: string;
  agenda: string[];
  notes: string;
}

const AVAILABLE_DAYS = [
  { dateStr: "2026-06-22", label: "Mon 22" },
  { dateStr: "2026-06-23", label: "Tue 23" },
  { dateStr: "2026-06-24", label: "Wed 24" },
  { dateStr: "2026-06-25", label: "Thu 25" },
];

const TIME_SLOTS = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

export default function SessionCenter({ activeMentor, onSessionBooked }: SessionCenterProps) {
  const mentor = activeMentor || {
    id: "ment_1",
    name: "Sarah Jenkins",
    role: "Ex-Stripe Infra Lead",
    color: "#06b6d4",
    expertise: "Technology",
    location: "San Francisco, CA"
  };

  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DAYS[0].dateStr);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  
  // Agenda Builder State
  const [agendaItems, setAgendaItems] = useState<string[]>([
    "Introduce Vektor AI architecture and transaction loops.",
    "Identify latency friction points in Delaware banking sandbox."
  ]);
  const [newAgendaText, setNewAgendaText] = useState("");

  // Sessions CRM state
  const [bookedSessions, setBookedSessions] = useState<BookedSession[]>([
    {
      id: "sess_1",
      mentorName: "Dr. Aris Thorne",
      date: "2026-06-20",
      timeSlot: "02:00 PM",
      timezone: "America/Los_Angeles",
      agenda: ["Review LLM weight compiling schemas", "Integrate state retention parameters"],
      notes: "Prepared API compile maps. Dr. Thorne suggested reading their compiler paper first."
    }
  ]);

  const [sessionNotes, setSessionNotes] = useState("");

  const addAgendaItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgendaText) return;
    setAgendaItems([...agendaItems, newAgendaText]);
    setNewAgendaText("");
  };

  const removeAgendaItem = (index: number) => {
    setAgendaItems(agendaItems.filter((_, idx) => idx !== index));
  };

  const handleBookSession = () => {
    const newSession: BookedSession = {
      id: `sess_${Date.now()}`,
      mentorName: mentor.name,
      date: selectedDate,
      timeSlot: selectedTime,
      timezone: mentor.location.includes("CA") || mentor.location.includes("MA") ? "America/Los_Angeles" : "Europe/London",
      agenda: [...agendaItems],
      notes: sessionNotes || "Awaiting briefing. Pre-session preparation checklist finalized."
    };

    setBookedSessions([newSession, ...bookedSessions]);
    onSessionBooked(newSession);
    setSessionNotes("");
    
    // Reset to defaults
    setAgendaItems([
      "Introduce Vektor AI architecture and transaction loops.",
      "Review milestones timelines checklist."
    ]);
  };

  // AI Generated Suggested Topics based on mentor expertise
  const getAISuggestedTopics = () => {
    switch (mentor.expertise) {
      case "Technology":
      case "AI":
        return [
          "Optimizing multi-region ledger write latencies",
          "Automated schema verification loops against financial endpoints"
        ];
      case "Finance":
      case "Business":
        return [
          "Negotiating post-money valuation caps for SAFE rounds",
          "Allocating 18-month roadmap budget reserves"
        ];
      case "Marketing":
      case "Product":
        return [
          "Friction analysis in developer sandbox signup funnels",
          "Mapping SaaS subscription volumes against tier constraints"
        ];
      default:
        return [
          "Co-founder equity allocation agreements",
          "Formulating customer validation pilots feedback loops"
        ];
    }
  };

  const handleExportSessionPlan = (sess: BookedSession) => {
    const content = `================================================
STUDLYF ADVISORY BRIEFING PLAN
================================================
Mentor: ${sess.mentorName}
Schedule: ${sess.date} @ ${sess.timeSlot}
Timezone: ${sess.timezone}
Platform: STUDLYF Holographic Video Portal

Agenda:
${sess.agenda.map((item, i) => `${i + 1}. ${item}`).join("\n")}

Preparation Notes:
${sess.notes}
`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Advisory_Briefing_${sess.mentorName.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      
      {/* 2-Column Layout: Calendar Scheduler & Scheduled List */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left: Scheduler Widget (Column 5) */}
        <div className="xl:col-span-5 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <Calendar size={14} className="text-accent-cyan" />
                  Schedule Advisory Sync
                </h3>
                <p className="text-[9.5px] text-slate-500 font-mono mt-0.5">
                  Confirming sync with {mentor.name}
                </p>
              </div>
            </div>

            {/* Date Picker row */}
            <div className="flex flex-col gap-1 font-mono text-[9px]">
              <span className="text-slate-500 font-bold uppercase text-[7.5px]">Select Date</span>
              <div className="grid grid-cols-4 gap-1.5 mt-1">
                {AVAILABLE_DAYS.map((day) => (
                  <button
                    key={day.dateStr}
                    onClick={() => setSelectedDate(day.dateStr)}
                    className={`py-2 text-[9px] font-bold uppercase rounded-lg border transition-all ${
                      selectedDate === day.dateStr 
                        ? "bg-white/5 border-white/20 text-white shadow-md" 
                        : "bg-white/[0.01] border-white/5 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Picker row */}
            <div className="flex flex-col gap-1 font-mono text-[9px]">
              <span className="text-slate-500 font-bold uppercase text-[7.5px]">Select Time Slot</span>
              <div className="grid grid-cols-4 gap-1.5 mt-1">
                {TIME_SLOTS.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-1.5 text-[8.5px] font-bold uppercase rounded-lg border transition-all ${
                      selectedTime === time 
                        ? "bg-white/5 border-white/20 text-white shadow-md" 
                        : "bg-white/[0.01] border-white/5 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Timezone Converter Panel */}
            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between font-mono text-[8px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <Globe size={11} className="text-accent-cyan" />
                <span>IST (Your Local Time)</span>
              </div>
              <div className="h-[1px] bg-white/10 flex-1 mx-3" />
              <div>
                <span className="text-slate-300 font-bold uppercase">
                  {selectedTime} Local Time
                </span>
                <span className="block text-right text-[7.5px] text-slate-600 font-medium">
                  Matches {selectedTime === "09:00 AM" ? "08:30 PM (PST -1d)" : "01:30 AM (PST)"} for advisor
                </span>
              </div>
            </div>

            {/* Agenda Builder */}
            <div className="flex flex-col gap-2 font-mono text-[9px]">
              <span className="text-slate-500 font-bold uppercase text-[7.5px] border-b border-white/5 pb-1">Briefing Agenda Builder</span>
              
              <ul className="flex flex-col gap-1.5 mt-1 max-h-[110px] overflow-y-auto pr-1">
                {agendaItems.map((item, idx) => (
                  <li key={idx} className="p-2 rounded-lg bg-[#030308]/60 border border-white/5 text-slate-300 flex justify-between items-start gap-3">
                    <span className="leading-normal">{item}</span>
                    <button
                      onClick={() => removeAgendaItem(idx)}
                      className="text-slate-500 hover:text-red-400 transition-all shrink-0 mt-0.5"
                    >
                      <Trash2 size={10} />
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={addAgendaItem} className="flex gap-1.5 mt-1">
                <input
                  type="text"
                  placeholder="e.g. Discuss API volume pricing limits"
                  value={newAgendaText}
                  onChange={(e) => setNewAgendaText(e.target.value)}
                  className="flex-1 bg-[#030308]/80 border border-white/10 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-accent-cyan/40 placeholder-slate-700"
                />
                <button
                  type="submit"
                  className="px-3 py-1 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white font-bold"
                >
                  <Plus size={11} />
                </button>
              </form>
            </div>

            {/* AI Suggested agenda items */}
            <div className="p-3 bg-accent-cyan/[0.01] border border-accent-cyan/10 rounded-xl flex flex-col gap-1.5 font-mono text-[8.5px]">
              <span className="text-accent-cyan font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={10} className="animate-pulse" /> AI Agenda Recommendations
              </span>
              <div className="flex flex-col gap-1.5 text-slate-400">
                {getAISuggestedTopics().map((topic, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      if (!agendaItems.includes(topic)) setAgendaItems([...agendaItems, topic]);
                    }}
                    className="text-left hover:text-accent-cyan transition-all flex items-start gap-1.5"
                  >
                    <Plus size={9} className="shrink-0 mt-0.5 text-accent-cyan" />
                    <span>{topic}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Book trigger */}
            <button
              onClick={handleBookSession}
              className="w-full bg-gradient-to-tr from-accent-purple to-accent-cyan hover:brightness-110 text-white font-mono text-[10px] font-black uppercase py-2.5 rounded-xl transition-all tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-accent-purple/10"
            >
              Confirm Advisory Booking
              <Check size={12} />
            </button>

          </div>
        </div>

        {/* Right: Booked Briefings List (Column 7) */}
        <div className="xl:col-span-7 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <Video size={14} className="text-accent-purple" />
                  Scheduled Advisory Briefings
                </h3>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Your upcoming neural feedback slots
                </p>
              </div>
            </div>

            {/* Booked Sessions Grid */}
            <div className="flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
              <AnimatePresence>
                {bookedSessions.map((sess) => (
                  <motion.div
                    key={sess.id}
                    layoutId={sess.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl transition-all flex flex-col gap-3 font-mono"
                  >
                    
                    {/* Header info */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="text-[10.5px] text-white font-black">
                          Advisory sync with {sess.mentorName}
                        </div>
                        <div className="text-[7.5px] text-slate-500 font-bold uppercase tracking-wider mt-0.5 flex items-center gap-2">
                          <span className="flex items-center gap-0.5"><Clock size={9} /> {sess.timeSlot}</span>
                          <span>•</span>
                          <span>{sess.date}</span>
                          <span>•</span>
                          <span className="text-accent-cyan font-bold">{sess.timezone}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleExportSessionPlan(sess)}
                          className="px-2 py-1 text-[8.5px] font-black uppercase text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-md hover:bg-accent-cyan/25 transition-all flex items-center gap-1"
                        >
                          <Download size={10} /> Export Plan
                        </button>
                      </div>
                    </div>

                    {/* Agenda Bullet Items */}
                    <div>
                      <span className="text-slate-500 text-[6.5px] uppercase font-bold tracking-wider">Briefing agenda</span>
                      <ul className="list-disc pl-4.5 mt-1.5 text-[8.5px] text-slate-400 flex flex-col gap-1">
                        {sess.agenda.map((item, idx) => (
                          <li key={idx} className="leading-relaxed font-semibold">{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Pre-session Notes */}
                    <div className="border-t border-white/5 pt-2.5 mt-1 flex gap-2 items-start">
                      <div className="w-1 h-1 rounded-full bg-accent-purple mt-1 shrink-0" />
                      <div className="text-[8.5px] text-slate-500">
                        <span className="text-slate-300 font-bold uppercase">Pre-Session Notepad:</span> {sess.notes}
                      </div>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>

              {bookedSessions.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-2xl py-16 text-center gap-2">
                  <Clock size={20} className="text-slate-600 animate-pulse" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase font-black">
                    No scheduled briefings
                  </span>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
