"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import CommandPalette from "@/components/dashboard/CommandPalette";
import StartupHealth from "@/components/dashboard/StartupHealth";
import AnalyticsWidget from "@/components/dashboard/AnalyticsWidget";
import AIInsightPanel from "@/components/dashboard/AIInsightPanel";
import RoadmapWidget from "@/components/dashboard/RoadmapWidget";
import FundingSnapshot from "@/components/dashboard/FundingSnapshot";
import OpportunityRadar from "@/components/dashboard/OpportunityRadar";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";
import AICopilotPreview from "@/components/dashboard/AICopilotPreview";
import MissionControlBackground from "@/components/effects/MissionControlBackground";
import { Sparkles } from "lucide-react";

interface DashboardData {
  user: {
    id: string;
    email: string;
    activeRole: string;
  };
  profile: {
    name: string;
    country: string;
    city: string;
    linkedin?: string;
  };
  startup: {
    name: string;
    tagline: string;
    industry: string;
    stage: string;
  };
  healthScores: {
    ideaScore: number;
    marketReadiness: number;
    productReadiness: number;
    businessReadiness: number;
    fundingReadiness: number;
    executionScore: number;
    growthScore: number;
  };
  aiInsights: any[];
  milestones: any[];
  fundingMatches: any[];
  radarOpportunities: any[];
  activityTimeline: any[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await fetch("/api/dashboard/data");
        if (!res.ok) {
          // If unauthenticated or fetch fails, redirect to login page
          router.push("/auth/login");
          return;
        }
        const json = await res.json();
        if (json.success) {
          setData(json);
        } else {
          router.push("/auth/login");
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router]);

  // Global Ctrl + K listener to open/close Command Palette
  useEffect(() => {
    const handleGlobalK = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalK);
    return () => window.removeEventListener("keydown", handleGlobalK);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030307] text-slate-400 flex flex-col items-center justify-center font-mono text-xs tracking-widest gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-accent-blue animate-spin" />
        INITIALIZING SECURE FOUNDER WORKSPACE...
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-[#020205] text-white overflow-x-hidden">
      {/* 3D Sonar Mission Control Canvas Backdrop */}
      <MissionControlBackground />

      {/* Cybernetic sweep overlay */}
      <div className="scanner-overlay" />

      {/* Persistent Components */}
      <Sidebar />
      <Topbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        startupName={data.startup.name}
      />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main Content Layout Shell */}
      <main className="pl-0 md:pl-[260px] pt-16 min-h-screen transition-all duration-300 pb-12 relative z-10">
        <div className="max-w-[1600px] mx-auto p-6 md:p-8 flex flex-col gap-6 md:gap-8">
          
          {/* Welcome Dashboard Hub Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              {/* Interactive Breathing AI Command Orb */}
              <div 
                className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan animate-morph flex items-center justify-center shadow-[0_0_35px_rgba(168,85,247,0.35)] cursor-pointer select-none shrink-0" 
                title="Mission Control AI Orb"
              >
                <Sparkles size={18} className="text-black animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                  Founder Command Panel
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-1 tracking-tight">
                  Welcome back, <span className="text-glow-blue text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">{data.profile.name}</span>
                </h1>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-semibold">
                  Operating workspace configured for <span className="text-white font-bold">{data.startup.name}</span> • {data.startup.industry} ({data.startup.stage})
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-3 py-1.5 rounded-xl bg-accent-blue/15 text-accent-blue border border-accent-blue/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
                AI Node Synced
              </span>
              <span className="text-[10px] font-bold px-3 py-1.5 rounded-xl bg-white/5 text-slate-400 border border-white/5">
                SF, CA
              </span>
            </div>
          </div>

          {/* Asymmetric Core Grid System */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            
            {/* Left Column Section: 8/12 span on desktop */}
            <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
              
              {/* Row 1: Health matrix & Recharts Analytics side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <StartupHealth scores={data.healthScores} />
                <div id="analytics">
                  <AnalyticsWidget />
                </div>
              </div>

              {/* Row 2: AI insight panel & roadmap checks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <AIInsightPanel />
                <RoadmapWidget initialMilestones={data.milestones} />
              </div>

            </div>

            {/* Right Column Section: 4/12 span on desktop */}
            <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
              <FundingSnapshot opportunities={data.fundingMatches} />
              <div id="radar">
                <OpportunityRadar opportunities={data.radarOpportunities} />
              </div>
              <ActivityTimeline activities={data.activityTimeline} />
            </div>

          </div>

        </div>
      </main>

      {/* Floating conversational chatbot drawer */}
      <AICopilotPreview />
    </div>
  );
}
