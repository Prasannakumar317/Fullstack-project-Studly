"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Bell, ChevronDown, User, Sparkles, Command } from "lucide-react";
import NotificationCenter from "./NotificationCenter";

interface TopbarProps {
  onOpenCommandPalette: () => void;
  startupName?: string;
}

export default function Topbar({ onOpenCommandPalette, startupName = "Vektor AI" }: TopbarProps) {
  const router = useRouter();
  const [notifOpen, setNotifOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/auth/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 md:left-[260px] right-0 h-16 bg-[#030307]/50 backdrop-blur-md border-b border-white/5 px-6 md:px-8 flex items-center justify-between z-20 transition-all duration-300">
        
        {/* Workspace Breadcrumbs & Selector */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setWorkspaceOpen(!workspaceOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
              {startupName}
              <ChevronDown size={12} className="text-slate-500" />
            </button>
            
            {workspaceOpen && (
              <div className="absolute left-0 mt-2 w-48 rounded-xl bg-[#09090e] border border-white/5 p-2 shadow-2xl z-30 flex flex-col gap-1 text-xs">
                <button
                  onClick={() => setWorkspaceOpen(false)}
                  className="w-full text-left px-3 py-2 rounded-lg bg-white/5 text-white font-bold flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                  {startupName}
                </button>
                <button
                  onClick={() => setWorkspaceOpen(false)}
                  className="w-full text-left px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                  Add Workspace +
                </button>
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>/</span>
            <span>Founder OS</span>
            <span>/</span>
            <span className="text-slate-300">Dashboard</span>
          </div>
        </div>

        {/* Global Search triggers command palette & Action triggers */}
        <div className="flex items-center gap-4">
          
          {/* Quick Search trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-8 pl-3.5 pr-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search size={14} /> Search nodes, grants...
            </span>
            <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[9px] font-bold text-slate-400">
              <Command size={9} />K
            </span>
          </button>

          {/* AI Quick prompt badge */}
          <Link
            href="/copilot"
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-bold hover:bg-accent-blue/20 transition-all duration-300 cursor-pointer"
          >
            <Sparkles size={12} className="animate-pulse" /> Ask Copilot
          </Link>

          {/* Notifications Button */}
          <button
            onClick={() => setNotifOpen(true)}
            className="relative w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Bell size={16} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-purple" />
          </button>

          {/* Profile Badge */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            >
              SJ
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-[#09090e] border border-white/5 p-2 shadow-2xl z-30 flex flex-col gap-1 text-xs text-left">
                <div className="px-3 py-2 border-b border-white/5 mb-1 select-none">
                  <span className="text-white font-bold block">Sarah Jenkins</span>
                  <span className="text-[10px] text-slate-500 block truncate">sarah@vektor.ai</span>
                </div>
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    router.push("/control-center");
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 flex items-center gap-2 cursor-pointer"
                >
                  <User size={12} />
                  Control Center
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-50/10 flex items-center gap-2 cursor-pointer border-t border-white/5 pt-2 mt-1"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Center Slide overlay */}
      <NotificationCenter isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
