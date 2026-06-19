"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Send, MessageSquare, Plus, GitCommit } from "lucide-react";

interface Teammate {
  name: string;
  role: string;
  color: string;
  online: boolean;
}

const team: Teammate[] = [
  { name: "Alex Chen", role: "CTO", color: "bg-accent-cyan", online: true },
  { name: "Jane Miller", role: "Advisor", color: "bg-accent-purple", online: true },
  { name: "David Kim", role: "Growth", color: "bg-yellow-500", online: false },
];

interface Comment {
  author: string;
  role: string;
  text: string;
  time: string;
}

const initialComments: Comment[] = [
  { author: "Alex Chen", role: "CTO", text: "Working on the FDIC compliance webhook handlers today. Sandbox setup looks clean.", time: "1 hour ago" },
  { author: "Jane Miller", role: "Advisor", text: "Be sure to crosscheck NSF SBIR deadlines, they close in exactly 42 days.", time: "4 hours ago" },
];

export default function CollaborationBoard() {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState("");

  // Virtual cursor presence coordinates
  const [cursors, setCursors] = useState([
    { id: 1, name: "Alex (CTO)", x: 200, y: 150, color: "rgba(6, 182, 212, 0.85)" },
    { id: 2, name: "Jane (Advisor)", x: 500, y: 250, color: "rgba(168, 85, 247, 0.85)" },
  ]);

  // Drift cursors randomly to simulate live team members
  useEffect(() => {
    const interval = setInterval(() => {
      setCursors((prev) =>
        prev.map((c) => {
          const dx = (Math.random() - 0.5) * 85;
          const dy = (Math.random() - 0.5) * 60;
          // Constrain coordinates to standard panel size
          const newX = Math.max(80, Math.min(800, c.x + dx));
          const newY = Math.max(60, Math.min(300, c.y + dy));
          return { ...c, x: newX, y: newY };
        })
      );
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comm: Comment = {
      author: "Sarah Jenkins", // The logged in user
      role: "Founder",
      text: newComment,
      time: "Just now",
    };
    setComments((prev) => [comm, ...prev]);
    setNewComment("");
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 select-none relative pointer-events-auto">
      
      {/* RENDER SIMULATED TEAM CURSORS (mounted overlay in this coordinate plane) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {cursors.map((c) => (
          <motion.div
            key={c.id}
            animate={{ x: c.x, y: c.y }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute flex items-center gap-1.5"
          >
            {/* Visual cursor arrow */}
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1 L7.5 15 L9.5 9 L15 7.5 L1 1 Z"
                fill={c.color}
                stroke="white"
                strokeWidth="1"
              />
            </svg>
            
            {/* Cursor label badge */}
            <span 
              className="px-1.5 py-0.5 rounded text-[8.5px] font-bold text-white font-mono shadow-[0_0_8px_rgba(0,0,0,0.5)]"
              style={{ backgroundColor: c.color }}
            >
              {c.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Column Left: Team members list (col-span-4) */}
      <div className="md:col-span-4 flex flex-col gap-4">
        
        <div className="apple-glass p-5 bg-[#08080f]/45 flex flex-col gap-4 border-white/5">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Users size={12} /> Mission Briefing Crew
            </div>
            <button className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer transition-colors">
              <Plus size={12} />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {team.map((user) => (
              <div key={user.name} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${user.online ? "bg-accent-emerald animate-pulse" : "bg-slate-600"}`} />
                  <div>
                    <span className="text-white font-bold block">{user.name}</span>
                    <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase">{user.role}</span>
                  </div>
                </div>

                <span className="text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                  {user.online ? "Online" : "Away"}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Column Right: Comment feed activity tracker (col-span-8) */}
      <div className="md:col-span-8 flex flex-col gap-4">
        
        <div className="apple-glass p-5 bg-[#08080f]/45 flex flex-col gap-4 border-white/5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-white/5 pb-2">
            <MessageSquare size={12} /> Live Discussion Logs
          </div>

          {/* Form write comments */}
          <form onSubmit={handleSendComment} className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Post milestone updates or mention crew members..."
              className="flex-grow px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent-cyan/40"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              <Send size={12} />
            </button>
          </form>

          {/* Comment list */}
          <div className="flex flex-col gap-4 max-h-[160px] overflow-y-auto pr-1">
            {comments.map((comm, idx) => (
              <div key={idx} className="flex gap-2.5 items-start text-xs border-b border-white/[0.02] pb-2 last:border-b-0">
                <GitCommit size={12} className="text-accent-cyan mt-1 shrink-0" />
                <div className="flex flex-col text-left">
                  <div className="flex items-baseline gap-2">
                    <span className="text-white font-bold">{comm.author}</span>
                    <span className="text-[7.5px] font-mono font-bold text-slate-500 uppercase">{comm.role} • {comm.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-300 mt-1 leading-relaxed font-medium">
                    {comm.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
