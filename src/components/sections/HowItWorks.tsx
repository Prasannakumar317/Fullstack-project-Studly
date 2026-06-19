"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PlusCircle, Search, Map, Compass, Users, Sparkles, Rocket } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface Step {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  glow: "blue" | "purple" | "cyan" | "emerald";
}

const steps: Step[] = [
  {
    id: 1,
    title: "Create Startup Profile",
    subtitle: "STEP 01 — THE GENESIS",
    desc: "Define your core hypothesis, industry sector, target audience, and current capital requirements in seconds.",
    icon: PlusCircle,
    glow: "blue",
  },
  {
    id: 2,
    title: "AI Validation Audit",
    subtitle: "STEP 02 — THE VERDICT",
    desc: "The validation engine cross-references search volume, patent databases, and VC allocations to grade market feasibility.",
    icon: Search,
    glow: "cyan",
  },
  {
    id: 3,
    title: "Dynamic Roadmap Creation",
    subtitle: "STEP 03 — THE PROTOCOL",
    desc: "AI builds a localized execution plan mapping out legal checks, product milestones, and hiring paths.",
    icon: Map,
    glow: "purple",
  },
  {
    id: 4,
    title: "Funding Navigator matching",
    subtitle: "STEP 04 — THE CAPITAL",
    desc: "Locate active equity/non-dilutive grants, pre-seed accelerators, and early-stage capital matches instantly.",
    icon: Compass,
    glow: "emerald",
  },
  {
    id: 5,
    title: "Mentor Consultations",
    subtitle: "STEP 05 — THE GUIDANCE",
    desc: "Match with exited operators and tech leads vetted for sector expertise to avoid costly execution mistakes.",
    icon: Users,
    glow: "cyan",
  },
  {
    id: 6,
    title: "Investor Match & SAFE Closing",
    subtitle: "STEP 06 — THE CLOSE",
    desc: "Create warm intro links, share secure documents, and sign standard SAFE financing agreements inside the app.",
    icon: Sparkles,
    glow: "purple",
  },
  {
    id: 7,
    title: "Global Scale & Launch",
    subtitle: "STEP 07 — THE ASCENT",
    desc: "Deploy public profiles, register in partner syndicates, and track operational metrics on a unified dashboard.",
    icon: Rocket,
    glow: "emerald",
  },
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track vertical scroll progress relative to the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Map progress to line fill scale
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" ref={containerRef} className="relative py-28 bg-[#030307] z-10 overflow-hidden">
      
      {/* Top Background glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-purple">
            The Blueprint
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mt-4 text-white">
            From Idea to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan text-glow-purple">
              Market Leader
            </span>
          </h2>
          <p className="text-slate-400 mt-5 text-base md:text-lg">
            A structured, node-driven growth pipeline that minimizes startup failure rates through active intelligence.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto mt-20">
          
          {/* Central Line Background */}
          <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-0.5 bg-white/5 -translate-x-[1px]" />
          
          {/* Central Line Glowing Fill */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan origin-top -translate-x-[1px]"
          />

          {/* Steps */}
          <div className="flex flex-col gap-20">
            {steps.map((step, index) => {
              const IconComp = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline central node dot */}
                  <div className="absolute left-[30px] md:left-1/2 w-8 h-8 rounded-full bg-[#030307] border-2 border-white/10 flex items-center justify-center -translate-x-1/2 z-20 shadow-2xl transition-all duration-500 hover:border-accent-purple group">
                    <motion.div
                      className={`w-3.5 h-3.5 rounded-full ${
                        step.glow === "blue"
                          ? "bg-accent-blue"
                          : step.glow === "cyan"
                          ? "bg-accent-cyan"
                          : step.glow === "purple"
                          ? "bg-accent-purple"
                          : "bg-accent-emerald"
                      }`}
                      whileInView={{ scale: [1, 1.2, 1] }}
                      viewport={{ once: false, margin: "-100px" }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    />
                  </div>

                  {/* Card wrapper */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-150px" }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <GlassCard
                        glowColor={step.glow}
                        className="bg-[#08080f]/50 border-white/5 p-6 md:p-8 hover:-translate-y-1"
                      >
                        <div className="flex flex-col gap-3">
                          <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                            {step.subtitle}
                          </span>
                          
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-300">
                              <IconComp size={16} />
                            </div>
                            <h3 className="text-lg font-bold text-white">
                              {step.title}
                            </h3>
                          </div>

                          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </GlassCard>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
