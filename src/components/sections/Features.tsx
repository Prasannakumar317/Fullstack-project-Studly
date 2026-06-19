"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, Variants } from "framer-motion";
import {
  Sparkles,
  Map,
  Compass,
  Search,
  Users,
  Radio,
  Network,
  BookOpen,
  MessageSquare,
  LayoutDashboard,
  Bell,
  LineChart,
  ArrowRight,
} from "lucide-react";

interface FeatureItem {
  id: number;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  glow: "blue" | "purple" | "cyan" | "emerald";
  gridClass: string;
  badge?: string;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "AI Startup Validation",
    desc: "Scan search signals, global patent databases, and real-time market sizes to validate viability in 30 seconds.",
    icon: Sparkles,
    glow: "cyan",
    gridClass: "lg:col-span-2 lg:row-span-1",
    badge: "Most Used",
  },
  {
    id: 2,
    title: "Founder Roadmap",
    desc: "Generate step-by-step milestones customized for your sector, regulatory challenges, and target runway.",
    icon: Map,
    glow: "purple",
    gridClass: "lg:col-span-1 lg:row-span-2",
  },
  {
    id: 3,
    title: "Funding Navigator",
    desc: "Discover non-dilutive government grants and pre-seed accelerators tailored to your industry vertical.",
    icon: Compass,
    glow: "blue",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 4,
    title: "Investor Discovery",
    desc: "Query active venture databases. Track matching scores and find warm paths via co-founders.",
    icon: Search,
    glow: "emerald",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 5,
    title: "Mentor Discovery",
    desc: "Connect directly with exited founders and subject-matter experts vetted for high-impact advice.",
    icon: Users,
    glow: "cyan",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 6,
    title: "Opportunity Radar",
    desc: "Track fast-growing technology spaces, search queries, and venture capital allocations in real-time.",
    icon: Radio,
    glow: "purple",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 7,
    title: "Relationship Intelligence",
    desc: "Map relationships with angel networks, early customers, and target developers in a visual graph.",
    icon: Network,
    glow: "blue",
    gridClass: "lg:col-span-1 lg:row-span-2",
  },
  {
    id: 8,
    title: "AI Founder Copilot",
    desc: "Receive instant guidance on SAFEs, GTM tactics, pitch drafts, and landing pages from an AI agent trained on YC standards.",
    icon: MessageSquare,
    glow: "cyan",
    gridClass: "lg:col-span-2 lg:row-span-1",
    badge: "New Release",
  },
  {
    id: 9,
    title: "Resource Library",
    desc: "Access standard templates, board decks, GTM templates, and legal folders pre-cleared by SV lawyers.",
    icon: BookOpen,
    glow: "emerald",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 10,
    title: "Startup Dashboard",
    desc: "A singular command center to view milestones, current runway metrics, and grant status feeds.",
    icon: LayoutDashboard,
    glow: "purple",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 11,
    title: "Notifications Hub",
    desc: "Receive alerts for filing deadlines, target investor matches, and upcoming grant applications.",
    icon: Bell,
    glow: "blue",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 12,
    title: "Analytics Portal",
    desc: "Track team velocity, runway projections, and share dynamic profiles with prospective VCs.",
    icon: LineChart,
    glow: "emerald",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

function TiltCard({
  children,
  glow,
  className,
}: {
  children: React.ReactNode;
  glow: "blue" | "purple" | "cyan" | "emerald";
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Determine border glow hover highlight colors
  const borderColors = {
    blue: "hover:border-accent-blue/30 hover:shadow-[0_0_35px_rgba(59,130,246,0.12)]",
    purple: "hover:border-accent-purple/30 hover:shadow-[0_0_35px_rgba(168,85,247,0.12)]",
    cyan: "hover:border-accent-cyan/30 hover:shadow-[0_0_35px_rgba(6,182,212,0.12)]",
    emerald: "hover:border-accent-emerald/30 hover:shadow-[0_0_35px_rgba(16,185,129,0.12)]",
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.015 }}
      className={`apple-glass apple-glass-hover p-6 min-h-[220px] flex flex-col justify-between group cursor-pointer ${borderColors[glow]} ${className}`}
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }} className="flex flex-col justify-between h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-blue"
          >
            The Ecosystem Suite
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mt-4 text-white"
          >
            Powering Every Step of the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-blue">
              Founder Lifecycle
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 mt-5 text-base md:text-lg font-medium"
          >
            Stop gluing disparate tools together. STUDLYF integrates your idea validation, operational planning, and sourcing into a unified AI operating engine.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]"
        >
          {features.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.id}
                variants={itemVariants}
                className={feat.gridClass}
              >
                <TiltCard glow={feat.glow}>
                  <div className="flex flex-col gap-4">
                    {/* Header: Icon & Badge */}
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:bg-white/10 group-hover:scale-105 transition-all duration-300">
                        <IconComponent className="w-5.5 h-5.5" />
                      </div>
                      {feat.badge && (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/15 text-slate-300">
                          {feat.badge}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-accent-blue transition-colors duration-200">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">
                        {feat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Micro-interaction footer link */}
                  <div className="mt-6 flex items-center gap-1.5 text-[10px] font-bold text-slate-500 group-hover:text-white transition-colors duration-300 uppercase tracking-wider">
                    Explore Feature <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
