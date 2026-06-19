"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Award, DollarSign } from "lucide-react";

interface StartupHealthProps {
  scores?: {
    ideaScore: number;
    marketReadiness: number;
    productReadiness: number;
    businessReadiness: number;
    fundingReadiness: number;
    executionScore: number;
    growthScore: number;
  };
}

const defaultScores = {
  ideaScore: 94,
  marketReadiness: 88,
  productReadiness: 76,
  businessReadiness: 82,
  fundingReadiness: 91,
  executionScore: 78,
  growthScore: 84,
};

export default function StartupHealth({ scores = defaultScores }: StartupHealthProps) {
  const averageHealth = Math.round(
    (scores.ideaScore +
      scores.marketReadiness +
      scores.productReadiness +
      scores.businessReadiness +
      scores.fundingReadiness) /
      5
  );

  const metrics = [
    {
      label: "Idea Viability",
      score: scores.ideaScore,
      icon: Sparkles,
      color: "from-accent-blue to-accent-cyan",
      glowColor: "rgba(59, 130, 246, 0.4)",
    },
    {
      label: "Market Readiness",
      score: scores.marketReadiness,
      icon: TrendingUp,
      color: "from-accent-purple to-accent-cyan",
      glowColor: "rgba(168, 85, 247, 0.4)",
    },
    {
      label: "Product Readiness",
      score: scores.productReadiness,
      icon: Award,
      color: "from-accent-cyan to-accent-emerald",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      label: "Funding Readiness",
      score: scores.fundingReadiness,
      icon: DollarSign,
      color: "from-accent-emerald to-accent-blue",
      glowColor: "rgba(16, 185, 129, 0.4)",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
      className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col h-full"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-purple/10 rounded-full filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">Startup Health Matrix</h2>
          <p className="text-xs text-slate-400">AI-computed readiness and execution scores</p>
        </div>
        <div className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-accent-blue font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
          Live Audit
        </div>
      </div>

      {/* Main Score & Metrics Split */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center flex-1">
        {/* Big Radial Ring */}
        <div className="sm:col-span-5 flex flex-col items-center justify-center relative py-4">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* SVG Ring Background */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                className="stroke-white/5"
                strokeWidth="7"
                fill="transparent"
              />
              {/* SVG Ring Progress */}
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                className="stroke-url(#healthGradient)"
                strokeWidth="7"
                fill="transparent"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: averageHealth / 100 }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
              />
              <defs>
                <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent-blue)" />
                  <stop offset="50%" stopColor="var(--accent-purple)" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
              <span className="text-3xl font-extrabold text-white tracking-tighter text-glow-blue">
                {averageHealth}%
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                Overall Index
              </span>
            </div>
          </div>
        </div>

        {/* Small Progress Indicators */}
        <div className="sm:col-span-7 flex flex-col gap-4">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <div className="w-5 h-5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400">
                      <Icon size={12} />
                    </div>
                    <span className="font-semibold">{metric.label}</span>
                  </div>
                  <span className="font-bold text-white">{metric.score}%</span>
                </div>
                {/* Horizontal Progress Bar */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.score}%` }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const, delay: i * 0.1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                    style={{
                      boxShadow: `0 0 10px ${metric.glowColor}`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extra mini indexes footer */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 mt-6 text-center">
        <div className="flex flex-col">
          <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold">Execution Speed</span>
          <span className="text-white font-extrabold text-sm">{scores.executionScore}%</span>
        </div>
        <div className="flex flex-col border-l border-white/5">
          <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold">Growth Score</span>
          <span className="text-white font-extrabold text-sm">{scores.growthScore}%</span>
        </div>
      </div>
    </motion.div>
  );
}
