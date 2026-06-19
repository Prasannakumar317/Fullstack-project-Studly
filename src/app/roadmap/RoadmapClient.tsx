"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Map, Calendar, List, Search, Download, 
  RefreshCw, ZoomIn, ZoomOut, Maximize2, Bell, AlertCircle, Check 
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import MissionPlanningBackground from "@/components/effects/MissionPlanningBackground";
import MissionPlannerOrb from "@/components/effects/MissionPlannerOrb";
import RoadmapCanvas, { Milestone, defaultMilestones } from "@/components/roadmap/RoadmapCanvas";
import RoadmapTimeline from "@/components/roadmap/RoadmapTimeline";
import RoadmapCalendar from "@/components/roadmap/RoadmapCalendar";
import MilestoneDrawer from "@/components/roadmap/MilestoneDrawer";
import ScenarioPredictor from "@/components/roadmap/ScenarioPredictor";
import CollaborationBoard from "@/components/roadmap/CollaborationBoard";

interface RoadmapClientProps {
  user: {
    id: string;
    email: string;
    activeRole: string;
  };
  profile: {
    name: string;
    country: string;
    city: string;
  };
  startup: {
    name: string;
    tagline: string;
    industry: string;
    stage: string;
  };
}

export default function RoadmapClient({ user, profile, startup }: RoadmapClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"map" | "timeline" | "calendar">("map");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoom, setZoom] = useState(1.0);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Roadmap & Milestones States
  const [milestonesState, setMilestonesState] = useState<Milestone[]>(defaultMilestones);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null);
  const [hoveredMilestone, setHoveredMilestone] = useState<Milestone | null>(null);
  const [savedNotes, setSavedNotes] = useState<Record<string, string>>({});

  // Dynamic T-minus Countdown State
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Notifications alerts
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Alex Chen (CTO) synchronized Sandbox API coordinates.", time: "5m ago", read: false },
    { id: 2, text: "AI Copilot suggestions updated for MVP Development phase.", time: "1h ago", read: false },
    { id: 3, text: "Jane Miller (Advisor) requested SAFE boilerplate review.", time: "4h ago", read: true },
  ]);

  // Toast message notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Keyboard listening Ctrl+K shortcut
  useEffect(() => {
    const handleGlobalK = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalK);
    return () => window.removeEventListener("keydown", handleGlobalK);
  }, []);

  // Compute countdown to the current milestone target date
  useEffect(() => {
    const currentMilestone = milestonesState.find(m => m.status === "current") || milestonesState[2];
    const targetDate = new Date(currentMilestone ? currentMilestone.deadline : "2026-06-25").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCountdown({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [milestonesState]);

  // Selected milestone computation
  const selectedMilestone = selectedMilestoneId
    ? milestonesState.find((m) => m.id === selectedMilestoneId) || null
    : null;

  // Toggle tasks in milestone
  const handleToggleTask = (milestoneId: string, taskIdx: number) => {
    setMilestonesState((prev) =>
      prev.map((ms) => {
        if (ms.id !== milestoneId) return ms;
        const newTasks = ms.tasks.map((t, idx) =>
          idx === taskIdx ? { ...t, done: !t.done } : t
        );
        
        // Dynamically shift status to completed if all tasks are checked
        const allCompleted = newTasks.every((t) => t.done);
        let newStatus = ms.status;
        if (allCompleted && ms.status !== "completed") {
          newStatus = "completed";
          triggerToast(`Milestone Completed: ${ms.title}!`);
        } else if (!allCompleted && ms.status === "completed") {
          newStatus = "current";
        }

        return { ...ms, tasks: newTasks, status: newStatus };
      })
    );
  };

  // Drag and drop reschedule date
  const handleUpdateMilestoneDate = (id: string, newDate: string) => {
    setMilestonesState((prev) =>
      prev.map((ms) => {
        if (ms.id === id) {
          triggerToast(`Rescheduled "${ms.title}" target to ${newDate}`);
          return { ...ms, deadline: newDate };
        }
        return ms;
      })
    );
  };

  // Save notes handler
  const handleSaveNotes = (milestoneId: string, notes: string) => {
    setSavedNotes((prev) => ({ ...prev, [milestoneId]: notes }));
  };

  // Trigger temporary toast feedback
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Exporters
  const handleExportGantt = () => {
    triggerToast("Compiling Vector GANTT Blueprint PDF file...");
    setTimeout(() => {
      triggerToast("Blueprint GANTT exported successfully!");
    }, 1500);
  };

  const handleSyncCalendar = () => {
    triggerToast("Injecting milestone deadlines into calendar API...");
    setTimeout(() => {
      triggerToast("Milestones successfully synced with Google Calendar!");
    }, 1800);
  };

  const handleDownloadManifesto = () => {
    triggerToast("Compiling Launch Manifesto metadata...");
    setTimeout(() => {
      const content = `================================================
STUDLYF LAUNCH MANIFESTO — ${startup.name.toUpperCase()}
================================================
Generated: ${new Date().toLocaleDateString()}
Founder: ${profile.name}
Industry: ${startup.industry} | Stage: ${startup.stage}

Milestone Phases Checklist:
------------------------------------------------
` + milestonesState.map((m) => {
  const isDone = m.status === "completed";
  const statusMarker = isDone ? "[X]" : m.status === "current" ? "[>]" : "[ ]";
  return `${statusMarker} Phase ${m.phase}: ${m.title} (Target: ${m.deadline})
    Description: ${m.desc}
    Tasks:
${m.tasks.map((t) => `      ${t.done ? "[x]" : "[ ]"} ${t.name}`).join("\n")}
  `;
}).join("\n------------------------------------------------\n");

      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${startup.name.replace(/\s+/g, "_")}_Launch_Manifesto.txt`;
      link.click();
      URL.revokeObjectURL(url);
      triggerToast("Launch Manifesto file downloaded!");
    }, 1200);
  };

  // Stats computation
  const completedMilestones = milestonesState.filter(m => m.status === "completed").length;
  const totalMilestones = milestonesState.length;
  const milestonesPercent = Math.round((completedMilestones / totalMilestones) * 100);

  const totalTasks = milestonesState.reduce((acc, m) => acc + m.tasks.length, 0);
  const completedTasks = milestonesState.reduce((acc, m) => acc + m.tasks.filter(t => t.done).length, 0);
  const tasksPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Search filtering
  const filteredTimelineMilestones = milestonesState.filter((m) => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* 3D Blueprints Blueprint Canvas Background */}
      <MissionPlanningBackground />

      {/* Cybernetic Sweep overlay */}
      <div className="scanner-overlay" />

      {/* Navigation Layer */}
      <Sidebar />
      <Topbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        startupName={startup.name}
      />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main Container */}
      <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-20 relative z-10 transition-all duration-300">
        <div className="max-w-[1550px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8 text-left">
          
          {/* Header Grid Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Header - Orb & Startup Title */}
            <div className="lg:col-span-6 flex items-center gap-4.5">
              <MissionPlannerOrb mode={activeTab === "map" ? "projecting" : "idle"} />
              <div>
                <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                  Mission Briefing Control Room
                </span>
                <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight">
                  Launch Roadmap for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                </h1>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed font-semibold">
                  Environment: <span className="text-slate-200">GANTT Coordination</span> • Stage: <span className="text-white font-bold">{startup.stage}</span> • Industry: <span className="text-slate-300">{startup.industry}</span>
                </p>
              </div>
            </div>

            {/* Right Header - Live Launcher Countdown & Progress Gauge */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row gap-4 items-center justify-end font-mono">
              
              {/* Launcher countdown clock */}
              <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col gap-1 w-full sm:w-auto min-w-[250px] border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-purple" />
                <span className="text-[8.5px] font-bold text-slate-500 uppercase tracking-widest">
                  T-Minus Next Milestone Launch Target
                </span>
                <div className="flex gap-2.5 items-baseline text-white mt-1">
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-black text-glow-blue leading-none">{countdown.days.toString().padStart(2, "0")}</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase mt-1">Days</span>
                  </div>
                  <span className="text-slate-600 text-sm font-bold">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-black text-glow-blue leading-none">{countdown.hours.toString().padStart(2, "0")}</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase mt-1">Hours</span>
                  </div>
                  <span className="text-slate-600 text-sm font-bold">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-black text-glow-blue leading-none">{countdown.minutes.toString().padStart(2, "0")}</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase mt-1">Mins</span>
                  </div>
                  <span className="text-slate-600 text-sm font-bold">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-black text-glow-blue leading-none text-accent-cyan animate-pulse">{countdown.seconds.toString().padStart(2, "0")}</span>
                    <span className="text-[6.5px] text-slate-500 font-bold uppercase mt-1">Secs</span>
                  </div>
                </div>
              </div>

              {/* Progress gauge circle */}
              <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 w-full sm:w-auto min-w-[190px] border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-emerald to-accent-cyan" />
                
                {/* SVG Progress Ring */}
                <div className="relative w-11 h-11 shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="3.5"
                      fill="transparent"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="url(#progressGradient)"
                      strokeWidth="3.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 18}
                      strokeDashoffset={(2 * Math.PI * 18) * (1 - milestonesPercent / 100)}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--accent-cyan)" />
                        <stop offset="100%" stopColor="var(--accent-emerald)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                    {milestonesPercent}%
                  </span>
                </div>

                <div>
                  <span className="text-[8.5px] font-bold text-slate-500 uppercase tracking-widest block">
                    Execution Telemetry
                  </span>
                  <span className="text-[11px] font-bold text-white block mt-0.5">
                    {completedMilestones}/{totalMilestones} Phases Completed
                  </span>
                  <span className="text-[9px] text-slate-400 block mt-0.5 font-semibold">
                    {completedTasks}/{totalTasks} Checklist Tasks Done ({tasksPercent}%)
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Controls Bar Row: Toggles, Search, Notification, CTA */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 border-b border-white/5 pb-4 mt-2">
            
            {/* View switcher capsule */}
            <div className="flex items-center gap-2">
              <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center select-none relative z-10 shrink-0">
                <button
                  onClick={() => setActiveTab("map")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "map"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <Map size={13} className={activeTab === "map" ? "text-accent-cyan" : ""} />
                  Milestone Map
                </button>
                <button
                  onClick={() => setActiveTab("timeline")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "timeline"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <List size={13} className={activeTab === "timeline" ? "text-accent-purple" : ""} />
                  Timeline Track
                </button>
                <button
                  onClick={() => setActiveTab("calendar")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === "calendar"
                      ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.06)] border border-white/10"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <Calendar size={13} className={activeTab === "calendar" ? "text-accent-emerald" : ""} />
                  Launch Calendar
                </button>
              </div>

              {/* Live Alerts Notification bell */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className={`p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer relative transition-colors ${
                    notificationsOpen ? "bg-white/10 text-white border-white/10" : ""
                  }`}
                  title="Alert Center Notifications"
                >
                  <Bell size={15} />
                  {notifications.some((n) => !n.read) && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-accent-cyan rounded-full animate-pulse" />
                  )}
                </button>

                {/* Notifications Dropdown Panel */}
                <AnimatePresence>
                  {notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute left-0 mt-2.5 w-72 bg-[#06060c]/98 border border-white/10 rounded-2xl p-4 shadow-2xl z-40 flex flex-col gap-3 font-mono text-[9px] text-left"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2 text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>Systems Notifications</span>
                        <button
                          onClick={() => {
                            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                            triggerToast("All notifications marked as read.");
                          }}
                          className="text-[8.5px] text-accent-cyan hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      </div>

                      <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-2 rounded-lg border text-left transition-colors ${
                              n.read 
                                ? "bg-white/[0.01] border-white/5 text-slate-500" 
                                : "bg-accent-cyan/[0.03] border-accent-cyan/15 text-slate-200"
                            }`}
                          >
                            <div className="flex justify-between items-start gap-1">
                              <span className="leading-relaxed font-semibold">{n.text}</span>
                              {!n.read && <span className="w-1 h-1 rounded-full bg-accent-cyan shrink-0 mt-1" />}
                            </div>
                            <span className="text-[7.5px] text-slate-500 block mt-1.5">{n.time}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Search filter bar */}
            <div className="flex flex-wrap items-center gap-3 flex-1 lg:justify-end">
              <div className="relative w-full sm:max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter milestones..."
                  className="w-full pl-9 pr-4 py-2 text-xs bg-[#05050b]/80 border border-white/5 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40"
                />
              </div>

              {/* Strategic Funding CTA */}
              <button
                onClick={() => router.push("/funding")}
                className="px-5 py-2.5 bg-gradient-to-r from-accent-cyan to-accent-blue hover:from-accent-cyan/80 hover:to-accent-blue/80 text-black text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all uppercase tracking-wider shrink-0 flex items-center gap-1.5"
              >
                Access Funding Navigator
              </button>
            </div>
          </div>

          {/* Active View Wrapper */}
          <div className="w-full relative min-h-[380px] z-10">
            {/* Custom Interactive Floating Telemetry Box for Map view (rendered at top-right of canvas when hovering milestones) */}
            <AnimatePresence>
              {activeTab === "map" && hoveredMilestone && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-8 right-4 z-30 p-4 w-72 bg-[#05050b]/95 border border-white/10 rounded-2xl font-mono text-[9px] pointer-events-none text-left"
                >
                  <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-2">
                    <span className="font-bold uppercase tracking-wider" style={{ color: hoveredMilestone.color }}>
                      Phase {hoveredMilestone.phase} Telemetry
                    </span>
                    <span className="text-white font-bold">{hoveredMilestone.deadline}</span>
                  </div>
                  <h4 className="text-white text-[10px] font-black truncate">{hoveredMilestone.title}</h4>
                  <p className="text-slate-400 mt-1 leading-normal font-semibold">{hoveredMilestone.desc}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-white/5 text-slate-500 uppercase font-bold text-[8px]">
                    <div>
                      <span>Effort Bounds</span>
                      <span className="text-slate-300 block font-semibold mt-0.5">{hoveredMilestone.effort}</span>
                    </div>
                    <div>
                      <span>Dependency</span>
                      <span className="text-slate-300 block font-semibold truncate mt-0.5">{hoveredMilestone.dependency}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* View panels toggling */}
            {activeTab === "map" && (
              <div className="relative w-full">
                {/* Floating Canvas Zoom Controls Panel (Bottom Right of RoadmapCanvas) */}
                <div className="absolute bottom-4 right-4 z-30 bg-[#05050b]/90 border border-white/10 p-1.5 rounded-xl flex gap-1.5 items-center select-none shadow-xl pointer-events-auto">
                  <button
                    onClick={() => setZoom((z) => Math.max(0.5, z - 0.15))}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut size={12} />
                  </button>
                  <span className="text-[9.5px] font-mono font-bold text-slate-400 min-w-[36px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    onClick={() => setZoom((z) => Math.min(1.5, z + 0.15))}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn size={12} />
                  </button>
                  <div className="w-[1px] h-4 bg-white/10" />
                  <button
                    onClick={() => setZoom(1.0)}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                    title="Reset Zoom"
                  >
                    <Maximize2 size={12} />
                  </button>
                </div>

                <RoadmapCanvas
                  zoom={zoom}
                  milestonesState={milestonesState}
                  onSelectMilestone={(ms) => setSelectedMilestoneId(ms.id)}
                  onHoverMilestone={setHoveredMilestone}
                />
              </div>
            )}

            {activeTab === "timeline" && (
              <RoadmapTimeline
                milestones={filteredTimelineMilestones}
                onSelectMilestone={(ms) => setSelectedMilestoneId(ms.id)}
              />
            )}

            {activeTab === "calendar" && (
              <RoadmapCalendar
                milestones={milestonesState}
                onUpdateMilestoneDate={handleUpdateMilestoneDate}
                onSelectMilestone={(ms) => setSelectedMilestoneId(ms.id)}
              />
            )}
          </div>

          {/* Blueprint Export Utilities Card Panel */}
          <div className="apple-glass p-5 bg-[#05050a]/45 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-white/5 pointer-events-auto">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Milestone Blueprint Exporter
              </h3>
              <p className="text-[10.5px] text-slate-500 mt-1 font-medium">
                Sync milestones directly to standard systems formats, calendar servers, or export Vector PDF charts for advisors and crew briefs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 self-stretch sm:self-auto justify-start">
              <button
                onClick={handleSyncCalendar}
                className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw size={12} />
                Sync Calendar
              </button>
              <button
                onClick={handleExportGantt}
                className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Download size={12} />
                Export GANTT Map
              </button>
              <button
                onClick={handleDownloadManifesto}
                className="px-3.5 py-2 bg-accent-cyan/10 hover:bg-accent-cyan/15 border border-accent-cyan/20 rounded-xl text-accent-cyan text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Download size={12} />
                Download Launch Manifesto
              </button>
            </div>
          </div>

          {/* Underlay Dashboard Grids: Strategic Future Projections (Predictor) & Multiplayer Crew cursors (CollaborationBoard) */}
          <div className="grid grid-cols-1 gap-8 mt-4">
            
            {/* Multiplayer cursors & Team Discussions */}
            <CollaborationBoard />

            {/* Monte Carlo future branches simulator */}
            <ScenarioPredictor />

          </div>

        </div>
      </main>

      {/* Floating Side Detail Milestone Drawer (Checklist items, tools, AI advice log) */}
      <AnimatePresence>
        {selectedMilestone && (
          <MilestoneDrawer
            milestone={selectedMilestone}
            onClose={() => setSelectedMilestoneId(null)}
            onToggleTask={handleToggleTask}
            onSaveNotes={handleSaveNotes}
            savedNotes={savedNotes}
          />
        )}
      </AnimatePresence>

      {/* Floating Toast Notification Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-[#0a0a15] border border-accent-cyan/25 rounded-2xl flex items-center gap-2.5 shadow-2xl font-mono text-[10px] text-white"
          >
            <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-ping" />
            <span className="font-semibold text-slate-300">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
