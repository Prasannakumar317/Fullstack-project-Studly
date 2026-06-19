"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Sparkles,
  User,
  Compass,
  Rocket,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Check,
  Upload,
  Globe,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import BlueprintBackground from "@/components/effects/BlueprintBackground";

const goalsList = [
  "Validate Idea",
  "Build MVP",
  "Raise Funding",
  "Find Mentors",
  "Find Investors",
  "Grow Startup",
];

const interestsList = [
  "Artificial Intelligence",
  "FinTech",
  "SaaS & Enterprise",
  "Web3 & Blockchain",
  "HealthTech",
  "CleanTech",
  "Hardware & IoT",
  "B2C Consumer",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initializingText, setInitializingText] = useState("Creating workspace...");

  // Form States
  const [role, setRole] = useState<"Founder" | "Mentor" | "Investor">("Founder");
  
  const [profile, setProfile] = useState({
    name: "",
    country: "",
    state: "",
    city: "",
    phone: "",
    linkedin: "",
    website: "",
    bio: "",
  });

  const [startup, setStartup] = useState({
    name: "",
    tagline: "",
    industry: "AI/ML",
    stage: "Pre-Seed",
    problemStatement: "",
    solution: "",
    targetAudience: "",
    businessModel: "B2B SaaS",
    revenueModel: "Subscription",
    countryOfOperation: "",
    website: "",
    teamSize: "1-5",
  });

  const [goals, setGoals] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  // Step 6: Workspace Initialization sequencing
  useEffect(() => {
    if (step === 6) {
      const sequences = [
        { text: "Creating founder workspace...", time: 1000 },
        { text: "Preparing analytics dashboard...", time: 2000 },
        { text: "Loading AI copilot context...", time: 3000 },
        { text: "Generating custom roadmaps...", time: 4000 },
        { text: "Connecting startup ecosystem nodes...", time: 5000 },
      ];

      sequences.forEach((seq) => {
        setTimeout(() => {
          setInitializingText(seq.text);
        }, seq.time);
      });

      // Complete initialization and move to final step
      const timer = setTimeout(() => {
        setStep(7);
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleNext = () => {
    if (step === 2 && role !== "Founder") {
      // If role is Mentor or Investor, skip Step 4 (Startup Info) and jump directly to Preferences
      setStep(5);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (step === 5 && role !== "Founder") {
      setStep(2);
    } else {
      setStep((prev) => Math.max(1, prev - 1));
    }
  };

  const toggleGoal = (goal: string) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSaveAndInitialize = async () => {
    setLoading(true);
    try {
      await fetch("/api/onboarding/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          profile,
          startup: role === "Founder" ? startup : null,
          preferences: {
            primaryGoals: goals,
            interests,
            preferredIndustries: interests,
            notificationsEnabled: notifications,
            language,
          },
          currentStep: 6,
          isCompleted: true,
        }),
      });

      // Jump to step 6 for loading animations
      setStep(6);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Slide transition variants for steps
  const stepVariants: Variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } },
  };

  return (
    <main className="min-h-screen bg-transparent text-white flex flex-col items-center justify-center p-6 relative overflow-hidden blueprint-grid-pattern">
      {/* Blueprint Grid Canvas Backdrop */}
      <BlueprintBackground />

      {/* Cybernetic sweep overlay */}
      <div className="scanner-overlay" />

      {/* Floating AI Guide Companion Orb */}
      <div className="hidden xl:flex flex-col items-center gap-3 absolute left-12 top-1/2 -translate-y-1/2 select-none pointer-events-none">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan animate-morph flex items-center justify-center shadow-[0_0_35px_rgba(168,85,247,0.35)]">
          <Sparkles size={24} className="text-black animate-pulse" />
        </div>
        <div className="apple-glass p-3.5 text-[9px] font-bold text-slate-400 w-40 text-center tracking-wide leading-relaxed bg-black/25">
          AI ASSISTANT: <span className="text-white mt-1 block">"Blueprint configuration system active."</span>
        </div>
      </div>

      {/* Progress Line Bar (Not visible in loading step 6 or step 7) */}
      {step < 6 && (
        <div className="w-full max-w-2xl mb-12 flex flex-col gap-3">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold uppercase tracking-widest">
            <span>Progress Setup</span>
            <span className="text-accent-blue">Step {step} of 5</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex gap-0.5 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-accent-blue to-accent-purple transition-all duration-500"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Steps Wrapper */}
      <div className="w-full max-w-3xl relative min-h-[500px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: WELCOME SCREEN */}
          {step === 1 && (
            <motion.div key="step-1" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="blue" interactive={false} className="p-8 md:p-12 text-center bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                  <Sparkles size={32} className="text-black" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold text-white tracking-tight leading-normal">
                    Welcome to STUDLYF
                  </h1>
                  <p className="text-sm text-slate-400 mt-3 max-w-md mx-auto leading-relaxed">
                    Let's configure your startup ecosystem workspace. Setup takes approximately 2 minutes.
                  </p>
                </div>
                <div className="flex gap-4 w-full sm:w-auto mt-6">
                  <MagneticButton variant="glow" size="lg" className="flex-1 sm:flex-initial" onClick={handleNext}>
                    Start Setup <ChevronRight size={16} />
                  </MagneticButton>
                  <MagneticButton variant="glass" size="lg" className="flex-1 sm:flex-initial" onClick={() => setStep(7)}>
                    Skip for Now
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 2: ROLE SELECTION */}
          {step === 2 && (
            <motion.div key="step-2" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="purple" interactive={false} className="p-8 md:p-10 bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-extrabold text-white">Choose Your Workspace Role</h2>
                  <p className="text-xs text-slate-400 mt-2">Roles customize matching dashboards and parameters.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Founder */}
                  <div
                    onClick={() => setRole("Founder")}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-4 text-left relative overflow-hidden group ${
                      role === "Founder"
                        ? "bg-accent-blue/10 border-accent-blue/40 shadow-lg"
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${role === "Founder" ? "bg-accent-blue text-black" : "bg-white/5 text-slate-300"}`}>
                      <Rocket size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Founder</h3>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Validate concepts, track grants, and query VCs.</p>
                    </div>
                    {role === "Founder" && <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent-blue" />}
                  </div>

                  {/* Mentor */}
                  <div
                    onClick={() => setRole("Mentor")}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-4 text-left relative overflow-hidden group ${
                      role === "Mentor"
                        ? "bg-accent-purple/10 border-accent-purple/40 shadow-lg"
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${role === "Mentor" ? "bg-accent-purple text-white" : "bg-white/5 text-slate-300"}`}>
                      <User size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Mentor</h3>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Advise early projects, guide checks, and share resources.</p>
                    </div>
                    {role === "Mentor" && <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent-purple" />}
                  </div>

                  {/* Investor */}
                  <div
                    onClick={() => setRole("Investor")}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-4 text-left relative overflow-hidden group ${
                      role === "Investor"
                        ? "bg-accent-cyan/10 border-accent-cyan/40 shadow-lg"
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${role === "Investor" ? "bg-accent-cyan text-black" : "bg-white/5 text-slate-300"}`}>
                      <Compass size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Investor</h3>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Map startup profiles, sign SAFEs, and track allocations.</p>
                    </div>
                    {role === "Investor" && <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent-cyan" />}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/5">
                  <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2.5">
                    <ChevronLeft size={16} /> Back
                  </MagneticButton>
                  <MagneticButton variant="glow" onClick={handleNext} className="text-xs font-bold px-5 py-2.5">
                    Continue <ChevronRight size={16} />
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 3: BASIC PROFILE */}
          {step === 3 && (
            <motion.div key="step-3" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="blue" interactive={false} className="p-8 md:p-10 bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-extrabold text-white">Create Profile Identity</h2>
                  <p className="text-xs text-slate-400 mt-2">Setup your basic bio information.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left: Input details */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                      <input
                        type="text"
                        required
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Country</label>
                        <input
                          type="text"
                          required
                          value={profile.country}
                          onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                          placeholder="United States"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">City</label>
                        <input
                          type="text"
                          required
                          value={profile.city}
                          onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                          placeholder="San Francisco"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          placeholder="+1 (555) 019-2834"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">LinkedIn Profile</label>
                        <input
                          type="text"
                          required
                          value={profile.linkedin}
                          onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                          placeholder="linkedin.com/in/username"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bio / Slogan</label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        placeholder="Ex-founder building AI infrastructure. Vetted expert."
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-blue/50 resize-none"
                      />
                    </div>
                  </div>

                  {/* Right: Live Identity Card Preview */}
                  <div className="md:col-span-5 flex flex-col justify-center items-center">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Live ID Preview</span>
                    <GlassCard glowColor="blue" interactive={false} className="w-full p-5 bg-white/[0.02] border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple flex items-center justify-center text-white font-bold text-lg">
                          {profile.name ? profile.name.charAt(0) : "S"}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white truncate max-w-[140px]">{profile.name || "Sarah Jenkins"}</h4>
                          <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-accent-blue/15 text-accent-blue border border-accent-blue/20 mt-1 inline-block">
                            {role}
                          </span>
                        </div>
                      </div>
                      <div className="h-px bg-white/5 my-4" />
                      <div className="flex flex-col gap-1 text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={10} className="text-slate-500" /> {profile.city || "San Francisco"}, {profile.country || "USA"}
                        </div>
                        <div className="truncate max-w-[190px] mt-2 italic text-slate-500 leading-normal">
                          "{profile.bio || "Provide bio summary"}"
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/5">
                  <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2.5">
                    <ChevronLeft size={16} /> Back
                  </MagneticButton>
                  <MagneticButton
                    variant="glow"
                    onClick={handleNext}
                    disabled={!profile.name || !profile.country || !profile.city}
                    className="text-xs font-bold px-5 py-2.5 disabled:opacity-50"
                  >
                    Continue <ChevronRight size={16} />
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 4: FOUNDER STARTUP INFORMATION */}
          {step === 4 && (
            <motion.div key="step-4" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="purple" interactive={false} className="p-8 md:p-10 bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-extrabold text-white">Startup Information</h2>
                  <p className="text-xs text-slate-400 mt-2">This configuration drives validation scores and VC matching channels.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Startup Name</label>
                    <input
                      type="text"
                      required
                      value={startup.name}
                      onChange={(e) => setStartup({ ...startup, name: e.target.value })}
                      placeholder="Vektor AI"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-purple/50"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Startup Tagline</label>
                    <input
                      type="text"
                      required
                      value={startup.tagline}
                      onChange={(e) => setStartup({ ...startup, tagline: e.target.value })}
                      placeholder="Autonomous compliance for fintech frameworks."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-purple/50"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Industry Verticals</label>
                    <select
                      value={startup.industry}
                      onChange={(e) => setStartup({ ...startup, industry: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b14] border border-white/5 text-sm text-slate-300 focus:outline-none focus:border-accent-purple/50"
                    >
                      <option value="AI/ML">AI / Machine Learning</option>
                      <option value="Fintech">Fintech Compliance</option>
                      <option value="BioTech">Bio & HealthTech</option>
                      <option value="SaaS">B2B SaaS / Enterprise</option>
                      <option value="Web3">Web3 Infrastructure</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Stage</label>
                    <select
                      value={startup.stage}
                      onChange={(e) => setStartup({ ...startup, stage: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b14] border border-white/5 text-sm text-slate-300 focus:outline-none focus:border-accent-purple/50"
                    >
                      <option value="Pre-Seed">Pre-Seed / Ideation</option>
                      <option value="MVP">MVP / Seed Stage</option>
                      <option value="Early Traction">Early Traction / Scale</option>
                      <option value="Series-A">Series-A growth</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Problem Statement</label>
                    <textarea
                      required
                      value={startup.problemStatement}
                      onChange={(e) => setStartup({ ...startup, problemStatement: e.target.value })}
                      placeholder="Early fintechs spend over $30k/mo on legal auditing and regulatory compliance check loops."
                      rows={2}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-purple/50 resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Solution Description</label>
                    <textarea
                      required
                      value={startup.solution}
                      onChange={(e) => setStartup({ ...startup, solution: e.target.value })}
                      placeholder="An AI compliance agent that continuously audits codebase logic, matching API requests against banking regulations."
                      rows={2}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-accent-purple/50 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 md:col-span-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Team Size</label>
                      <select
                        value={startup.teamSize}
                        onChange={(e) => setStartup({ ...startup, teamSize: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b14] border border-white/5 text-sm text-slate-300 focus:outline-none focus:border-accent-purple/50"
                      >
                        <option value="1-5">1-5 Employees</option>
                        <option value="6-20">6-20 Employees</option>
                        <option value="21-50">21-50 Employees</option>
                        <option value="50+">50+ Scaling</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logo Upload (Simulated)</label>
                      <div className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm text-slate-500 flex items-center justify-between cursor-pointer hover:bg-white/10 transition-colors">
                        <span className="flex items-center gap-2">
                          <Upload size={14} /> upload_logo.png
                        </span>
                        <Check size={14} className="text-accent-emerald" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/5">
                  <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2.5">
                    <ChevronLeft size={16} /> Back
                  </MagneticButton>
                  <MagneticButton
                    variant="glow"
                    onClick={handleNext}
                    disabled={!startup.name || !startup.tagline || !startup.problemStatement}
                    className="text-xs font-bold px-5 py-2.5 disabled:opacity-50"
                  >
                    Continue <ChevronRight size={16} />
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 5: AI PERSONALIZATION */}
          {step === 5 && (
            <motion.div key="step-5" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="cyan" interactive={false} className="p-8 md:p-10 bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-extrabold text-white">AI Personalization</h2>
                  <p className="text-xs text-slate-400 mt-2">Configure target milestones and notification priorities.</p>
                </div>

                <div className="flex flex-col gap-6 text-left">
                  
                  {/* Goals Checklist */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">What are your primary workspace goals?</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {goalsList.map((g) => {
                        const isSelected = goals.includes(g);
                        return (
                          <button
                            key={g}
                            onClick={() => toggleGoal(g)}
                            className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-accent-cyan/15 border-accent-cyan/40 text-white shadow-lg"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interests Checklist */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select preferred sectors of interest</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {interestsList.map((i) => {
                        const isSelected = interests.includes(i);
                        return (
                          <button
                            key={i}
                            onClick={() => toggleInterest(i)}
                            className={`p-2.5 rounded-xl border text-[11px] font-semibold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-accent-blue/15 border-accent-blue/40 text-white shadow-lg"
                                : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
                            }`}
                          >
                            {i}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Secondary settings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/5 pt-6 mt-2">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                        <Bell size={14} className="text-accent-cyan" /> Push Notifications
                      </span>
                      <input
                        type="checkbox"
                        checked={notifications}
                        onChange={(e) => setNotifications(e.target.checked)}
                        className="rounded border-white/10 bg-white/5 text-accent-cyan focus:ring-accent-cyan"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                        <Globe size={14} className="text-accent-cyan" /> Workspace Language
                      </span>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-[#0b0b14] border-0 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="English">English (US)</option>
                        <option value="Spanish">Spanish</option>
                        <option value="German">German</option>
                        <option value="French">French</option>
                      </select>
                    </div>
                  </div>

                </div>

                <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/5">
                  <MagneticButton variant="glass" onClick={handleBack} className="text-xs font-bold px-5 py-2.5">
                    <ChevronLeft size={16} /> Back
                  </MagneticButton>
                  <MagneticButton variant="glow" onClick={handleSaveAndInitialize} className="text-xs font-bold px-5 py-2.5">
                    Initialize Workspace <ChevronRight size={16} />
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 6: WORKSPACE INITIALIZATION STREAM (LOADER) */}
          {step === 6 && (
            <motion.div key="step-6" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="purple" interactive={false} className="p-8 md:p-12 text-center bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl flex flex-col items-center gap-8 min-h-[380px] justify-center">
                
                {/* Loader animation */}
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <span className="absolute w-full h-full rounded-full border-4 border-accent-blue/10 border-t-accent-blue animate-spin" />
                  <span className="absolute w-16 h-16 rounded-full border-4 border-accent-purple/10 border-t-accent-purple animate-spin [animation-duration:1.5s]" />
                  <span className="absolute w-10 h-10 rounded-full border-4 border-accent-cyan/10 border-t-accent-cyan animate-spin [animation-duration:0.8s]" />
                  <Sparkles className="w-5 h-5 text-white animate-pulse" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    Compiling Environment Systems
                  </h3>
                  {/* Streaming loading text */}
                  <motion.div
                    key={initializingText}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-slate-500 font-mono tracking-widest h-4"
                  >
                    {initializingText}
                  </motion.div>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 7: COMPLETION SCREEN SUMMARY */}
          {step === 7 && (
            <motion.div key="step-7" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="w-full">
              <GlassCard glowColor="emerald" interactive={false} className="p-8 md:p-12 text-center bg-[#08080f]/75 border-white/5 shadow-2xl rounded-2xl flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-accent-emerald/10 border border-accent-emerald/20 flex items-center justify-center text-accent-emerald shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                  <CheckCircle2 size={36} />
                </div>

                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    Your Workspace is Provisioned.
                  </h1>
                  <p className="text-xs text-slate-400 mt-2">Onboarding checklist completed. Summary profile metrics verified.</p>
                </div>

                {/* Dashboard Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-6 text-left">
                  
                  {/* Profile Summary */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Ident Profile</span>
                    <h4 className="text-sm font-bold text-white mt-1.5 truncate">{profile.name || "Sarah Jenkins"}</h4>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-accent-blue/15 text-accent-blue border border-accent-blue/20 mt-1 inline-block">
                      {role}
                    </span>
                  </div>

                  {/* Startup Summary */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Startup parameters</span>
                    <h4 className="text-sm font-bold text-white mt-1.5 truncate">{role === "Founder" && startup.name ? startup.name : "N/A"}</h4>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-accent-purple/15 text-accent-purple border border-accent-purple/20 mt-1 inline-block">
                      {role === "Founder" ? startup.stage : "Mentor/Investor"}
                    </span>
                  </div>

                  {/* Goals summary */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Active Milestones</span>
                    <h4 className="text-sm font-bold text-white mt-1.5 truncate">
                      {goals.length > 0 ? goals[0] : "Explore Platform"}
                    </h4>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20 mt-1 inline-block">
                      {goals.length} Selected
                    </span>
                  </div>
                </div>

                {/* Next Steps CTA */}
                <div className="flex gap-4 w-full sm:w-auto mt-8">
                  <MagneticButton
                    variant="primary"
                    size="lg"
                    className="flex-1 sm:flex-initial"
                    onClick={() => router.push("/dashboard")}
                  >
                    Go to Dashboard <ChevronRight size={16} />
                  </MagneticButton>
                  <MagneticButton
                    variant="glass"
                    size="lg"
                    className="flex-1 sm:flex-initial"
                    onClick={() => router.push("/#features")}
                  >
                    Explore Features
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
