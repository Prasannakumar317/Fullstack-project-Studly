"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bell, Award, Compass, MessageSquare, Map } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface Notification {
  id: string;
  category: "funding" | "ai" | "roadmap" | "general";
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "n_1",
    category: "funding",
    title: "NSF SBIR Match Verified",
    desc: "AI verified a 91% match for your compliance platform with the NSF SBIR Phase I Grant.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "n_2",
    category: "ai",
    title: "Competitor Domain Registration",
    desc: "AI detected domain registration targeting fintech compliance auditing in stealth stage.",
    time: "4 hours ago",
    unread: true,
  },
  {
    id: "n_3",
    category: "roadmap",
    title: "FDIC Mapping Milestone Update",
    desc: "Task 'schema mapping FDIC' completed. Completed metrics raised to 78% average score.",
    time: "1 day ago",
    unread: false,
  },
];

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-[#05050a]/95 backdrop-blur-2xl border-l border-white/5 z-50 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2 text-white font-bold text-base">
                  <Bell size={18} className="text-accent-purple" /> Notifications
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-accent-purple/10 border border-accent-purple/20 text-accent-purple">
                    2 New
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Notification List */}
              <div className="flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-140px)] hide-scrollbar">
                {mockNotifications.map((notif) => {
                  return (
                    <GlassCard
                      key={notif.id}
                      glowColor="none"
                      interactive={false}
                      className={`p-4 bg-white/[0.02] border-white/5 relative ${
                        notif.unread ? "border-l-2 border-l-accent-purple" : ""
                      }`}
                    >
                      <div className="flex gap-3 items-start">
                        {/* Category icon */}
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0 text-slate-300">
                          {notif.category === "funding" && <Compass size={14} className="text-accent-blue" />}
                          {notif.category === "ai" && <Award size={14} className="text-accent-purple" />}
                          {notif.category === "roadmap" && <Map size={14} className="text-accent-cyan" />}
                          {notif.category === "general" && <Bell size={14} />}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white leading-normal flex items-center gap-1.5">
                            {notif.title}
                            {notif.unread && <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            {notif.desc}
                          </p>
                          <span className="text-[9px] text-slate-500 font-semibold block mt-2">
                            {notif.time}
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>

            {/* Clear All Footer */}
            <div className="border-t border-white/5 pt-4">
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 text-xs font-bold text-center text-slate-300 transition-colors cursor-pointer"
              >
                Clear all notifications
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
