"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Sparkles,
  Map,
  Compass,
  Users,
  Network,
  Radio,
  MessageSquare,
  BookOpen,
  LineChart,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Keyboard,
  PlayCircle,
  FileText,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, shortcut: "D" },
  { name: "Startup Validation", href: "/validation", icon: Sparkles, badge: "AI" },
  { name: "Founder Roadmap", href: "/roadmap", icon: Map },
  { name: "Funding Navigator", href: "/funding", icon: Compass },
  { name: "Investor discovery", href: "/investors", icon: Users },
  { name: "Mentor vetting", href: "/mentors", icon: Network },
  { name: "Opportunity Radar", href: "/dashboard#radar", icon: Radio },
  { name: "AI Founder Copilot", href: "/copilot", icon: MessageSquare },
  { name: "Resource Library", href: "/resources", icon: BookOpen },
  { name: "AI Pitch Deck", href: "/pitch", icon: PlayCircle },
  { name: "AI Business Plan", href: "/business-plan", icon: FileText },
  { name: "Founder Workspace", href: "/workspace", icon: Briefcase },
  { name: "Analytics Dashboard", href: "/dashboard#analytics", icon: LineChart },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  // Keep active sidebar item in sync with current URL pathname
  useEffect(() => {
    if (pathname === "/control-center") {
      setActiveItem("Control Center");
      return;
    }
    const matched = sidebarLinks.find((l) => pathname === l.href);
    if (matched) {
      setActiveItem(matched.name);
    }
  }, [pathname]);

  // Keyboard shortcut listener (Alt + Shift + [Letter] to navigate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey) {
        const key = e.key.toUpperCase();
        const matched = sidebarLinks.find((l) => l.shortcut === key);
        if (matched) {
          e.preventDefault();
          setActiveItem(matched.name);
          router.push(matched.href);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/auth/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
      className="hidden md:flex flex-col h-screen fixed left-0 top-0 bg-[#05050a]/90 backdrop-blur-xl border-r border-white/5 z-30 select-none text-slate-400 p-4 justify-between"
    >
      <div>
        {/* Header Title */}
        <div className="flex items-center justify-between py-4 border-b border-white/5 mb-6">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <span className="font-extrabold text-black text-sm">S</span>
              </div>
              <span className="font-bold text-lg text-white">
                STUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">LYF</span>
              </span>
            </Link>
          )}

          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <span className="font-extrabold text-black text-sm">S</span>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 text-slate-300 cursor-pointer"
          >
            {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
          </button>
        </div>

        {/* Links Navigation */}
        <nav className="flex flex-col gap-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-1 sidebar-scroll">
          {sidebarLinks.map((link) => {
            const IconComp = link.icon;
            const isSelected = activeItem === link.name;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("#")) {
                    e.preventDefault();
                  } else {
                    setActiveItem(link.name);
                  }
                }}
                className={`flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all relative group cursor-pointer ${
                  isSelected
                    ? "text-white bg-white/5 border border-white/5 shadow-md"
                    : "hover:text-white hover:bg-white/[0.02]"
                }`}
              >
                <span className={isSelected ? "text-accent-blue" : "text-slate-500 group-hover:text-white transition-colors"}>
                  <IconComp size={18} />
                </span>

                {!collapsed && <span className="flex-1 truncate">{link.name}</span>}

                {/* Badge indicator */}
                {!collapsed && link.badge && (
                  <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-accent-blue/15 text-accent-blue border border-accent-blue/20">
                    {link.badge}
                  </span>
                )}

                {/* Keyboard Shortcut Indicator */}
                {!collapsed && link.shortcut && (
                  <span className="hidden group-hover:inline-flex items-center gap-0.5 text-[9px] text-slate-500 font-mono">
                    <Keyboard size={10} /> ⌥⇧{link.shortcut}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile Controls */}
      <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
        <Link
          href="/control-center"
          onClick={() => setActiveItem("Control Center")}
          className={`flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-semibold hover:text-white hover:bg-white/[0.02] cursor-pointer ${
            pathname === "/control-center" ? "text-white bg-white/5 border border-white/5" : ""
          }`}
        >
          <Settings size={18} className="text-slate-500" />
          {!collapsed && <span className="flex-1">Control Center</span>}
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-semibold hover:text-red-400 hover:bg-red-500/10 cursor-pointer w-full text-left"
        >
          <LogOut size={18} className="text-slate-500" />
          {!collapsed && <span className="flex-1">Logout</span>}
        </button>
      </div>
    </motion.aside>
  );
}
