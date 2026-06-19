"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Shield, Settings, Users, Key, CreditCard, Cpu, Bell, 
  Link2, BarChart3, Database, FileText, Palette, Globe, Smartphone, 
  HeartHandshake, Code, UserCheck, Play, ArrowRight, ShieldCheck, 
  Check, AlertTriangle, RefreshCw, Send, Plus, Trash2, Eye, EyeOff,
  User, CheckSquare
} from "lucide-react";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import ControlCenterBackground from "@/components/effects/ControlCenterBackground";
import ControlCenterOrb, { ControlCenterOrbState } from "@/components/effects/ControlCenterOrb";

interface ControlCenterClientProps {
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

export default function ControlCenterClient({ user, profile, startup }: ControlCenterClientProps) {
  const router = useRouter();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Core entry animation sequence stages: "briefing" | "sync_pipelines" | "open_doors" | "bridge_active"
  const [entryStage, setEntryStage] = useState<"briefing" | "sync_pipelines" | "open_doors" | "bridge_active">("briefing");

  // Left panel navigation active tabs
  const [activeTab, setActiveTab] = useState<
    | "workspace" | "profile" | "security" | "billing" | "ai" 
    | "notifications" | "integrations" | "analytics" | "health" 
    | "audit" | "appearance" | "pwa" | "localization" | "developer" 
    | "support" | "admin"
  >("health");

  // System Orb states
  const [orbState, setOrbState] = useState<ControlCenterOrbState>("monitoring");
  const [orbText, setOrbText] = useState("Standing by to check core system handshake registries...");

  // Fluctuation of health parameters (CPU/Latency)
  const [cpuUsage, setCpuUsage] = useState(24);
  const [ramUsage, setRamUsage] = useState(48);
  const [apiLatency, setApiLatency] = useState(12);

  // Workspace Invite states
  const [teamMembers, setTeamMembers] = useState([
    { id: "tm1", name: "Sarah Jenkins", email: "sarah@vektor.ai", role: "Owner", dept: "Executive" },
    { id: "tm2", name: "Dr. Aris Thorne", email: "aris@vektor.ai", role: "Admin", dept: "Engineering" }
  ]);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("Member");

  // Security passkeys and MFA state
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [passkeysRegistered, setPasskeysRegistered] = useState(false);
  const [trustedDevices, setTrustedDevices] = useState([
    { name: "Apple MacBook Pro 16\"", location: "San Francisco, CA", active: true },
    { name: "iPhone 15 Pro Max", location: "San Francisco, CA", active: false }
  ]);

  // Billing states
  const [billingPlan, setBillingPlan] = useState("Enterprise SaaS");
  const [additionalSeats, setAdditionalSeats] = useState(2);
  const [paymentMethod, setPaymentMethod] = useState("Stripe");

  // AI states
  const [aiModel, setAiModel] = useState("Claude 3.5 Sonnet");
  const [reasoningDepth, setReasoningDepth] = useState(85);
  const [creativity, setCreativity] = useState(70);

  // Integrations states
  const [integrationsList, setIntegrationsList] = useState([
    { name: "Google Workspace", active: true, desc: "Calendar & Drive synchronization" },
    { name: "GitHub", active: true, desc: "Auto commits trigger deploy pipelines" },
    { name: "Slack", active: true, desc: "Team workspace message sync" },
    { name: "Stripe", active: true, desc: "Gateway billing checkouts" },
    { name: "Supabase", active: false, desc: "Enterprise database replicas" },
    { name: "HubSpot", active: false, desc: "CRM pipeline match triggers" }
  ]);

  // Webhooks states
  const [webhooksList, setWebhooksList] = useState([
    { id: "wh1", url: "https://api.vektor.ai/v1/webhook", events: "sprint.complete" }
  ]);
  const [newWebhookUrl, setNewWebhookUrl] = useState("");

  // Appearance States
  const [accentColor, setAccentColor] = useState<"cyan" | "purple" | "emerald" | "gold">("cyan");
  const [glassIntensity, setGlassIntensity] = useState(48);
  const [motionLevel, setMotionLevel] = useState<"standard" | "reduced">("standard");

  // Admin Verification queue states
  const [pendingVerifications, setPendingVerifications] = useState([
    { id: "v1", type: "Investor", name: "Redpoint Ventures", applicant: "Mark S." },
    { id: "v2", type: "Mentor", name: "Advisory Consultant", applicant: "Dr. Elena R." }
  ]);

  // Live Audit Timeline logs
  const [auditLogs, setAuditLogs] = useState([
    { time: "08:14:12 AM", event: "Security passkey verification request", status: "SUCCESS" },
    { time: "07:33:04 AM", event: "API key token sync generated", status: "SUCCESS" },
    { time: "06:12:45 AM", event: "Stripe subscription webhooks check", status: "SUCCESS" }
  ]);

  // Support Ticket Form state
  const [supportMessage, setSupportMessage] = useState("");

  // Trigger Toast Notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Real-time metrics fluctuations simulation
  useEffect(() => {
    if (entryStage !== "bridge_active") return;
    const interval = setInterval(() => {
      setCpuUsage((prev) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(12, Math.min(68, prev + delta));
      });
      setApiLatency((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(6, Math.min(28, prev + delta));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [entryStage]);

  // Update AI Orb Dialog and States when tab changes
  useEffect(() => {
    if (entryStage !== "bridge_active") return;

    switch (activeTab) {
      case "health":
        setOrbState("monitoring");
        setOrbText("Monitoring server telemetry metrics. CPU load stable. API latency average is 12ms.");
        break;
      case "workspace":
        setOrbState("learning");
        setOrbText("Managing multi-organization department teams and Role-Based Access Control list roles.");
        break;
      case "profile":
        setOrbState("analyzing");
        setOrbText("Updating user account settings. Keyboard shortcuts mapping active.");
        break;
      case "security":
        setOrbState("protecting");
        setOrbText("Auditing security score. Multi-Factor authentication and passkey nodes verified.");
        break;
      case "billing":
        setOrbState("optimizing");
        setOrbText("Analyzing SaaS seats pricing tiers. AI cost optimization recommendation is ready.");
        break;
      case "ai":
        setOrbState("optimizing");
        setOrbText("Configuring custom AI LLM models reasoning parameters. System response creativity limit set.");
        break;
      case "notifications":
        setOrbState("monitoring");
        setOrbText("Syncing Discord and Slack messaging channel rules. Push notifications are active.");
        break;
      case "integrations":
        setOrbState("deploying");
        setOrbText("Verifying Webhook listener links and active API third-party token handshakes.");
        break;
      case "analytics":
        setOrbState("analyzing");
        setOrbText("Compiling startup growth conversion funnels. 98% retention score forecasted.");
        break;
      case "audit":
        setOrbState("monitoring");
        setOrbText("Displaying system change logs ledger database. Search index filters active.");
        break;
      case "appearance":
        setOrbState("celebrating");
        setOrbText("Personalizing dashboard UI accent models. Custom glassmorphism variables applied.");
        break;
      case "pwa":
        setOrbState("deploying");
        setOrbText("Synchronizing offline caching query queues. Service Workers registration valid.");
        break;
      case "localization":
        setOrbState("learning");
        setOrbText("Setting international currencies formats and regional timezone offsets.");
        break;
      case "developer":
        setOrbState("deploying");
        setOrbText("Developer sandbox testbed console ready. Checking OAuth application lists.");
        break;
      case "support":
        setOrbState("learning");
        setOrbText("Standing by to answer system questions or compile debug ticket records.");
        break;
      case "admin":
        setOrbState("warning");
        setOrbText("Moderator control board active. Investor credentials validation queues pending.");
        break;
    }
  }, [activeTab, entryStage]);

  // Handle entry sequence activation
  const handleActivateBridge = () => {
    setEntryStage("sync_pipelines");
    setOrbState("analyzing");
    setOrbText("Syncing all modules databases... Startup Validation Lab, Pitch Deck Studio, and Kanban Workspace online.");

    setTimeout(() => {
      setEntryStage("open_doors");
      setOrbState("deploying");
      setOrbText("Declassifying secure registries. Initializing cockpit HUD displays...");

      setTimeout(() => {
        setEntryStage("bridge_active");
        setOrbState("monitoring");
        setOrbText("Welcome to the STUDLYF Platform Control Center. All system operations online.");
        triggerToast("Enterprise OS Bridge online!");
      }, 1000);
    }, 1500);
  };

  // Toggle Integrations list status
  const handleToggleIntegration = (name: string) => {
    setIntegrationsList(prev => prev.map(int => {
      if (int.name === name) {
        triggerToast(`${int.name} status updated.`);
        return { ...int, active: !int.active };
      }
      return int;
    }));
    setOrbState("deploying");
  };

  // Add member to team
  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberEmail.trim()) return;

    const newM = {
      id: `tm_${Date.now()}`,
      name: newMemberEmail.split("@")[0],
      email: newMemberEmail,
      role: newMemberRole,
      dept: "Engineering"
    };
    setTeamMembers(prev => [...prev, newM]);
    setNewMemberEmail("");
    triggerToast(`Invited ${newM.email} successfully.`);
    setOrbState("celebrating");
  };

  // Register Webhook
  const handleAddWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWebhookUrl.trim()) return;

    const newWh = {
      id: `wh_${Date.now()}`,
      url: newWebhookUrl,
      events: "all.events"
    };
    setWebhooksList(prev => [...prev, newWh]);
    setNewWebhookUrl("");
    triggerToast("Registered new webhook API receiver.");
    setOrbState("deploying");
  };

  // Approve Admin Verification Queue
  const handleApproveVerification = (id: string, name: string) => {
    setPendingVerifications(prev => prev.filter(v => v.id !== id));
    triggerToast(`Approved verification credentials for ${name}`);
    setOrbState("celebrating");
  };

  // Submit Support ticket
  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;
    triggerToast("Ticket registered with support queues. Response incoming.");
    setSupportMessage("");
    setOrbState("learning");
  };

