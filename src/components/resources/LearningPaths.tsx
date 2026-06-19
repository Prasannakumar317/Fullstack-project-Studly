"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Rocket, Search, Target, Coins, Users, CheckCircle, 
  Circle, ChevronRight, Award, Compass, Sparkles, HelpCircle 
} from "lucide-react";

export interface LearningStep {
  id: string;
  title: string;
  desc: string;
  timeEstimate: string;
}

export interface Pathway {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  colorClass: string;
  glowClass: string;
  steps: LearningStep[];
}

const PATHWAYS_DATA: Pathway[] = [
  {
    id: "path_val",
    name: "Startup Validation",
    desc: "Rigorous customer discovery and market hypotheses mapping.",
    colorClass: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
    glowClass: "glass-panel-glow-cyan",
    icon: <Search size={16} className="text-accent-cyan" />,
    steps: [
      { id: "val_s1", title: "Formulate Core Hypotheses", desc: "List your assumptions about the target customer persona, their primary pain point, and your value proposition.", timeEstimate: "1-2 days" },
      { id: "val_s2", title: "Develop Problem Interview Scripts", desc: "Create non-leading interview questions following the Mom Test framework to test actual behaviors.", timeEstimate: "1 day" },
      { id: "val_s3", title: "Conduct 15 Customer Interviews", desc: "Speak directly with target users to document qualitative signals and validate problem intensity.", timeEstimate: "5-7 days" },
      { id: "val_s4", title: "Analyze Feedback Matrix", desc: "Map interview insights to a pain-level matrix to identify patterns and refine the core feature set.", timeEstimate: "2 days" },
      { id: "val_s5", title: "Verify Problem Urgency Score", desc: "Calculate validation score: Do users actively seek and pay for manual/jury-rigged workarounds today?", timeEstimate: "1 day" }
    ]
  },
  {
    id: "path_mvp",
    name: "MVP Architecture",
    desc: "Define core functionality, prototype quickly, and build V1.",
    colorClass: "text-accent-purple border-accent-purple/20 bg-accent-purple/5",
    glowClass: "glass-panel-glow-purple",
    icon: <Rocket size={16} className="text-accent-purple" />,
    steps: [
      { id: "mvp_s1", title: "Outline Essential Core Features", desc: "Identify the absolute single feature that delivers the core value proposition. Cut all nice-to-haves.", timeEstimate: "2 days" },
      { id: "mvp_s2", title: "Design Figma UI Wireframes", desc: "Create high-fidelity screens focusing strictly on core workflows and interactive landing validation.", timeEstimate: "3-5 days" },
      { id: "mvp_s3", title: "Set Up Tech Stack & Database", desc: "Initialize database schema, deployment pipelines, and authentication wrappers for scaling.", timeEstimate: "2-3 days" },
      { id: "mvp_s4", title: "Build Core Workflows", desc: "Develop the front-to-back integration, focusing on speed and usability rather than edge cases.", timeEstimate: "10-14 days" },
      { id: "mvp_s5", title: "Conduct Initial QA & Beta Launch", desc: "Test the build for critical user bugs and release a secure sandbox workspace to your early waiting list.", timeEstimate: "2 days" }
    ]
  },
  {
    id: "path_gtm",
    name: "Go-To-Market (GTM)",
    desc: "Establish outreach pipelines and scale from 0 to 10 customers.",
    colorClass: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
    glowClass: "glass-panel-glow-cyan",
    icon: <Target size={16} className="text-accent-cyan" />,
    steps: [
      { id: "gtm_s1", title: "Define Ideal Customer Profiles (ICP)", desc: "Build detailed templates of your buyer personas including job titles, budget authorities, and channels.", timeEstimate: "1 day" },
      { id: "gtm_s2", title: "Set Up Cold Outreach Funnels", desc: "Install email verification protocols, domains, and CRM sequence loops to initiate warm conversations.", timeEstimate: "3 days" },
      { id: "gtm_s3", title: "Launch Optimized Landing Page V1", desc: "Publish a high-converting website featuring a clear headline, video walkthrough, and email collection box.", timeEstimate: "2 days" },
      { id: "gtm_s4", title: "Publish 3 High-Value Playbooks", desc: "Produce guides detailing solutions to customer pain points to drive inbound authority and SEO rank.", timeEstimate: "5 days" },
      { id: "gtm_s5", title: "Secure First 5 Beta Users", desc: "Onboard users manually, schedule continuous sync reviews, and optimize conversion triggers.", timeEstimate: "7-10 days" }
    ]
  },
  {
    id: "path_fund",
    name: "Fundraising Readiness",
    desc: "SAFE terms, financial modeling, and target investor vetting.",
    colorClass: "text-accent-emerald border-accent-emerald/20 bg-accent-emerald/5",
    glowClass: "glass-panel-glow-emerald",
    icon: <Coins size={16} className="text-accent-emerald" />,
    steps: [
      { id: "fund_s1", title: "Draft 10-Slide Pitch Deck", desc: "Prepare structural slides covering problem, solution, market size, business model, team, and ask.", timeEstimate: "4-6 days" },
      { id: "fund_s2", title: "Calculate 3-Year Financial Model", desc: "Model revenue projections, customer acquisition cost benchmarks, and runway scenarios in Excel.", timeEstimate: "3 days" },
      { id: "fund_s3", title: "Research 50 Target VCs & Angels", desc: "Build a CRM list detailing check sizes, sector alignment, past investments, and mutual connections.", timeEstimate: "5 days" },
      { id: "fund_s4", title: "Initiate Warm Outreach Campaign", desc: "Request warm introductions from mentors and draft concise cold email teasers for angels.", timeEstimate: "7-14 days" },
      { id: "fund_s5", title: "Assemble Investor Diligence Room", desc: "Store incorporation articles, IP assignments, cap table formulas, and user metrics in a clean shared folder.", timeEstimate: "2 days" }
    ]
  },
  {
    id: "path_scale",
    name: "Scaling & Core Hiring",
    desc: "Process standardization, cloud architecture, and hiring funnel.",
    colorClass: "text-accent-purple border-accent-purple/20 bg-accent-purple/5",
    glowClass: "glass-panel-glow-purple",
    icon: <Users size={16} className="text-accent-purple" />,
    steps: [
      { id: "scale_s1", title: "Draft Core Engineer Job Spec", desc: "Define structural skills, equity incentives, scaling expectations, and write clean screening guides.", timeEstimate: "1 day" },
      { id: "scale_s2", title: "Build Candidate Sourcing Funnels", desc: "Leverage specialist communities, startup job boards, and outbound filters to screen qualified applications.", timeEstimate: "5 days" },
      { id: "scale_s3", title: "Create Support Playbook Handbooks", desc: "Document common customer issues, troubleshooting guides, and response templates to automate triage.", timeEstimate: "3 days" },
      { id: "scale_s4", title: "Optimize Cloud Infrastructure", desc: "Establish container clusters, autoscaling policies, database failover replica routes, and server monitors.", timeEstimate: "3 days" },
      { id: "scale_s5", title: "Form Advisor & Governance Board", desc: "Onboard strategic industry advisors, draft stock options agreements, and schedule monthly checkins.", timeEstimate: "7 days" }
    ]
  }
];

