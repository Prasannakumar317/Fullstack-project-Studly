"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { GlassCard } from "../ui/GlassCard";
import { TrendingUp, Award, CheckCircle } from "lucide-react";

// Mock Data for Analytics
const fundingData = [
  { month: "Jan", amount: 12 },
  { month: "Feb", amount: 15 },
  { month: "Mar", amount: 22 },
  { month: "Apr", amount: 28 },
  { month: "May", amount: 35 },
  { month: "Jun", amount: 42 },
];

const validationData = [
  { name: "AI/ML", rate: 92, color: "#06b6d4" },
  { name: "FinTech", rate: 84, color: "#3b82f6" },
  { name: "SaaS", rate: 89, color: "#a855f7" },
  { name: "HealthTech", rate: 78, color: "#10b981" },
  { name: "Web3", rate: 65, color: "#f59e0b" },
];

export default function Stats() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative py-28 bg-[#030307] z-10 border-t border-white/5">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-accent-emerald/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-emerald">
            Performance Metrics
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 text-white">
            Ecosystem Growth in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-emerald via-accent-cyan to-accent-blue text-glow-blue">
              Real-Time Scale
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-base">
            Track aggregate financing metrics and validation scores processed across the entire startup network.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Funding Area Chart */}
          <div className="lg:col-span-7">
            <GlassCard glowColor="blue" className="bg-[#08080f]/50 border-white/5 p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Aggregate Data</span>
                    <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
                      Cumulative Capital Identified <TrendingUp size={16} className="text-accent-blue animate-pulse" />
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded border border-accent-blue/20">
                    $42M Total
                  </span>
                </div>

                <div className="h-64 w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={fundingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="month"
                          stroke="#475569"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#475569"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value) => `$${value}M`}
                        />
                        <Tooltip
                          contentStyle={{
                            background: "rgba(9, 9, 14, 0.9)",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            color: "#fff",
                          }}
                          itemStyle={{ color: "#3b82f6" }}
                          formatter={(value) => [`$${value} Million`, "Funding Identified"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="amount"
                          stroke="#3b82f6"
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorAmount)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-mono">
                      Loading chart streams...
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right: Validation Bar Chart */}
          <div className="lg:col-span-5">
            <GlassCard glowColor="purple" className="bg-[#08080f]/50 border-white/5 p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Feasibility Metrics</span>
                    <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
                      Validation Pass Rate <Award size={16} className="text-accent-purple animate-pulse" />
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded border border-accent-purple/20">
                    84.2% Avg
                  </span>
                </div>

                <div className="h-64 w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={validationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis
                          dataKey="name"
                          stroke="#475569"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#475569"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip
                          contentStyle={{
                            background: "rgba(9, 9, 14, 0.9)",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            color: "#fff",
                          }}
                          formatter={(value) => [`${value}% Success`, "Viability Index"]}
                        />
                        <Bar dataKey="rate" radius={[6, 6, 0, 0]} barSize={32}>
                          {validationData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-mono">
                      Loading chart streams...
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Small highlight subcards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <GlassCard glowColor="none" interactive={false} className="p-5 bg-white/[0.02] border-white/5 flex gap-4 items-start">
            <CheckCircle className="text-accent-cyan shrink-0 mt-0.5" size={18} />
            <div>
              <h4 className="text-sm font-bold text-white">99.8% System Uptime</h4>
              <p className="text-xs text-slate-500 mt-1">Real-time database querying available 24/7/365.</p>
            </div>
          </GlassCard>
          <GlassCard glowColor="none" interactive={false} className="p-5 bg-white/[0.02] border-white/5 flex gap-4 items-start">
            <CheckCircle className="text-accent-purple shrink-0 mt-0.5" size={18} />
            <div>
              <h4 className="text-sm font-bold text-white">400+ VCs Registered</h4>
              <p className="text-xs text-slate-500 mt-1">Active angel pools and institutional venture networks.</p>
            </div>
          </GlassCard>
          <GlassCard glowColor="none" interactive={false} className="p-5 bg-white/[0.02] border-white/5 flex gap-4 items-start">
            <CheckCircle className="text-accent-emerald shrink-0 mt-0.5" size={18} />
            <div>
              <h4 className="text-sm font-bold text-white">SOC-2 Type II Certified</h4>
              <p className="text-xs text-slate-500 mt-1">Secure repository storage for patents, pitch decks, SAFEs.</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
