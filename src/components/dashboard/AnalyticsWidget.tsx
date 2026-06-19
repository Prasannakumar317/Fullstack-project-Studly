"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { BarChart2, TrendingUp, DollarSign } from "lucide-react";

const weeklyData = [
  { name: "Wk 1", tasks: 20, confidence: 60 },
  { name: "Wk 2", tasks: 38, confidence: 68 },
  { name: "Wk 3", tasks: 45, confidence: 75 },
  { name: "Wk 4", tasks: 40, confidence: 72 },
  { name: "Wk 5", tasks: 68, confidence: 84 },
  { name: "Wk 6", tasks: 82, confidence: 89 },
  { name: "Wk 7", tasks: 94, confidence: 92 },
];

const budgetData = [
  { name: "R&D", value: 45, fill: "var(--accent-blue)" },
  { name: "Compliance", value: 25, fill: "var(--accent-purple)" },
  { name: "Marketing", value: 15, fill: "var(--accent-cyan)" },
  { name: "Operations", value: 15, fill: "var(--accent-emerald)" },
];

export default function AnalyticsWidget() {
  const [activeTab, setActiveTab] = useState<"tasks" | "budget">("tasks");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="glass-panel p-6 rounded-2xl h-[360px] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-accent-blue animate-spin" />
      </div>
    );
  }

  // Custom tooltips to match premium design
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-3 rounded-lg border border-white/10 text-xs shadow-xl backdrop-blur-md">
          <p className="font-bold text-white mb-1">{payload[0].name || payload[0].payload.name}</p>
          {payload.map((item: any, idx: number) => (
            <p key={idx} className="text-slate-300 flex items-center gap-1.5 py-0.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: item.color || item.payload.fill || "var(--accent-blue)" }}
              />
              {item.name || "Allocation"}: <span className="font-extrabold text-white">{item.value}%</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
      className="glass-panel p-6 rounded-2xl flex flex-col h-[360px] relative overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-accent-purple/5 rounded-full filter blur-3xl pointer-events-none" />

      {/* Header controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 z-10">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <TrendingUp size={18} className="text-accent-blue" />
            Performance Insights
          </h2>
          <p className="text-xs text-slate-400">Weekly milestones & allocation models</p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-white/5 border border-white/5 p-1 rounded-xl relative self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab("tasks")}
            className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative z-10 cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === "tasks" ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {activeTab === "tasks" && (
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg -z-10 shadow-sm"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <BarChart2 size={12} />
            Sprint Velocity
          </button>
          <button
            onClick={() => setActiveTab("budget")}
            className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative z-10 cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === "budget" ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {activeTab === "budget" && (
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg -z-10 shadow-sm"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <DollarSign size={12} />
            SAFE Allocation
          </button>
        </div>
      </div>

      {/* Charts container */}
      <div className="flex-1 min-h-0 w-full relative">
        <AnimatePresence mode="wait">
          {activeTab === "tasks" ? (
            <motion.div
              key="tasks-chart"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#475569"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis
                    stroke="#475569"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 100]}
                    dx={-5}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.05)" }} />
                  <Area
                    name="Sprint Tasks"
                    type="monotone"
                    dataKey="tasks"
                    stroke="var(--accent-blue)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorTasks)"
                  />
                  <Area
                    name="AI Confidence"
                    type="monotone"
                    dataKey="confidence"
                    stroke="var(--accent-purple)"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fillOpacity={1}
                    fill="url(#colorConfidence)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          ) : (
            <motion.div
              key="budget-chart"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }} barSize={36}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#475569"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis
                    stroke="#475569"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 50]}
                    dx={-5}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {budgetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
