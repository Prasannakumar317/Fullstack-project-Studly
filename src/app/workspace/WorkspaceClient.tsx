"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Clock, Activity, Users, X, Info, Send, 
  MessageSquare, BarChart3, MousePointer, Network, Mic, ArrowRight,
  Clipboard, Download
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import WorkspaceBackground from "@/components/effects/WorkspaceBackground";
import CooOrb, { CooOrbState } from "@/components/effects/CooOrb";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: "Online" | "Offline" | "In Meeting";
  avatarColor: string;
}

interface WorkspaceTask {
  id: string;
  title: string;
  column: "todo" | "progress" | "review" | "done";
  assignee: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
}

interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  time: string;
}

interface WhiteboardNode {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
}

interface WorkspaceClientProps {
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
    countryOfOperation: string;
    teamSize: string;
  };
}

export default function WorkspaceClient({ user, profile, startup }: WorkspaceClientProps) {
  const router = useRouter();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Onboarding entry door animation states: "briefing" | "doors_opening" | "workstations_active" | "workspace"
  const [entryStage, setEntryStage] = useState<"briefing" | "doors_opening" | "workstations_active" | "workspace">("briefing");

  // Center navigation tabs: "kanban" | "chat" | "meeting" | "whiteboard" | "analytics"
  const [activeTab, setActiveTab] = useState<"kanban" | "chat" | "meeting" | "whiteboard" | "analytics">("kanban");

  // World clocks states
  const [clocks, setClocks] = useState({ sf: "", ldn: "", sgp: "" });

  // Kanban Tasks database state
  const [tasks, setTasks] = useState<WorkspaceTask[]>([
    { id: "tsk_1", title: "Deploy Sandbox monitoring wrapper", column: "progress", assignee: "Sarah Jenkins", priority: "High", dueDate: "Q2 End" },
    { id: "tsk_2", title: "Draft 10-slide Pitch Deck copy", column: "done", assignee: "Sarah Jenkins", priority: "High", dueDate: "Completed" },
    { id: "tsk_3", title: "Calculate post-money SAFE dilution cap sheet", column: "todo", assignee: "Sarah Jenkins", priority: "Medium", dueDate: "In 3 days" },
    { id: "tsk_4", title: "Audit Delaware incorporation certificate", column: "review", assignee: "Dr. Aris Thorne", priority: "High", dueDate: "In 2 days" }
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("Sarah Jenkins");

  // Chat message simulator state
  const [activeChannel, setActiveChannel] = useState<"#general" | "#sprint-planning">("#general");
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({
    "#general": [
      { id: "m1", sender: "Sarah Jenkins", content: "Hey team, the AI Pitch Deck is fully generated. Visual grids look solid.", time: "09:12 AM" },
      { id: "m2", sender: "Dr. Aris Thorne", content: "Great! Working on incorporating database read replicas for the Delaware check wrapper.", time: "09:14 AM" }
    ],
    "#sprint-planning": [
      { id: "m3", sender: "Sarah Jenkins", content: "Let's align tasks for the Q2 GTM launch sequence.", time: "08:30 AM" }
    ]
  });
  const [newMsgText, setNewMsgText] = useState("");

  // Live meeting recording simulation state
  const [isRecording, setIsRecording] = useState(false);
  const [transcriptLines, setTranscriptLines] = useState<string[]>([]);
  const [meetingSummary, setMeetingSummary] = useState<string>("");
  const [meetingTasks, setMeetingTasks] = useState<{ id: string; text: string; added: boolean }[]>([]);

  // Whiteboard sticky nodes state
  const [whiteboardNodes, setWhiteboardNodes] = useState<WhiteboardNode[]>([
    { id: "node_1", text: "Delaware Sandbox compliance audits", x: 60, y: 50, color: "bg-accent-cyan/15 border-accent-cyan" },
    { id: "node_2", text: "Target Singapore MAS Fintech grant", x: 260, y: 120, color: "bg-accent-purple/15 border-accent-purple" }
  ]);
  const [newStickyText, setNewStickyText] = useState("");

  // Team directory list
  const [teamMembers] = useState<TeamMember[]>(
    [
      { id: "tm_sarah", name: "Sarah Jenkins", role: "CEO & Founder", status: "Online", avatarColor: "bg-accent-cyan" },
      { id: "tm_aris", name: "Dr. Aris Thorne", role: "CTO & Co-Founder", status: "Online", avatarColor: "bg-accent-purple" },
      { id: "tm_john", name: "John Doe", role: "Advisory Consultant", status: "In Meeting", avatarColor: "bg-accent-emerald" }
    ]
  );

  // AI COO dialogue states
  const [advisorText, setAdvisorText] = useState("Standing by to synchronize collaborative startup workstation nodes...");
  const [orbState, setOrbState] = useState<CooOrbState>("idle");
  const [productivityScore, setProductivityScore] = useState(92);

  // World Clocks Tick Effect
  useEffect(() => {
    const updateTime = () => {
      const options = { hour: "2-digit" as const, minute: "2-digit" as const, second: "2-digit" as const, hour12: false };
      const sfTime = new Intl.DateTimeFormat("en-US", { ...options, timeZone: "America/Los_Angeles" }).format(new Date());
      const ldnTime = new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Europe/London" }).format(new Date());
      const sgpTime = new Intl.DateTimeFormat("en-SG", { ...options, timeZone: "Asia/Singapore" }).format(new Date());
      setClocks({ sf: sfTime, ldn: ldnTime, sgp: sgpTime });
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update advisor dialogue and orb modes based on tab focus
  useEffect(() => {
    if (entryStage !== "workspace") return;

    if (activeTab === "kanban") {
      setOrbState("tracking");
      setAdvisorText("Sprint Kanban active. Sarah Jenkins has 3 tasks in progress. Suggest delegating Delaware compliance audit.");
    } else if (activeTab === "chat") {
      setOrbState("assigning");
      setAdvisorText("Workspace chat room live. Voice waves show real-time meeting rooms. You can type and coordinate direct messages.");
    } else if (activeTab === "meeting") {
      setOrbState("summarizing");
      setAdvisorText("Meeting assistant stand-by. Click Record to simulate speech transcription timelines and export tasks.");
    } else if (activeTab === "whiteboard") {
      setOrbState("monitoring");
      setAdvisorText("Infinite whiteboard mind maps. You can write concepts on sticky notes and drag them across the grids.");
    } else if (activeTab === "analytics") {
      setOrbState("prioritizing");
      setAdvisorText("Productivity velocity graphs. Sprint health index: 94%. Meeting efficiency limits reached successfully.");
    }
  }, [activeTab, entryStage]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Entry Doors animation trigger
  const handleOpenWorkspace = () => {
    setEntryStage("doors_opening");
    setOrbState("monitoring");
    setAdvisorText("Opening Mission Control doors. Powering up digital workstations...");

    setTimeout(() => {
      setEntryStage("workstations_active");
      triggerToast("Connecting live team member avatars...");

      setTimeout(() => {
        setEntryStage("workspace");
        setOrbState("idle");
        setAdvisorText("Founder Workspace fully powered on. AI COO monitoring active project metrics.");
        triggerToast("Welcome to Mission Control!");
      }, 1000);
    }, 800);
  };

  // Move Kanban task
  const handleMoveTask = (id: string, nextCol: WorkspaceTask["column"]) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, column: nextCol };
      }
      return t;
    }));
    
    setOrbState("monitoring");
    setAdvisorText("Updating task status in central dashboard index. Sprint analytics adjusted.");
    triggerToast("Task column updated.");
    
    // Tweak productivity score slightly
    setProductivityScore(prev => Math.min(prev + 1, 99));
  };

  // Add Kanban task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: WorkspaceTask = {
      id: `tsk_${Date.now()}`,
      title: newTaskTitle,
      column: "todo",
      assignee: newTaskAssignee,
      priority: "Medium",
      dueDate: "In 5 days"
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle("");
    setOrbState("assigning");
    setAdvisorText(`Assigned task "${newTask.title}" to ${newTask.assignee}. Updating project ledger.`);
    triggerToast("New task assigned!");
  };

  // Post chat message
  const handlePostMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: "Sarah Jenkins",
      content: newMsgText,
      time: "09:33 AM"
    };

    setChatMessages({
      ...chatMessages,
      [activeChannel]: [...(chatMessages[activeChannel] || []), newMsg]
    });
    setNewMsgText("");
    triggerToast("Message sent.");
  };

  // Start simulated meeting recording
  const handleRecordMeeting = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      setOrbState("summarizing");
      setMeetingSummary("Decided to deploy Vektor API V1 read replicas to Delaware sandbox gateway. Standardized escrow ringfencing limits to cap potential parent liability ratios.");
      setMeetingTasks([
        { id: "mt_1", text: "Setup escrow ringfencing nodes", added: false },
        { id: "mt_2", text: "Audit sandbox database replicas lag", added: false }
      ]);
      setAdvisorText("Meeting summary compiled. Auto-extracted action items. Check items to sync to Kanban board.");
      triggerToast("Meeting record completed.");
    } else {
      // Start recording
      setIsRecording(true);
      setTranscriptLines([]);
      setMeetingSummary("");
      setMeetingTasks([]);
      setOrbState("monitoring");
      setAdvisorText("Recording live. Transcribing speech timeline logs...");

      const timeline = [
        "Sarah Jenkins: Let's address the API replication lag rules.",
        "Dr. Aris Thorne: Right, we can use ringfenced escrow accounts to isolate master writes.",
        "Sarah Jenkins: Agreed. Let's make sure we document these limits for Delaware bank auditors."
      ];

      timeline.forEach((line, idx) => {
        setTimeout(() => {
          setTranscriptLines(prev => [...prev, line]);
        }, (idx + 1) * 800);
      });
    }
  };

  // Sync meeting action item to Kanban
  const handleSyncMeetingTask = (id: string, text: string) => {
    const newTask: WorkspaceTask = {
      id: `tsk_${Date.now()}`,
      title: text,
      column: "todo",
      assignee: "Sarah Jenkins",
      priority: "High",
      dueDate: "In 1 day"
    };
    setTasks(prev => [...prev, newTask]);
    setMeetingTasks(prev => prev.map(mt => mt.id === id ? { ...mt, added: true } : mt));
    setOrbState("assigning");
    setAdvisorText(`Synchronized action item "${text}" into the Kanban todo board successfully.`);
    triggerToast("Action item synced to Sprint board!");
  };

  // Add Sticky note to whiteboard
  const handleAddSticky = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStickyText.trim()) return;

    const newNode: WhiteboardNode = {
      id: `node_${Date.now()}`,
      text: newStickyText,
      x: 100 + Math.random() * 80,
      y: 100 + Math.random() * 80,
      color: "bg-accent-emerald/15 border-accent-emerald"
    };

    setWhiteboardNodes(prev => [...prev, newNode]);
    setNewStickyText("");
    setOrbState("monitoring");
    setAdvisorText("Holographic sticky note pinned. PESTLE canvas node adjusted.");
    triggerToast("Sticky note pinned!");
  };

  // Drag Sticky note (Simulate position update on double click or manual click offset)
  const handleDragSticky = (id: string) => {
    setWhiteboardNodes(prev => prev.map(n => {
      if (n.id === id) {
        return {
          ...n,
          x: n.x + 30 > 300 ? 50 : n.x + 30,
          y: n.y + 30 > 200 ? 50 : n.y + 30
        };
      }
      return n;
    }));
    triggerToast("Note shifted.");
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Visual Canvas background */}
      <WorkspaceBackground />

      {/* Spotlights scanner sweep line */}
      <div className="scanner-overlay pointer-events-none" />

      {/* Full-screen absolute locked door briefing panel */}
      <AnimatePresence>
        {entryStage !== "workspace" && (
          <motion.div
            key="doors-overlay"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm overflow-hidden"
          >
            {/* Sliding Doors components */}
            <motion.div 
              className="absolute left-0 top-0 bottom-0 w-1/2 bg-[#05050f]/95 border-r border-white/5 flex flex-col justify-center items-end pr-8"
              animate={entryStage === "doors_opening" || entryStage === "workstations_active" ? { x: "-100%" } : { x: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="max-w-xs text-right pr-6 select-none border-r-2 border-accent-cyan/30 py-4">
                <span className="text-[9px] font-bold text-accent-cyan font-mono uppercase tracking-widest block">
                  Workspace Lock
                </span>
                <h2 className="text-xl font-black text-white mt-1 tracking-wider uppercase font-mono">
                  Mission Control
                </h2>
              </div>
            </motion.div>

            <motion.div 
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-[#05050f]/95 border-l border-white/5 flex flex-col justify-center items-start pl-8"
              animate={entryStage === "doors_opening" || entryStage === "workstations_active" ? { x: "100%" } : { x: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="max-w-xs text-left pl-6 select-none py-4">
                <button
                  onClick={handleOpenWorkspace}
                  className="px-6 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-white text-[10px] font-mono font-black uppercase rounded-xl cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all flex items-center gap-2"
                >
                  Open Founder Workspace
                  <ArrowRight size={12} className="animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Pulse workstations indicators (during transition) */}
            {entryStage === "workstations_active" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute text-center z-50 flex flex-col gap-4 font-mono select-none"
              >
                <div className="flex gap-4 items-center justify-center">
                  {teamMembers.map(tm => (
                    <div key={tm.id} className="apple-glass p-3 bg-white/[0.01] border-white/5 rounded-2xl flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${tm.status === "Online" ? "bg-accent-emerald animate-pulse" : "bg-accent-purple"} shrink-0`} />
                      <div className="text-left text-[8.5px]">
                        <span className="text-white font-bold block">{tm.name}</span>
                        <span className="text-slate-500 block uppercase text-[6.5px]">{tm.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] text-white font-black uppercase tracking-widest animate-pulse">
                  Powering up collaborative workstations...
                </span>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* Main workspace UI dashboard container */}
      {entryStage === "workspace" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full relative"
        >
          <Sidebar />
          <Topbar
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            startupName={startup.name}
          />
          <CommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
          />

          {/* Main scroll workspace */}
          <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
            <div className="max-w-[1550px] mx-auto p-4 md:p-6 flex flex-col gap-6 select-none">
              
              {/* Header block with CooOrb */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Left: AI COO Orb */}
                <div className="lg:col-span-5 flex items-center gap-4">
                  <CooOrb 
                    mode={orbState} 
                    explanationText={advisorText}
                  />
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-mono">
                      Mission Control Hub
                    </span>
                    <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight uppercase">
                      Workspace for <span className="text-gradient-cyan-emerald font-black">{startup.name}</span>
                    </h1>
                    <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                      Live Clocks: <span className="text-white font-mono">SF {clocks.sf}</span> • <span className="text-white font-mono">LDN {clocks.ldn}</span> • <span className="text-white font-mono">SGP {clocks.sgp}</span>
                    </p>
                  </div>
                </div>

                {/* Right: Team Productivity scores */}
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-left">
                  
                  {/* Dial 1: Productivity Index */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                    <div className="relative w-10 h-10 shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                        <circle 
                          cx="20" cy="20" r="16" 
                          stroke="var(--accent-cyan)" strokeWidth="2.5" fill="transparent"
                          strokeDasharray={2 * Math.PI * 16}
                          strokeDashoffset={(2 * Math.PI * 16) * (1 - productivityScore / 100)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                        {productivityScore}%
                      </span>
                    </div>
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Team Velocity</span>
                      <span className="text-[9px] font-bold text-white block mt-0.5">Sprints Optimal</span>
                    </div>
                  </div>

                  {/* Dial 2: Collaboration rate */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Meeting Efficiency</span>
                      <span className="text-[12px] font-extrabold text-white mt-1 block">96% Rate</span>
                    </div>
                    <span className="text-[7.5px] text-slate-400 block mt-0.5">Automations active</span>
                  </div>

                  {/* Dial 3: Team health */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Workload Balance</span>
                      <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block">Balanced</span>
                    </div>
                    <span className="text-[7.5px] text-slate-400 block mt-0.5">No overload risks</span>
                  </div>

                </div>

              </div>

              {/* Workspace Navigation tab coordinated headers */}
              <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 border-b border-white/5 pb-4 mt-2">
                
                {/* Center selector tabs */}
                <div className="flex items-center gap-2">
                  <div className="bg-[#05050b]/80 p-1.5 rounded-2xl border border-white/5 flex gap-1 items-center relative z-10 shrink-0 select-none">
                    {[
                      { id: "kanban", label: "Sprint Board", icon: Clipboard },
                      { id: "chat", label: "Team Chat", icon: MessageSquare },
                      { id: "meeting", label: "Meeting Assistant", icon: Mic },
                      { id: "whiteboard", label: "Interactive Board", icon: Network },
                      { id: "analytics", label: "Team Analytics", icon: BarChart3 }
                    ].map((tab) => {
                      const isActive = activeTab === tab.id;
                      const IconComp = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                            isActive
                              ? "bg-white/10 text-white shadow-md border border-white/10"
                              : "text-slate-500 hover:text-slate-300 border border-transparent"
                          }`}
                        >
                          <IconComp size={13} className={isActive ? "text-accent-cyan animate-pulse" : ""} />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 font-bold justify-end flex-1">
                  <Activity size={11} className="text-accent-cyan animate-pulse" />
                  <span>SYNCHRONIZED MEMORY ACTIVE • 3 DIRECT CONNECTIONS ONLINE</span>
                </div>
              </div>

              {/* Three Panel core layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* PANEL 1: Left navigation (col-span-3) */}
                <div className="lg:col-span-3 flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 bg-[#030308]/40 border border-white/5 p-4 rounded-3xl hide-scrollbar pointer-events-auto text-left">
                  <div className="border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                      Active Projects
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 font-mono text-[9px] text-slate-300">
                    <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-xl border border-white/5 hover:border-white/10 cursor-pointer">
                      <span>Vektor API V1</span>
                      <span className="text-[8px] text-accent-cyan font-bold">ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 rounded-xl hover:bg-white/5 cursor-pointer">
                      <span>SAFE Dilution Caps</span>
                      <span className="text-[8px] text-slate-600">STABLE</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 rounded-xl hover:bg-white/5 cursor-pointer">
                      <span>Delaware Sandbox Compliance</span>
                      <span className="text-[8px] text-slate-600">STABLE</span>
                    </div>
                  </div>

                  {/* Team directory */}
                  <div className="border-t border-white/5 pt-4">
                    <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest block mb-2">
                      Team Directory
                    </span>
                    <div className="flex flex-col gap-2.5">
                      {teamMembers.map(tm => (
                        <div key={tm.id} className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${tm.status === "Online" ? "bg-accent-emerald animate-pulse" : tm.status === "In Meeting" ? "bg-accent-purple" : "bg-slate-600"} shrink-0`} />
                          <div className="text-left font-mono text-[8.5px]">
                            <span className="text-white font-bold block">{tm.name}</span>
                            <span className="text-slate-500 block uppercase text-[6.5px]">{tm.role}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PANEL 2: Center Interactive canvas (col-span-6) */}
                <div className="lg:col-span-6 flex flex-col gap-4 pointer-events-auto text-left">
                  
                  {/* TAB 1: Sprint Kanban Board */}
                  {activeTab === "kanban" && (
                    <motion.div
                      key="kanban-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      {/* Add task header input */}
                      <form onSubmit={handleAddTask} className="flex gap-2 bg-[#04040a]/60 border border-white/5 p-3 rounded-2xl">
                        <input
                          type="text"
                          placeholder="Quick assign task: E.g., Verify state sandbox compliance..."
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          className="flex-1 px-3 py-2 text-[10px] bg-[#030308]/80 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40 font-mono"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer shrink-0"
                        >
                          Assign Task
                        </button>
                      </form>

                      {/* Kanban Grid Columns */}
                      <div className="grid grid-cols-4 gap-3 font-mono text-[8px]">
                        
                        {/* Column todo */}
                        <div className="flex flex-col gap-2">
                          <span className="text-slate-500 block uppercase border-b border-white/5 pb-1 font-bold">To Do</span>
                          {tasks.filter(t => t.column === "todo").map(t => (
                            <div key={t.id} className="apple-glass bg-white/[0.01] border-white/5 p-3 rounded-2xl hover:border-white/10 transition-all flex flex-col justify-between min-h-[90px]">
                              <div>
                                <span className="text-accent-purple font-bold block mb-1">PRIORITY: {t.priority}</span>
                                <h4 className="text-white text-[9.5px] leading-normal font-bold uppercase">{t.title}</h4>
                              </div>
                              <div className="flex justify-between items-center mt-3 border-t border-white/5 pt-2">
                                <span className="text-slate-500 truncate max-w-[40px]">{t.assignee.split(" ")[0]}</span>
                                <button
                                  onClick={() => handleMoveTask(t.id, "progress")}
                                  className="text-accent-cyan hover:underline cursor-pointer"
                                >
                                  Start
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Column progress */}
                        <div className="flex flex-col gap-2">
                          <span className="text-accent-cyan block uppercase border-b border-white/5 pb-1 font-bold">In Progress</span>
                          {tasks.filter(t => t.column === "progress").map(t => (
                            <div key={t.id} className="apple-glass bg-white/[0.01] border-white/5 p-3 rounded-2xl hover:border-white/10 transition-all flex flex-col justify-between min-h-[90px]">
                              <div>
                                <span className="text-accent-cyan font-bold block mb-1">PRIORITY: {t.priority}</span>
                                <h4 className="text-white text-[9.5px] leading-normal font-bold uppercase">{t.title}</h4>
                              </div>
                              <div className="flex justify-between items-center mt-3 border-t border-white/5 pt-2">
                                <span className="text-slate-500 truncate max-w-[40px]">{t.assignee.split(" ")[0]}</span>
                                <button
                                  onClick={() => handleMoveTask(t.id, "review")}
                                  className="text-accent-purple hover:underline cursor-pointer"
                                >
                                  Submit
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Column review */}
                        <div className="flex flex-col gap-2">
                          <span className="text-accent-purple block uppercase border-b border-white/5 pb-1 font-bold">In Review</span>
                          {tasks.filter(t => t.column === "review").map(t => (
                            <div key={t.id} className="apple-glass bg-white/[0.01] border-white/5 p-3 rounded-2xl hover:border-white/10 transition-all flex flex-col justify-between min-h-[90px]">
                              <div>
                                <span className="text-accent-purple font-bold block mb-1">PRIORITY: {t.priority}</span>
                                <h4 className="text-white text-[9.5px] leading-normal font-bold uppercase">{t.title}</h4>
                              </div>
                              <div className="flex justify-between items-center mt-3 border-t border-white/5 pt-2">
                                <span className="text-slate-500 truncate max-w-[40px]">{t.assignee.split(" ")[0]}</span>
                                <button
                                  onClick={() => handleMoveTask(t.id, "done")}
                                  className="text-accent-emerald hover:underline cursor-pointer"
                                >
                                  Approve
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Column done */}
                        <div className="flex flex-col gap-2">
                          <span className="text-accent-emerald block uppercase border-b border-white/5 pb-1 font-bold">Completed</span>
                          {tasks.filter(t => t.column === "done").map(t => (
                            <div key={t.id} className="apple-glass bg-white/[0.01] border-white/5 p-3 rounded-2xl opacity-60 flex flex-col justify-between min-h-[90px]">
                              <div>
                                <span className="text-accent-emerald font-bold block mb-1">COMPLETED</span>
                                <h4 className="text-slate-400 text-[9.5px] leading-normal line-through uppercase">{t.title}</h4>
                              </div>
                              <div className="flex justify-between items-center mt-3 border-t border-white/5 pt-2 text-[7.5px] text-slate-600">
                                <span>{t.assignee.split(" ")[0]}</span>
                                <span>Verified</span>
                              </div>
                            </div>
                          ))}
                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: Team Chat Messenger */}
                  {activeTab === "chat" && (
                    <motion.div
                      key="chat-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl min-h-[380px] flex flex-col justify-between relative overflow-hidden"
                    >
                      {/* Messaging history header */}
                      <div className="flex justify-between items-center border-b border-white/5 pb-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setActiveChannel("#general")}
                            className={`px-3 py-1 font-mono text-[9px] font-black rounded-lg transition-all border cursor-pointer ${
                              activeChannel === "#general"
                                ? "bg-white/10 border-white/20 text-white"
                                : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            #general
                          </button>
                          <button
                            onClick={() => setActiveChannel("#sprint-planning")}
                            className={`px-3 py-1 font-mono text-[9px] font-black rounded-lg transition-all border cursor-pointer ${
                              activeChannel === "#sprint-planning"
                                ? "bg-white/10 border-white/20 text-white"
                                : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            #sprint-planning
                          </button>
                        </div>

                        {/* voice waves overlay */}
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl">
                          <Mic size={11} className="text-accent-purple animate-pulse" />
                          <span className="text-[7.5px] font-mono text-slate-400 font-bold uppercase">Voice active</span>
                        </div>
                      </div>

                      {/* Msg stream */}
                      <div className="flex-1 flex flex-col gap-3 my-4 overflow-y-auto max-h-[220px] scrollbar-none pr-1">
                        {chatMessages[activeChannel].map((msg) => (
                          <div key={msg.id} className="bg-white/[0.01] border border-white/5 p-3 rounded-2xl font-mono text-[9px]">
                            <div className="flex justify-between items-center text-[7.5px] text-slate-500 mb-1.5">
                              <span className="text-white font-extrabold">{msg.sender}</span>
                              <span>{msg.time}</span>
                            </div>
                            <p className="text-slate-300 leading-normal">{msg.content}</p>
                          </div>
                        ))}
                      </div>

                      {/* Chat text input */}
                      <form onSubmit={handlePostMessage} className="flex gap-2 border-t border-white/5 pt-3">
                        <input
                          type="text"
                          placeholder={`Message ${activeChannel}...`}
                          value={newMsgText}
                          onChange={(e) => setNewMsgText(e.target.value)}
                          className="flex-1 px-3 py-2 text-[10px] bg-[#020205] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40 font-mono"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                        >
                          <Send size={11} /> Send
                        </button>
                      </form>

                    </motion.div>
                  )}

                  {/* TAB 3: AI Meeting Assistant */}
                  {activeTab === "meeting" && (
                    <motion.div
                      key="meeting-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl min-h-[380px] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-4">
                          <span className="text-[9px] font-mono text-slate-400 font-black uppercase tracking-widest">
                            Live Recording Console
                          </span>
                          <button
                            onClick={handleRecordMeeting}
                            className={`px-3 py-1 font-mono text-[8.5px] font-black uppercase rounded-lg border transition-all cursor-pointer ${
                              isRecording 
                                ? "bg-red-500/20 text-red-400 border-red-500/30 animate-pulse" 
                                : "bg-white/5 text-white border-white/10 hover:bg-white/10"
                            }`}
                          >
                            {isRecording ? "Stop Recording" : "Record Live Meeting"}
                          </button>
                        </div>

                        {/* transcript timeline */}
                        <div className="flex flex-col gap-2.5 max-h-[160px] overflow-y-auto scrollbar-none mb-4 pr-1">
                          {transcriptLines.map((line, idx) => (
                            <div key={idx} className="bg-white/[0.01] border border-white/5 p-2 rounded-xl font-mono text-[8.5px] text-slate-400">
                              {line}
                            </div>
                          ))}
                          {isRecording && transcriptLines.length === 0 && (
                            <div className="text-[8px] font-mono text-slate-500 text-center animate-pulse py-4">
                              Transcribing incoming audio waves...
                            </div>
                          )}
                          {!isRecording && transcriptLines.length === 0 && !meetingSummary && (
                            <div className="text-[8px] font-mono text-slate-500 text-center py-6">
                              No active meeting recording logs. Click Record to simulate.
                            </div>
                          )}
                        </div>

                        {/* Meeting Summary output */}
                        {meetingSummary && (
                          <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl font-mono text-[9px] text-slate-300">
                            <span className="text-accent-cyan font-bold block mb-1">AI MEETING SUMMARY</span>
                            <p className="leading-relaxed">{meetingSummary}</p>
                          </div>
                        )}
                      </div>

                      {/* Action items checklist */}
                      {meetingTasks.length > 0 && (
                        <div className="border-t border-white/5 pt-3 mt-3 flex flex-col gap-2 font-mono text-[8.5px]">
                          <span className="text-slate-500 uppercase font-black">
                            Action Items extracted (Click to sync Kanban)
                          </span>
                          <div className="flex flex-col gap-2">
                            {meetingTasks.map(mt => (
                              <div 
                                key={mt.id} 
                                onClick={() => !mt.added && handleSyncMeetingTask(mt.id, mt.text)}
                                className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                  mt.added 
                                    ? "bg-accent-emerald/5 border-accent-emerald/20 opacity-60" 
                                    : "bg-white/5 border-white/10 hover:border-white/20"
                                }`}
                              >
                                <span className={mt.added ? "line-through text-slate-500" : "text-white"}>
                                  {mt.text}
                                </span>
                                <span className={`text-[7px] px-1 rounded ${
                                  mt.added ? "text-accent-emerald bg-accent-emerald/10" : "text-accent-cyan bg-accent-cyan/10"
                                }`}>
                                  {mt.added ? "Synced" : "Sync Task"}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* TAB 4: Interactive Whiteboard */}
                  {activeTab === "whiteboard" && (
                    <motion.div
                      key="whiteboard-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      {/* Sticky note creator */}
                      <form onSubmit={handleAddSticky} className="flex gap-2 bg-[#04040a]/60 border border-white/5 p-3 rounded-2xl">
                        <input
                          type="text"
                          placeholder="Pin new idea sticky: E.g., Integrate MAS Singapore audits..."
                          value={newStickyText}
                          onChange={(e) => setNewStickyText(e.target.value)}
                          className="flex-1 px-3 py-2 text-[10px] bg-[#030308]/80 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40 font-mono"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer shrink-0"
                        >
                          Pin Sticky
                        </button>
                      </form>

                      {/* Infinite canvas drawing area */}
                      <div className="relative w-full h-[280px] bg-[#030308]/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.04]" />
                        <span className="absolute right-3 top-3 text-[7.5px] font-mono text-slate-600">
                          Mind Map Canvas Grid (Click cards to move)
                        </span>

                        {whiteboardNodes.map(n => (
                          <div
                            key={n.id}
                            onClick={() => handleDragSticky(n.id)}
                            style={{ left: n.x, top: n.y }}
                            className={`absolute p-4 rounded-2xl border w-44 font-mono text-[9px] text-left transition-all duration-300 cursor-pointer shadow-lg hover:scale-105 active:scale-95 ${n.color}`}
                          >
                            <div className="flex justify-between items-center border-b border-white/5 pb-1.5 mb-1.5">
                              <span className="text-[7px] text-slate-400 font-bold uppercase">IDEA NODE</span>
                              <MousePointer size={10} className="text-slate-500" />
                            </div>
                            <p className="text-slate-200 leading-normal">{n.text}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 5: Team Analytics dashboards */}
                  {activeTab === "analytics" && (
                    <motion.div
                      key="analytics-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl min-h-[380px] flex flex-col justify-between font-mono"
                    >
                      <div>
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest border-b border-white/5 pb-2 mb-4 block">
                          Sprint Burndown & Productivity Velocity
                        </span>
                        
                        {/* Velocity Bar charts */}
                        <div className="flex gap-4 items-end justify-between h-32 pt-4 border-b border-white/5 px-6 bg-white/[0.01] rounded-2xl border border-white/5 relative">
                          <div className="absolute left-2.5 top-2 text-[7px] text-slate-600">SPRINT VELOCITY INDEX</div>
                          <div className="flex flex-col items-center flex-1">
                            <div className="w-8 bg-accent-cyan/80 rounded-t h-[40px]" />
                            <span className="text-[7.5px] text-white mt-1.5">Sprint 1</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <div className="w-8 bg-accent-purple/80 rounded-t h-[75px]" />
                            <span className="text-[7.5px] text-white mt-1.5">Sprint 2</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <div className="w-8 bg-accent-emerald/80 rounded-t h-[95px]" />
                            <span className="text-[7.5px] text-white mt-1.5">Sprint 3 (Active)</span>
                          </div>
                        </div>
                      </div>

                      {/* Workload allocations stats */}
                      <div className="grid grid-cols-3 gap-3 mt-4 text-[8.5px] text-slate-400 text-left border-t border-white/5 pt-4">
                        <div>
                          <span className="text-slate-500 block text-[6.5px] font-bold">TOTAL COMPLETED</span>
                          <span className="text-white font-bold block mt-0.5">24 Tasks</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[6.5px] font-bold">MEETING COUNT</span>
                          <span className="text-accent-cyan font-bold block mt-0.5">3 sessions/wk</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[6.5px] font-bold">SPRINT QUALITY SCORE</span>
                          <span className="text-accent-emerald font-bold block mt-0.5">94% Optimal</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </div>

                {/* PANEL 3: AI COO Productivity Suggestions (col-span-3) */}
                <div className="lg:col-span-3 flex flex-col gap-5 pointer-events-auto text-left">
                  
                  {/* Recommended Actions */}
                  <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                    <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                      Priority Alerts
                    </h3>
                    <div className="flex flex-col gap-3 font-mono text-[8.5px] text-slate-400 leading-relaxed">
                      <div>
                        <div className="text-accent-cyan font-bold uppercase text-[9px]">✔ Target GTM Launch</div>
                        <p>Draft 10-slide Pitch Deck copy is completed. Standardized Delaware sandbox certificates verified.</p>
                      </div>
                      <div className="border-t border-white/5 pt-2">
                        <div className="text-amber-500 font-bold uppercase text-[9px]">● Compliance Warning</div>
                        <p>Delaware incorporation parameters lack IP assignment contracts. Pinned task to review queue.</p>
                      </div>
                    </div>
                  </div>

                  {/* Automations workflow sync */}
                  <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5">
                    <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-2">
                      Active Workflows
                    </h3>
                    <div className="flex flex-col gap-2 font-mono text-[8.5px] text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                        <span>Task Complete → Update Roadmap</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
                        <span>Commit Breach → Log Warning</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                        <span>SAFE Round Sync → Update Runway</span>
                      </div>
                    </div>
                  </div>

                  {/* Exports options */}
                  <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5">
                    <h3 className="text-[10px] font-mono font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                      Export Report
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-2 font-mono">
                      <button
                        onClick={() => { triggerToast("Exporting Excel Sheet..."); }}
                        className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Download size={10} /> Excel Sheet
                      </button>
                      <button
                        onClick={() => { triggerToast("Exporting PDF report..."); }}
                        className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-bold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Download size={10} /> PDF report
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* Primary CTA Footer redirect to Module 15 (Platform Control Center) */}
              <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-3xl bg-white/[0.005] mt-4 relative overflow-hidden pointer-events-auto">
                <div className="absolute w-[250px] h-[250px] bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
                
                <h3 className="text-white text-[11.5px] font-black uppercase tracking-widest font-mono">
                  Ready to deploy global operating system registries?
                </h3>
                <p className="text-[10px] text-slate-400 mt-2 max-w-md text-center leading-relaxed font-semibold">
                  Access Platform Control Center to manage advanced AI orchestrations, configure database replication clusters, and test main deployment pipelines.
                </p>

                <button
                  onClick={() => router.push("/control-center")}
                  className="mt-5 px-8 py-3 bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-emerald hover:brightness-110 text-white text-xs font-black rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all uppercase tracking-wider flex items-center gap-2 font-mono"
                >
                  Open Platform Control Center
                  <ArrowRight size={12} className="animate-pulse" />
                </button>
              </div>

            </div>
          </main>
        </motion.div>
      )}

    </div>
  );
}
