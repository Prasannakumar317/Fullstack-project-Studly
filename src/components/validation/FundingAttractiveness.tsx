"use client";

import React from "react";
import { Award, Compass, Heart, Activity, Target, Landmark } from "lucide-react";
import { motion } from "framer-motion";

interface AttractivenessCard {
  name: string;
  score: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  details: string;
}

const factors: AttractivenessCard[] = [
  {
    name: "Investor Attraction",
    score: 92,
    icon: Heart,
    color: "stroke-accent-purple text-accent-purple bg-accent-purple/10",
    details: "High margin SaaS models with volumetric triggers align strongly with seed investor checklists.",
  },
  {
    name: "Grant Eligibility",
    score: 91,
    icon: Landmark,
    color: "stroke-accent-cyan text-accent-cyan bg-accent-cyan/10",
    details: "91% mapping compatibility matches active NSF SBIR non-dilutive financial security topics.",
  },
  {
    name: "VC Readiness",
    score: 89,
    icon: Target,
    color: "stroke-accent-blue text-accent-blue bg-accent-blue/10",
    details: "GTM scalability models match institutional seed standards, requiring early proof of pilots.",
  },
  {
    name: "Angel Readiness",
    score: 95,
    icon: Compass,
    color: "stroke-accent-emerald text-accent-emerald bg-accent-emerald/10",
    details: "Clear compliance audits save legal stress, allowing individual checks to close within days.",
  },
  {
    name: "Pitch Readiness",
    score: 88,
    icon: Award,
    color: "stroke-yellow-500 text-yellow-500 bg-yellow-500/10",
    details: "Pitch deck outlines solid problem-solution pairings, though GTM timeline paths need visual depth.",
  },
  {
    name: "Government Scheme",
    score: 84,
    icon: Activity,
    color: "stroke-pink-500 text-pink-500 bg-pink-500/10",
    details: "Regional banking compliance targets match small business technical security grant criteria.",
  },
];

export default function FundingAttractiveness() {
  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header Info */}
      <div className="border-b border-white/5 pb-2 mb-1 px-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Funding Attractiveness Indexes</h3>
      </div>

      {/* Grid of indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {factors.map((item, idx) => {
          const Icon = item.icon;
          
          return (
            <div
              key={item.name}
              className="apple-glass p-4 bg-[#08080f]/45 flex items-center gap-4 border-white/5"
            >
              {/* Radial Score Gauge */}
              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15.915"
                    fill="transparent"
                    className={item.color.split(" ")[0]}
                    strokeWidth="3"
                    strokeDasharray="100 100"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: 100 - item.score }}
                    transition={{ duration: 1.2, delay: idx * 0.08, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon className={`w-3.5 h-3.5 ${item.color.split(" ")[1]}`} />
                </div>
              </div>

              {/* Text info */}
              <div className="flex flex-col gap-0.5 text-left">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs font-bold text-white tracking-wide">{item.name}</span>
                  <span className="text-[10px] font-mono font-bold text-slate-400">{item.score}%</span>
                </div>
                <p className="text-[9.5px] leading-relaxed text-slate-500 font-medium">
                  {item.details}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