export default function LearningPaths() {
  const [selectedPathId, setSelectedPathId] = useState<string>("path_val");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const activePathway = PATHWAYS_DATA.find(p => p.id === selectedPathId) || PATHWAYS_DATA[0];

  const toggleStep = (stepId: string) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const getPathProgress = (pathway: Pathway) => {
    const total = pathway.steps.length;
    const completed = pathway.steps.filter(s => completedSteps.includes(s.id)).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, pct };
  };

  const activeProgress = getPathProgress(activePathway);

  return (
    <div className="w-full flex flex-col gap-6 text-left pointer-events-auto">
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div>
          <h3 className="text-xs font-black font-mono text-white uppercase tracking-widest flex items-center gap-1.5">
            <Compass size={13} className="text-accent-cyan" />
            Learning Pathways Console
          </h3>
          <p className="text-[9.5px] text-slate-500 font-mono mt-1">
            Structured roadmap timelines with interactive milestones.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl">
          <Sparkles size={11} className="text-accent-cyan animate-pulse" />
          <span className="text-[8.5px] font-mono text-slate-400 font-bold uppercase">
            Progress Sync Active
          </span>
        </div>
      </div>

      {/* Pathway Quick Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        {PATHWAYS_DATA.map((path) => {
          const isSelected = path.id === selectedPathId;
          const prog = getPathProgress(path);
          
          return (
            <button
              key={path.id}
              onClick={() => setSelectedPathId(path.id)}
              className={`apple-glass p-3 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative group cursor-pointer ${
                isSelected 
                  ? "bg-[#0c0c22]/85 border-white/20 shadow-[0_0_20px_rgba(99,102,241,0.15)]" 
                  : "bg-[#070712]/50 border-white/5 hover:border-white/10"
              }`}
            >
              {/* Progress Radial Overlay */}
              <div className="flex items-start justify-between mb-3 w-full">
                <div className={`p-1.5 rounded-lg border ${path.colorClass}`}>
                  {path.icon}
                </div>
                
                {/* SVG Progress Ring */}
                <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8 transform -rotate-90">
                    <circle 
                      cx="16" 
                      cy="16" 
                      r="12" 
                      className="stroke-white/5" 
                      strokeWidth="2" 
                      fill="transparent" 
                    />
                    <circle 
                      cx="16" 
                      cy="16" 
                      r="12" 
                      className={`${
                        path.id === "path_val" || path.id === "path_gtm" ? "stroke-accent-cyan" :
                        path.id === "path_fund" ? "stroke-accent-emerald" : "stroke-accent-purple"
                      } transition-all duration-500`}
                      strokeWidth="2.5" 
                      fill="transparent"
                      strokeDasharray={75.4}
                      strokeDashoffset={75.4 - (75.4 * prog.pct) / 100}
                    />
                  </svg>
                  <span className="absolute text-[8px] font-mono font-bold text-white">
                    {prog.pct}%
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-black font-mono uppercase tracking-wider text-white truncate group-hover:text-accent-cyan transition-colors">
                  {path.name}
                </h4>
                <p className="text-[8px] text-slate-500 font-mono mt-1 line-clamp-2 leading-relaxed">
                  {path.desc}
                </p>
              </div>

              {/* Bottom active state indicator glow */}
              {isSelected && (
                <motion.div 
                  layoutId="activePathGlow"
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-right from-accent-cyan to-accent-purple blur-[1px]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Selected Path Roadmap */}
      <div className="apple-glass bg-[#080816]/75 border border-white/5 rounded-3xl p-6 relative overflow-hidden">
        <div className="scanner-overlay" />
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 blueprint-grid-pattern opacity-[0.03] pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-white/5 pb-4 relative z-10">
          <div>
            <span className="text-[7.5px] font-mono uppercase font-bold text-slate-500 tracking-widest block mb-0.5">
              CURRENT FOCUS PATHWAY
            </span>
            <h3 className="text-sm font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
              {activePathway.icon}
              {activePathway.name}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">Timeline Progress</span>
              <span className="text-white font-mono text-[10px] font-bold">
                {activeProgress.completed} of {activeProgress.total} Steps Completed ({activeProgress.pct}%)
              </span>
            </div>
            <div className="w-24 h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 shrink-0">
              <motion.div 
                className={`h-full ${
                  activePathway.id === "path_val" || activePathway.id === "path_gtm" ? "bg-accent-cyan" :
                  activePathway.id === "path_fund" ? "bg-accent-emerald" : "bg-accent-purple"
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${activeProgress.pct}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Step List Timeline */}
        <div className="relative z-10 flex flex-col gap-4">
          {/* Vertical connecting line */}
          <div className="absolute left-[13px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-white/10 via-white/5 to-transparent pointer-events-none" />

          {activePathway.steps.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.id);
            const isNextStep = idx === activePathway.steps.findIndex(s => !completedSteps.includes(s.id));
            
            return (
              <div 
                key={step.id}
                onClick={() => toggleStep(step.id)}
                className={`flex gap-4 p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer group select-none ${
                  isCompleted 
                    ? "bg-white/[0.02] border-white/5 opacity-65 hover:opacity-85" 
                    : isNextStep 
                      ? "bg-[#090918]/90 border-white/15 shadow-[0_0_15px_rgba(99,102,241,0.06)] hover:border-white/20" 
                      : "bg-[#06060f]/40 border-white/5 hover:border-white/10"
                }`}
              >
                {/* Visual Step Node */}
                <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                  {isCompleted ? (
                    <motion.div 
                      initial={{ scale: 0.7 }}
                      animate={{ scale: 1 }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                        activePathway.id === "path_val" || activePathway.id === "path_gtm" ? "bg-accent-cyan/10 border-accent-cyan" :
                        activePathway.id === "path_fund" ? "bg-accent-emerald/10 border-accent-emerald" : "bg-accent-purple/10 border-accent-purple"
                      }`}
                    >
                      <CheckCircle 
                        size={14} 
                        className={
                          activePathway.id === "path_val" || activePathway.id === "path_gtm" ? "text-accent-cyan" :
                          activePathway.id === "path_fund" ? "text-accent-emerald" : "text-accent-purple"
                        } 
                      />
                    </motion.div>
                  ) : (
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                      isNextStep 
                        ? "border-accent-cyan/40 bg-accent-cyan/5 group-hover:border-accent-cyan" 
                        : "border-white/10 bg-white/5 group-hover:border-white/20"
                    }`}>
                      <Circle size={12} className="text-slate-600 group-hover:text-slate-400" />
                    </div>
                  )}

                  {/* Visual Glow for Active Next Step */}
                  {isNextStep && (
                    <span className="absolute -inset-0.5 rounded-full bg-accent-cyan/20 blur-[3px] animate-pulse pointer-events-none" />
                  )}
                </div>

                {/* Step Metadata */}
                <div className="flex-1 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                  <div>
                    <h4 className={`text-[10.5px] font-black font-mono uppercase tracking-wider transition-colors ${
                      isCompleted 
                        ? "text-slate-500 line-through" 
                        : "text-white group-hover:text-accent-cyan"
                    }`}>
                      {idx + 1}. {step.title}
                    </h4>
                    <p className={`text-[9.5px] font-mono mt-1 leading-relaxed ${
                      isCompleted ? "text-slate-600" : "text-slate-400"
                    }`}>
                      {step.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 bg-white/5 px-2 py-0.5 rounded border border-white/5 self-end md:self-center">
                    <span className="text-[8px] font-mono text-slate-500 uppercase font-black">Est:</span>
                    <span className="text-[8px] font-mono text-white font-extrabold">{step.timeEstimate}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pathway Completion Reward Modal / Card */}
        {activeProgress.pct === 100 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 border border-accent-emerald/30 bg-accent-emerald/5 p-4 rounded-2xl flex items-center gap-4 relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 bottom-0 opacity-15 translate-x-4 select-none pointer-events-none font-mono font-black text-6xl text-accent-emerald">
              100%
            </div>
            <div className="p-3 bg-accent-emerald/10 border border-accent-emerald/20 rounded-2xl text-accent-emerald shrink-0">
              <Award size={22} className="animate-bounce" />
            </div>
            <div>
              <h4 className="text-[11px] font-black font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                Pathway Fully Mastered
                <Sparkles size={11} className="text-accent-emerald animate-pulse" />
              </h4>
              <p className="text-[9.5px] text-slate-400 font-mono mt-1 leading-relaxed">
                You've completed all stages of the {activePathway.name} track. The AI has uploaded these verified telemetry parameters to your investor profiling records.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