  // Accent mapping classes helper
  const getAccentClass = () => {
    switch (accentColor) {
      case "purple": return "text-accent-purple border-accent-purple/30 bg-accent-purple/10";
      case "emerald": return "text-accent-emerald border-accent-emerald/30 bg-accent-emerald/10";
      case "gold": return "text-amber-500 border-amber-500/30 bg-amber-500/10";
      case "cyan":
      default:
        return "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10";
    }
  };

  const getAccentBtnClass = () => {
    switch (accentColor) {
      case "purple": return "bg-accent-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]";
      case "emerald": return "bg-accent-emerald text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]";
      case "gold": return "bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]";
      case "cyan":
      default:
        return "bg-accent-cyan text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]";
    }
  };

  const getAccentTextColorClass = () => {
    switch (accentColor) {
      case "purple": return "text-accent-purple";
      case "emerald": return "text-accent-emerald";
      case "gold": return "text-amber-400";
      case "cyan":
      default:
        return "text-accent-cyan";
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden relative font-sans">
      
      {/* Moving Space Hologram backdrop */}
      <ControlCenterBackground />

      {/* Cyber overlay sweep scanner */}
      <div className="scanner-overlay pointer-events-none" />

      {/* 1. LOCK SHUTTER VAULT ENTRY DOORS */}
      <AnimatePresence>
        {entryStage !== "bridge_active" && (
          <motion.div
            key="doors-overlay"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md overflow-hidden"
          >
            {/* Left Sliding Shutter */}
            <motion.div 
              className="absolute left-0 top-0 bottom-0 w-1/2 bg-[#030308] border-r-2 border-white/5 flex flex-col justify-center items-end pr-12 select-none relative overflow-hidden"
              animate={entryStage === "open_doors" ? { x: "-100%" } : { x: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 blueprint-grid-pattern opacity-10" />
              <div className="relative text-right border-r-4 border-accent-cyan/35 pr-6 py-6 max-w-sm">
                <span className="text-[10px] font-mono font-black text-accent-cyan uppercase tracking-widest block">
                  SYSTEM SECURITY LEVEL III
                </span>
                <h2 className="text-2xl font-black font-mono tracking-wider text-white mt-1 uppercase">
                  PLATFORM CONTROL
                </h2>
              </div>
            </motion.div>

            {/* Right Sliding Shutter */}
            <motion.div 
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-[#030308] border-l-2 border-white/5 flex flex-col justify-center items-start pl-12 select-none relative overflow-hidden"
              animate={entryStage === "open_doors" ? { x: "100%" } : { x: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 blueprint-grid-pattern opacity-10" />
              <div className="relative text-left pl-6 py-6 max-w-sm">
                {entryStage === "briefing" && (
                  <button
                    onClick={handleActivateBridge}
                    className="px-8 py-3.5 bg-gradient-to-r from-accent-cyan to-accent-purple hover:brightness-110 text-black font-mono font-black uppercase text-xs rounded-xl cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center gap-2"
                  >
                    Open Platform Control Center
                    <ArrowRight size={13} className="animate-pulse" />
                  </button>
                )}

                {entryStage === "sync_pipelines" && (
                  <div className="flex flex-col gap-2 font-mono text-[9px] text-slate-400">
                    <span className="text-white font-extrabold uppercase animate-pulse">
                      Synchronizing workspace pipelines...
                    </span>
                    <span>Validation Labs [ONLINE]</span>
                    <span>Investor CRM [ONLINE]</span>
                    <span>SAFE diluters [ONLINE]</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Simulated 3D Blueprint layout loading */}
            {entryStage === "sync_pipelines" && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.7 }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center z-40 text-center font-mono text-[9px] text-slate-500"
              >
                <div className="w-[500px] h-[300px] border border-accent-cyan/15 rounded-3xl bg-white/[0.005] p-6 relative flex items-center justify-center">
                  <div className="absolute top-2 left-2 text-[7.5px] uppercase">Holographic city map index</div>
                  <div className="grid grid-cols-3 gap-6 w-full text-center">
                    <div className="border border-white/5 p-4 rounded-xl">
                      <span className="text-white font-bold block">ROADMAP</span>
                      <span className="text-[7px]">Module 06 synced</span>
                    </div>
                    <div className="border border-white/5 p-4 rounded-xl">
                      <span className="text-white font-bold block">NAVIGATOR</span>
                      <span className="text-[7px]">Module 07 synced</span>
                    </div>
                    <div className="border border-white/5 p-4 rounded-xl">
                      <span className="text-white font-bold block">WORKSPACE</span>
                      <span className="text-[7px]">Module 14 synced</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CORE BRIDGE WORKSPACE PANEL */}
      {entryStage === "bridge_active" && (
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

          <main className="pl-0 md:pl-[260px] pt-16 min-h-screen pb-24 relative z-10 transition-all duration-300">
            <div className="max-w-[1600px] mx-auto p-4 md:p-6 flex flex-col gap-6">
              
              {/* Cockpit HUD header section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Left: AI Core Orb */}
                <div className="lg:col-span-5 flex items-center gap-4">
                  <ControlCenterOrb 
                    mode={orbState}
                    explanationText={orbText}
                  />
                  <div className="text-left">
                    <span className={`text-[10px] font-bold uppercase tracking-widest font-mono ${getAccentTextColorClass()}`}>
                      Central Operating System
                    </span>
                    <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5 tracking-tight uppercase">
                      Platform Control <span className={`font-black ${getAccentTextColorClass()}`}>Center</span>
                    </h1>
                    <p className="text-[11px] text-slate-400 mt-1 font-semibold font-mono">
                      Startup Registries: <span className="text-white">{startup.name}</span> • Secure Bridge Active
                    </p>
                  </div>
                </div>

                {/* Right: Quick telemetry stats */}
                <div className="lg:col-span-7 grid grid-cols-3 gap-4 font-mono text-left">
                  
                  {/* Gauge 1: Security score */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex items-center gap-3 border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-purple to-accent-cyan" />
                    <div className="relative w-10 h-10 shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" fill="transparent" />
                        <circle 
                          cx="20" cy="20" r="16" 
                          stroke="var(--accent-purple)" strokeWidth="2.5" fill="transparent"
                          strokeDasharray={2 * Math.PI * 16}
                          strokeDashoffset={(2 * Math.PI * 16) * (1 - 0.94)} // 94% score
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
                        94%
                      </span>
                    </div>
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Security Score</span>
                      <span className="text-[9px] font-bold text-white block mt-0.5">High Integrity</span>
                    </div>
                  </div>

                  {/* Gauge 2: Encryption */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-emerald" />
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">Encryption status</span>
                      <span className="text-[12px] font-extrabold text-accent-emerald mt-1 block">AES-256</span>
                    </div>
                    <span className="text-[7.5px] text-slate-400 block mt-0.5">SSL tunnels active</span>
                  </div>

                  {/* Gauge 3: AI token limits */}
                  <div className="apple-glass p-3.5 bg-[#05050a]/45 flex flex-col justify-between border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent-cyan to-accent-purple" />
                    <div>
                      <span className="text-[7px] font-bold text-slate-500 uppercase tracking-widest block">AI Token quota</span>
                      <span className="text-[12px] font-extrabold text-white mt-1 block">142K / 500K</span>
                    </div>
                    <span className="text-[7.5px] text-slate-400 block mt-0.5">28.4% allocation used</span>
                  </div>

                </div>

              </div>

              {/* THREE PANEL DECK ENGINE */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-2">
                
                {/* PANEL 1: Left Navigation Menu (col-span-3) */}
                <div className="lg:col-span-3 flex flex-col gap-2 max-h-[80vh] overflow-y-auto pr-2 bg-[#04040a]/45 border border-white/5 p-4 rounded-3xl hide-scrollbar text-left font-mono">
                  <div className="border-b border-white/5 pb-2 mb-2">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                      SYSTEM DIAGNOSTICS
                    </span>
                  </div>

                  {[
                    { id: "health", label: "System Health", icon: Activity },
                    { id: "workspace", label: "Workspace & Org", icon: Users },
                    { id: "profile", label: "Profile Account", icon: User },
                    { id: "security", label: "Security Center", icon: Shield },
                    { id: "billing", label: "Subscription Billing", icon: CreditCard },
                    { id: "ai", label: "AI Models Engine", icon: Cpu },
                    { id: "notifications", label: "Notification Rules", icon: Bell },
                    { id: "integrations", label: "App Integrations", icon: Link2 },
                    { id: "analytics", label: "Analytics Center", icon: BarChart3 },
                    { id: "audit", label: "Audit Timeline Logs", icon: FileText },
                    { id: "appearance", label: "Appearance Theme", icon: Palette },
                    { id: "pwa", label: "Offline PWA Queue", icon: Smartphone },
                    { id: "localization", label: "Localization Regional", icon: Globe },
                    { id: "developer", label: "Developer Sandbox", icon: Code },
                    { id: "support", label: "Support ticket Hub", icon: HeartHandshake },
                    { id: "admin", label: "Admin Console", icon: UserCheck }
                  ].map(tab => {
                    const isActive = activeTab === tab.id;
                    const IconComp = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer text-left ${
                          isActive 
                            ? "bg-white/10 text-white border-white/15 shadow-sm" 
                            : "bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/[0.02]"
                        }`}
                      >
                        <IconComp size={13} className={isActive ? getAccentTextColorClass() : ""} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* PANEL 2: Interactive Center Canvas (col-span-6) */}
                <div className="lg:col-span-6 flex flex-col gap-4 pointer-events-auto text-left font-mono">
                  
                  {/* TAB 1: System Health */}
                  {activeTab === "health" && (
                    <motion.div
                      key="health-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-6"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Live CPU & Latency Telemetry</span>
                        <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" />
                          <span className="text-[8px] text-accent-emerald font-black">STABLE</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col gap-2 relative">
                          <span className="text-[8px] text-slate-500 uppercase">System CPU Load</span>
                          <span className="text-xl font-bold text-white">{cpuUsage}%</span>
                          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                            <div className="bg-accent-cyan h-full transition-all duration-500" style={{ width: `${cpuUsage}%` }} />
                          </div>
                        </div>

                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col gap-2 relative">
                          <span className="text-[8px] text-slate-500 uppercase">Response Latency</span>
                          <span className="text-xl font-bold text-white">{apiLatency} ms</span>
                          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                            <div className="bg-accent-purple h-full transition-all duration-500" style={{ width: `${apiLatency * 3.5}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Databases status */}
                      <div className="border-t border-white/5 pt-4">
                        <span className="text-[8px] text-slate-500 uppercase block mb-3">Replication gateways Status</span>
                        <div className="flex flex-col gap-2 text-[9px] text-slate-300">
                          <div className="flex justify-between items-center p-2.5 bg-white/[0.01] border border-white/5 rounded-xl">
                            <span>Main database replication logs</span>
                            <span className="text-accent-emerald">Synced (0.01s lag)</span>
                          </div>
                          <div className="flex justify-between items-center p-2.5 bg-white/[0.01] border border-white/5 rounded-xl">
                            <span>Background queue workers</span>
                            <span className="text-accent-cyan">Active (4 queues online)</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: Workspace & Org */}
                  {activeTab === "workspace" && (
                    <motion.div
                      key="workspace-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-6"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Team Workspace Roles & RBAC</span>
                        <span className="text-[8px] text-slate-500">2 MEMBERS REGISTERED</span>
                      </div>

                      {/* Organization configuration switching */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[8px] text-slate-500 uppercase">Select active workspace organization</label>
                        <select className="px-3 py-2 bg-black border border-white/10 text-[10px] rounded-xl text-white outline-none focus:border-accent-cyan/40">
                          <option>Vektor AI (San Francisco Headquarters)</option>
                          <option>Sarah Jenkins Sandbox Org</option>
                        </select>
                      </div>

                      {/* Invite members form */}
                      <form onSubmit={handleInviteMember} className="flex gap-2 border-t border-white/5 pt-4 mt-2">
                        <input
                          type="email"
                          placeholder="Invite colleague email..."
                          value={newMemberEmail}
                          onChange={(e) => setNewMemberEmail(e.target.value)}
                          className="flex-1 px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40"
                        />
                        <select 
                          value={newMemberRole}
                          onChange={(e) => setNewMemberRole(e.target.value)}
                          className="px-2.5 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none"
                        >
                          <option>Member</option>
                          <option>Admin</option>
                        </select>
                        <button
                          type="submit"
                          className={`px-4 py-2 text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                        >
                          Invite
                        </button>
                      </form>

                      {/* Team lists */}
                      <div className="flex flex-col gap-2 mt-2">
                        <span className="text-[8px] text-slate-500 uppercase">Team Members registry</span>
                        {teamMembers.map(tm => (
                          <div key={tm.id} className="flex justify-between items-center p-2.5 bg-white/[0.01] border border-white/5 rounded-xl text-[9.5px]">
                            <div>
                              <span className="text-white font-bold block">{tm.name}</span>
                              <span className="text-[7.5px] text-slate-500">{tm.email}</span>
                            </div>
                            <span className={`text-[7.5px] font-extrabold px-1.5 py-0.5 rounded border ${
                              tm.role === "Owner" ? "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5" : "text-accent-purple border-accent-purple/20 bg-accent-purple/5"
                            }`}>
                              {tm.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 3: Profile Settings */}
                  {activeTab === "profile" && (
                    <motion.div
                      key="profile-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Account Settings & Profile Credentials
                      </span>

                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Full Name</label>
                          <input
                            type="text"
                            defaultValue={profile.name}
                            className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Email address</label>
                          <input
                            type="email"
                            defaultValue={user.email}
                            disabled
                            className="px-3 py-2 text-[10px] bg-black/40 border border-white/5 rounded-xl text-slate-500 cursor-not-allowed"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Selected Language</label>
                          <select className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none">
                            <option>English (US)</option>
                            <option>Japanese (JP)</option>
                            <option>German (DE)</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Timezone region</label>
                          <select className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none">
                            <option>America/Los_Angeles (PST)</option>
                            <option>Asia/Kolkata (IST)</option>
                            <option>Asia/Singapore (SGP)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={() => triggerToast("Profile changes saved.")}
                        className={`mt-4 w-full py-2.5 text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                      >
                        Save Account Details
                      </button>
                    </motion.div>
                  )}

                  {/* TAB 4: Security Center */}
                  {activeTab === "security" && (
                    <motion.div
                      key="security-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-6"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Security Center settings</span>
                        <span className="text-[8px] text-accent-cyan font-bold">94% INTEGRITY</span>
                      </div>

                      {/* MFA toggler */}
                      <div className="flex justify-between items-center p-3 bg-white/[0.01] border border-white/5 rounded-2xl text-[9.5px]">
                        <div>
                          <span className="text-white font-bold block">Multi-Factor Authentication (MFA)</span>
                          <span className="text-[7.5px] text-slate-500 block">OTP validation required for login.</span>
                        </div>
                        <button
                          onClick={() => {
                            setMfaEnabled(!mfaEnabled);
                            triggerToast(mfaEnabled ? "MFA disabled." : "MFA enabled successfully.");
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[8.5px] font-black uppercase border transition-all cursor-pointer ${
                            mfaEnabled ? "bg-accent-emerald/10 border-accent-emerald/30 text-accent-emerald" : "bg-white/5 border-white/10 text-white"
                          }`}
                        >
                          {mfaEnabled ? "Enabled" : "Enable"}
                        </button>
                      </div>

                      {/* Passkeys */}
                      <div className="flex justify-between items-center p-3 bg-white/[0.01] border border-white/5 rounded-2xl text-[9.5px]">
                        <div>
                          <span className="text-white font-bold block">Biometric Passkey Registries</span>
                          <span className="text-[7.5px] text-slate-500 block">Unlock with Apple TouchID or Windows Hello.</span>
                        </div>
                        <button
                          onClick={() => {
                            setPasskeysRegistered(true);
                            triggerToast("Passkey registered.");
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[8.5px] font-black uppercase border transition-all cursor-pointer ${
                            passkeysRegistered ? "bg-accent-emerald/10 border-accent-emerald/30 text-accent-emerald" : "bg-white/5 border-white/10 text-white"
                          }`}
                        >
                          {passkeysRegistered ? "Registered" : "Register"}
                        </button>
                      </div>

                      {/* Active Sessions list */}
                      <div className="flex flex-col gap-2">
                        <span className="text-[8px] text-slate-500 uppercase">Trusted Active Devices Sessions</span>
                        {trustedDevices.map((dev, idx) => (
                          <div key={idx} className="flex justify-between items-center p-2.5 bg-white/[0.01] border border-white/5 rounded-xl text-[9px]">
                            <div>
                              <span className="text-white font-bold block">{dev.name}</span>
                              <span className="text-[7px] text-slate-500">{dev.location}</span>
                            </div>
                            <span className={`text-[7.5px] font-extrabold ${dev.active ? "text-accent-emerald" : "text-slate-500"}`}>
                              {dev.active ? "ACTIVE NOW" : "SECURE TIMEOUT"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 5: Subscription & Billing */}
                  {activeTab === "billing" && (
                    <motion.div
                      key="billing-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-6"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Subscription & Seat Allocation</span>
                        <span className="text-[8.5px] text-accent-cyan font-bold">$240.00 / mo</span>
                      </div>

                      {/* Upgrade Plan controls */}
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-accent-purple/10 to-accent-cyan/10 border border-white/5 rounded-2xl text-[9.5px]">
                        <div>
                          <span className="text-white font-bold block">Current Plan: {billingPlan}</span>
                          <span className="text-[7.5px] text-slate-400 block mt-0.5">Includes unlimited AI validation runs & Pitch drafts.</span>
                        </div>
                        <button
                          onClick={() => {
                            setBillingPlan("Enterprise SaaS Elite");
                            triggerToast("Upgraded plan to Elite.");
                          }}
                          className={`px-3.5 py-2 text-[8px] font-mono font-black uppercase rounded-lg cursor-pointer ${getAccentBtnClass()}`}
                        >
                          Upgrade Plan
                        </button>
                      </div>

                      {/* Seat management slider count */}
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-[8.5px] text-slate-400">
                          <span>ADDITIONAL WORKSPACE SEATS</span>
                          <span>{additionalSeats} seats active</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="15"
                          value={additionalSeats}
                          onChange={(e) => setAdditionalSeats(Number(e.target.value))}
                          className="w-full accent-accent-cyan"
                        />
                      </div>

                      {/* Stripe recommendations */}
                      <div className="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-2xl font-mono text-[9px] text-slate-300 leading-normal flex gap-2">
                        <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-amber-500 font-bold uppercase block mb-1">AI COST OPTIMIZATION WARNING</span>
                          <span>You have 2 inactive developer sandbox profiles. Removing these will save $30/mo on Stripe billing.</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 6: AI Models engine */}
                  {activeTab === "ai" && (
                    <motion.div
                      key="ai-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-5"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        AI Model Engine Configurator
                      </span>

                      {/* model select */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[7.5px] text-slate-500 uppercase">Default LLM Core Model</label>
                        <select 
                          value={aiModel}
                          onChange={(e) => setAiModel(e.target.value)}
                          className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none focus:border-accent-cyan/40"
                        >
                          <option>Claude 3.5 Sonnet</option>
                          <option>GPT-4o (OpenAI Enterprise)</option>
                          <option>Gemini 1.5 Pro</option>
                          <option>Mistral Large 2</option>
                        </select>
                      </div>

                      {/* Reasoning slider */}
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-[8px] text-slate-500">
                          <span>REASONING DEPTH METRICS</span>
                          <span>{reasoningDepth}% depth</span>
                        </div>
                        <input
                          type="range"
                          min="30"
                          max="100"
                          value={reasoningDepth}
                          onChange={(e) => setReasoningDepth(Number(e.target.value))}
                          className="w-full accent-accent-cyan"
                        />
                      </div>

                      {/* Creativity slider */}
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-[8px] text-slate-500">
                          <span>RESPONSE CREATIVITY (TEMPERATURE)</span>
                          <span>{creativity}% temperature</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={creativity}
                          onChange={(e) => setCreativity(Number(e.target.value))}
                          className="w-full accent-accent-cyan"
                        />
                      </div>

                      <button
                        onClick={() => triggerToast(`Default model updated to ${aiModel}`)}
                        className={`py-2 text-[8.5px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                      >
                        Apply AI Configuration
                      </button>
                    </motion.div>
                  )}

                  {/* TAB 7: Notification Rules */}
                  {activeTab === "notifications" && (
                    <motion.div
                      key="notifications-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Platform Alert Rules & Notification Webhooks
                      </span>

                      <div className="flex flex-col gap-3 text-[9.5px] mt-2">
                        {[
                          { label: "Email alerts for investor match actions", defaultChecked: true },
                          { label: "Push notification alert for task sprints", defaultChecked: true },
                          { label: "Slack webhook logs for compiler alerts", defaultChecked: false },
                          { label: "WhatsApp alerts for mentor message replies", defaultChecked: false }
                        ].map((rule, idx) => (
                          <label key={idx} className="flex items-center gap-3 p-2 bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 rounded-xl cursor-pointer">
                            <input type="checkbox" defaultChecked={rule.defaultChecked} className="accent-accent-cyan cursor-pointer" />
                            <span className="text-slate-300 font-semibold">{rule.label}</span>
                          </label>
                        ))}
                      </div>

                      <button
                        onClick={() => triggerToast("Notification rules synced.")}
                        className={`mt-4 py-2.5 text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                      >
                        Sync Rules Database
                      </button>
                    </motion.div>
                  )}

                  {/* TAB 8: App Integrations */}
                  {activeTab === "integrations" && (
                    <motion.div
                      key="integrations-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-6"
                    >
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-[10px] font-black uppercase text-slate-400">Enterprise Applications Connections</span>
                        <span className="text-[8px] text-slate-500">4 ACTIVE CHANNELS</span>
                      </div>

                      {/* Integrations grid */}
                      <div className="grid grid-cols-2 gap-3 text-left">
                        {integrationsList.map(int => (
                          <div key={int.name} className="p-3.5 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between h-[105px]">
                            <div>
                              <span className="text-[9.5px] font-bold text-white block uppercase">{int.name}</span>
                              <p className="text-[7.5px] text-slate-500 mt-1 leading-relaxed">{int.desc}</p>
                            </div>
                            <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-2">
                              <span className={`text-[7px] font-black uppercase ${int.active ? "text-accent-emerald" : "text-slate-600"}`}>
                                {int.active ? "Connected" : "Inactive"}
                              </span>
                              <button
                                onClick={() => handleToggleIntegration(int.name)}
                                className={`text-[7.5px] font-black uppercase hover:underline cursor-pointer ${int.active ? "text-red-400" : "text-accent-cyan"}`}
                              >
                                {int.active ? "Disconnect" : "Connect"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 9: Analytics Center */}
                  {activeTab === "analytics" && (
                    <motion.div
                      key="analytics-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Platform Usage & Active Users Funnel
                      </span>

                      {/* Graph */}
                      <div className="h-36 pt-4 border-b border-white/5 bg-white/[0.01] rounded-2xl border border-white/5 relative flex items-end justify-between px-6">
                        <span className="absolute top-2 left-3 text-[7.5px] text-slate-600">MONTHLY SYSTEM CONVERSIONS</span>
                        {[
                          { val: 35, month: "Q1 Start" },
                          { val: 65, month: "Q1 Middle" },
                          { val: 92, month: "Q2 Active" }
                        ].map((m, idx) => (
                          <div key={idx} className="flex flex-col items-center flex-1">
                            <div className={`w-10 rounded-t transition-all duration-1000 ${
                              idx === 2 ? getAccentBtnClass() : "bg-white/10"
                            }`} style={{ height: `${m.val}px` }} />
                            <span className="text-[8px] text-slate-400 mt-1">{m.month}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-[9px] text-slate-400 text-left border-t border-white/5 pt-4">
                        <div>
                          <span className="text-slate-600 block text-[7px] font-bold">TOTAL TOKENS GENERATED</span>
                          <span className="text-white font-bold block mt-0.5">4.8M API Tokens</span>
                        </div>
                        <div>
                          <span className="text-slate-600 block text-[7px] font-bold">INVESTOR PITCH SHARINGS</span>
                          <span className="text-accent-cyan font-bold block mt-0.5">18 conversions/mo</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 10: Audit Timeline Logs */}
                  {activeTab === "audit" && (
                    <motion.div
                      key="audit-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4 animate-pulse-slow"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        System Audit Logs & Security Traces
                      </span>

                      {/* Log timeline */}
                      <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
                        {auditLogs.map((log, idx) => (
                          <div key={idx} className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl flex justify-between items-center text-[9px]">
                            <div>
                              <span className="text-slate-500 font-bold block">{log.time}</span>
                              <span className="text-white mt-0.5 block">{log.event}</span>
                            </div>
                            <span className="text-[7.5px] font-black text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-1.5 py-0.5 rounded">
                              {log.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 11: Appearance Engine */}
                  {activeTab === "appearance" && (
                    <motion.div
                      key="appearance-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-5"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Appearance Theme Accent Customization
                      </span>

                      {/* theme selectors */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[8px] text-slate-500 uppercase">Dashboard Accent Color Model</label>
                        <div className="grid grid-cols-4 gap-2 text-center text-[9px] font-bold">
                          {[
                            { id: "cyan", label: "Cyan", color: "bg-accent-cyan" },
                            { id: "purple", label: "Purple", color: "bg-accent-purple" },
                            { id: "emerald", label: "Emerald", color: "bg-accent-emerald" },
                            { id: "gold", label: "Gold", color: "bg-amber-500" }
                          ].map(acc => (
                            <button
                              key={acc.id}
                              onClick={() => {
                                setAccentColor(acc.id as any);
                                triggerToast(`Accent set to ${acc.label}`);
                              }}
                              className={`p-2.5 border rounded-xl flex items-center justify-center gap-1.5 cursor-pointer hover:border-white/20 transition-all ${
                                accentColor === acc.id ? "border-white/30 bg-white/5 text-white" : "border-white/5 text-slate-500"
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full ${acc.color}`} />
                              {acc.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Glass slider */}
                      <div className="flex flex-col gap-2 mt-2">
                        <div className="flex justify-between text-[8px] text-slate-500">
                          <span>GLASSMORPHISM SATURATION INTENSITY</span>
                          <span>{glassIntensity}% saturation</span>
                        </div>
                        <input
                          type="range"
                          min="15"
                          max="95"
                          value={glassIntensity}
                          onChange={(e) => setGlassIntensity(Number(e.target.value))}
                          className="w-full accent-accent-cyan"
                        />
                      </div>

                      {/* Motion preferences */}
                      <div className="flex justify-between items-center p-3 bg-white/[0.01] border border-white/5 rounded-2xl text-[9px] mt-2">
                        <div>
                          <span className="text-white font-bold block">Reduced Motion Preferences</span>
                          <span className="text-[7.5px] text-slate-500 block">Deactivate intensive hover transformations.</span>
                        </div>
                        <button
                          onClick={() => {
                            setMotionLevel(motionLevel === "standard" ? "reduced" : "standard");
                            triggerToast(`Motion constraints set to ${motionLevel === "standard" ? "reduced" : "standard"}`);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase border transition-all cursor-pointer ${
                            motionLevel === "reduced" ? "bg-accent-emerald/10 border-accent-emerald/30 text-accent-emerald" : "bg-white/5 border-white/10 text-white"
                          }`}
                        >
                          {motionLevel === "reduced" ? "Reduced" : "Standard"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 12: Offline PWA Queue */}
                  {activeTab === "pwa" && (
                    <motion.div
                      key="pwa-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-5"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Offline Service Worker & Queue Registry
                      </span>

                      <div className="flex justify-between items-center p-4 bg-[#05050f]/80 border border-white/5 rounded-2xl text-[9.5px]">
                        <div>
                          <span className="text-white font-bold block">PWA Offline Mode Support</span>
                          <span className="text-[7.5px] text-slate-500 block">Caching resources checklist indices locally.</span>
                        </div>
                        <button
                          onClick={() => triggerToast("PWA package generated. App ready to install.")}
                          className={`px-4 py-2 text-[8.5px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                        >
                          Install PWA
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-[9px] text-slate-400 text-left border-t border-white/5 pt-4">
                        <div>
                          <span className="text-slate-600 block text-[7px] font-bold">SYNCHRONIZED SYNC QUEUE</span>
                          <span className="text-white font-bold block mt-0.5">0 actions pending</span>
                        </div>
                        <div>
                          <span className="text-slate-600 block text-[7px] font-bold">LOCAL OFFLINE CACHE SIZE</span>
                          <span className="text-accent-cyan font-bold block mt-0.5">42.5 MB synced</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 13: Localization preferences */}
                  {activeTab === "localization" && (
                    <motion.div
                      key="localization-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Localization Regional Formats
                      </span>

                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Base Currency</label>
                          <select className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none">
                            <option>USD ($)</option>
                            <option>INR (₹)</option>
                            <option>SGD ($)</option>
                            <option>EUR (€)</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Date display format</label>
                          <select className="px-3 py-2 text-[10px] bg-black border border-white/10 rounded-xl text-white outline-none">
                            <option>YYYY-MM-DD</option>
                            <option>DD/MM/YYYY</option>
                            <option>MM/DD/YYYY</option>
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={() => triggerToast("Localization values updated.")}
                        className={`mt-4 py-2.5 text-[9px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                      >
                        Apply Localization Registry
                      </button>
                    </motion.div>
                  )}

                  {/* TAB 14: Developer Sandbox */}
                  {activeTab === "developer" && (
                    <motion.div
                      key="developer-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        API Explorer & Webhook Registry
                      </span>

                      {/* Webhook Form */}
                      <form onSubmit={handleAddWebhook} className="flex gap-2 text-[9.5px]">
                        <input
                          type="url"
                          placeholder="Register webhook URL: https://api.yoursite.com..."
                          value={newWebhookUrl}
                          onChange={(e) => setNewWebhookUrl(e.target.value)}
                          className="flex-1 px-3 py-2 text-[9.5px] bg-black border border-white/10 rounded-xl text-white outline-none focus:border-accent-cyan/40"
                        />
                        <button
                          type="submit"
                          className={`px-4 py-2 text-[8px] font-black uppercase rounded-xl cursor-pointer ${getAccentBtnClass()}`}
                        >
                          Register Receiver
                        </button>
                      </form>

                      {/* Webhooks list */}
                      <div className="flex flex-col gap-2 mt-2">
                        <span className="text-[8px] text-slate-500 uppercase">Active Event Webhooks</span>
                        {webhooksList.map(wh => (
                          <div key={wh.id} className="p-2.5 bg-white/[0.01] border border-white/5 rounded-xl flex justify-between items-center text-[9px]">
                            <span className="text-white truncate max-w-[200px]">{wh.url}</span>
                            <span className="text-[7.5px] font-bold text-accent-cyan uppercase">{wh.events}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 15: Support Ticket Hub */}
                  {activeTab === "support" && (
                    <motion.div
                      key="support-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Enterprise AI Support & Ticket Registries
                      </span>

                      <form onSubmit={handleSendTicket} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[7.5px] text-slate-500 uppercase">Message support desk</label>
                          <textarea
                            placeholder="Explain the technical complication or request..."
                            rows={3}
                            value={supportMessage}
                            onChange={(e) => setSupportMessage(e.target.value)}
                            className="px-3 py-2 text-[9.5px] bg-black border border-white/10 rounded-xl text-white outline-none focus:border-accent-cyan/40"
                          />
                        </div>

                        <button
                          type="submit"
                          className={`py-2 text-[8.5px] font-black uppercase rounded-xl transition-all cursor-pointer ${getAccentBtnClass()}`}
                        >
                          Register Support Ticket
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {/* TAB 16: Admin Console */}
                  {activeTab === "admin" && (
                    <motion.div
                      key="admin-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="apple-glass bg-[#060611]/85 border border-white/10 p-6 rounded-3xl flex flex-col gap-4 animate-pulse-slow"
                    >
                      <span className="text-[10px] font-black uppercase text-slate-400 border-b border-white/5 pb-2 block">
                        Admin Moderator Credentials Verification Queues
                      </span>

                      <div className="flex flex-col gap-2 mt-2">
                        {pendingVerifications.length > 0 ? (
                          pendingVerifications.map(v => (
                            <div key={v.id} className="p-3 bg-white/[0.01] border border-white/5 rounded-2xl flex justify-between items-center text-[9px]">
                              <div>
                                <span className={`text-[7px] font-extrabold px-1 rounded uppercase bg-white/5 ${getAccentTextColorClass()}`}>{v.type}</span>
                                <span className="text-white font-bold block mt-1.5">{v.name}</span>
                                <span className="text-[7.5px] text-slate-500">Applicant: {v.applicant}</span>
                              </div>
                              <button
                                onClick={() => handleApproveVerification(v.id, v.name)}
                                className="px-3 py-1.5 bg-accent-emerald hover:brightness-110 text-black font-black uppercase rounded-xl transition-all text-[8px] cursor-pointer"
                              >
                                Approve Vetting
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className="text-center text-slate-500 py-6 text-[8.5px]">No pending verification requests.</div>
                        )}
                      </div>
                    </motion.div>
                  )}

                </div>

                {/* PANEL 3: Right Panel AI platform Assistant (col-span-3) */}
                <div className="lg:col-span-3 flex flex-col gap-5 pointer-events-auto text-left font-mono">
                  
                  {/* System Health Score */}
                  <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                    <h3 className="text-[9.5px] font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                      Core Operations Stats
                    </h3>
                    <div className="flex flex-col gap-3 text-[8.5px] text-slate-400 leading-normal">
                      <div>
                        <div className="text-accent-cyan font-bold uppercase text-[9px]">● Deployment Health</div>
                        <p>All core Next.js routes compiled and optimized successfully. Service worker registration valid.</p>
                      </div>
                      <div className="border-t border-white/5 pt-2">
                        <div className="text-accent-emerald font-bold uppercase text-[9px]">● System Integrity</div>
                        <p>API endpoints, mock database, and encryption tunnels operating at 98% efficiency scores.</p>
                      </div>
                    </div>
                  </div>

                  {/* Pre-launch audits checklist */}
                  <div className="apple-glass bg-[#05050f]/80 p-4 rounded-3xl border border-white/5 text-left">
                    <h3 className="text-[9.5px] font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-2">
                      Deployment Checklist
                    </h3>
                    <div className="flex flex-col gap-2.5 text-[9px] text-slate-300">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={13} className="text-accent-emerald shrink-0" />
                        <span>SSL Encryption tunnels verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={13} className="text-accent-emerald shrink-0" />
                        <span>Mock database records seeded</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={13} className="text-accent-emerald shrink-0" />
                        <span>Auth routers handshake checked</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={13} className="text-accent-emerald shrink-0" />
                        <span>Rate limits verification active</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Central operating system control marquee warning ticker */}
              <div className="w-full bg-[#05050a] border border-white/5 py-2.5 px-4 rounded-xl flex items-center gap-3 overflow-hidden text-[9px] font-mono text-slate-500 uppercase mt-4 select-none relative">
                <span className="text-accent-cyan font-bold block shrink-0">OS MARQUEE LEDGER:</span>
                <div className="marquee-content flex gap-8 whitespace-nowrap animate-pulse">
                  <span>● MAIN REPLICATION TUNNELS RUNNING STABLE</span>
                  <span>● ALL PWA SERVICE WORKERS CACHES SYNCHRONIZED</span>
                  <span>● ENTERPRISE CREDENTIALS AUDIT VERIFICATION INITIATED</span>
                </div>
              </div>

            </div>
          </main>
        </motion.div>
      )}

      {/* Dynamic Toast feedback panel */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-black/90 border border-white/10 rounded-xl text-[9px] font-mono font-bold text-accent-cyan shadow-xl select-none"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
