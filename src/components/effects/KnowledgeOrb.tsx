"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { Sparkles, BookOpen, Brain, Terminal, FileText } from "lucide-react";

export type KnowledgeOrbState = "idle" | "reading" | "teaching" | "summarizing" | "writing";

interface KnowledgeOrbProps {
  mode?: KnowledgeOrbState;
  explanationText?: string;
}

export default function KnowledgeOrb({ mode = "idle", explanationText }: KnowledgeOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Control breathing / morphing animations based on cognitive orb states
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.05, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 15, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "reading") {
      controls.start({
        scale: [1.02, 0.98, 1.02],
        rotate: [0, -45, -90, -45, 0],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "teaching") {
      controls.start({
        scale: [1, 1.1, 1],
        rotate: [0, 180, 360],
        transition: { duration: 4, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "summarizing") {
      controls.start({
        scale: [0.98, 1.08, 0.98],
        rotate: [0, -120, -240, -360],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "writing") {
      controls.start({
        scale: [1.03, 1.07, 1.03],
        rotate: [0, 60, -60, 0],
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
      });
    }
  }, [mode, controls]);

  // Typewriter effect for speech bubbles
  useEffect(() => {
    if (typingTimer.current) clearInterval(typingTimer.current);
    
    if (explanationText) {
      setDisplayedText("");
      let i = 0;
      typingTimer.current = setInterval(() => {
        setDisplayedText((prev) => prev + explanationText.charAt(i));
        i++;
        if (i >= explanationText.length) {
          if (typingTimer.current) clearInterval(typingTimer.current);
        }
      }, 15);
    } else {
      setDisplayedText("");
    }

    return () => {
      if (typingTimer.current) clearInterval(typingTimer.current);
    };
  }, [explanationText]);

  const getGradientColors = () => {
    switch (mode) {
      case "reading":
        return ["#f59e0b", "#fcd34d", "#b45309"]; // Amber / Gold
      case "teaching":
        return ["#06b6d4", "#3b82f6", "#0891b2"]; // Cyan / Blue
      case "summarizing":
        return ["#a855f7", "#ec4899", "#c084fc"]; // Purple / Pink
      case "writing":
        return ["#10b981", "#34d399", "#047857"]; // Emerald / Green
      case "idle":
      default:
        return ["#6366f1", "#a855f7", "#06b6d4"]; // Indigo / Purple / Cyan
    }
  };

  const getGlowShadow = () => {
    switch (mode) {
      case "reading": return "drop-shadow-[0_0_30px_rgba(245,158,11,0.4)]";
      case "teaching": return "drop-shadow-[0_0_30px_rgba(6,182,212,0.45)]";
      case "summarizing": return "drop-shadow-[0_0_30px_rgba(168,85,247,0.45)]";
      case "writing": return "drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]";
      default: return "drop-shadow-[0_0_30px_rgba(99,102,241,0.45)]";
    }
  };

  const getCenterIcon = () => {
    switch (mode) {
      case "reading": return <BookOpen className="w-5 h-5 text-white animate-pulse" />;
      case "teaching": return <Brain className="w-5 h-5 text-white animate-pulse" />;
      case "summarizing": return <Terminal className="w-5 h-5 text-white animate-pulse" />;
      case "writing": return <FileText className="w-5 h-5 text-white animate-pulse" />;
      default: return <Sparkles className="w-5 h-5 text-white animate-pulse" />;
    }
  };

  return (
    <div className="relative w-44 h-44 flex items-center justify-center select-none z-20">
      
      {/* Dynamic cognitive surrounding waves */}
      <AnimatePresence>
        {mode !== "idle" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 0.4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full border border-white/5 ${
                mode === "reading" ? "border-amber-500/20" :
                mode === "teaching" ? "border-cyan-500/20" :
                mode === "summarizing" ? "border-purple-500/20" : "border-emerald-500/20"
              }`}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Speech Bubble overlay */}
      <AnimatePresence>
        {explanationText && displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, x: 15 }}
            className="absolute left-40 top-2 w-64 apple-glass p-3 bg-[#05050c]/95 z-30 select-text"
          >
            <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Knowledge Architect</span>
              <span className={`animate-pulse ${
                mode === "reading" ? "text-amber-400" :
                mode === "teaching" ? "text-cyan-400" :
                mode === "summarizing" ? "text-purple-400" : "text-emerald-400"
              }`}>Orb Mode: {mode}</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-300 font-mono">
              {displayedText}
              <span className="inline-block w-1 h-3.5 bg-accent-cyan ml-0.5 animate-pulse" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Breathing SVG Orb */}
      <motion.div
        animate={controls}
        whileHover={{ scale: 1.05 }}
        className="w-28 h-28 relative flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className={`w-full h-full filter ${getGlowShadow()}`}
        >
          <motion.path
            d="M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
            fill="url(#knowledgeOrbGradient)"
            animate={{
              d: mode === "reading"
                ? [
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z",
                    "M50,16 C70,18 76,28 76,46 C76,64 70,80 50,80 C30,80 24,64 24,46 C24,28 30,16 50,16 Z",
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z"
                  ]
                : mode === "summarizing"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C72,12 80,38 80,50 C80,62 72,82 50,82 C28,82 20,62 20,50 C20,38 28,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "teaching"
                ? [
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z",
                    "M50,15 C68,10 82,30 82,48 C82,66 68,82 50,82 C32,82 18,66 18,48 C18,30 32,15 50,15 Z",
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z"
                  ]
                : [
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z",
                    "M50,17 C70,14 85,32 85,46 C85,60 70,80 50,80 C30,80 15,60 15,46 C15,32 30,17 50,17 Z",
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
                  ]
            }}
            transition={{
              duration: mode === "summarizing" ? 2.5 : mode === "writing" ? 1.5 : 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="knowledgeOrbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              {getGradientColors().map((col, idx, arr) => (
                <stop
                  key={idx}
                  offset={`${(idx / (arr.length - 1)) * 100}%`}
                  stopColor={col}
                />
              ))}
            </linearGradient>
          </defs>
        </svg>

        {/* Center floating icon overlay */}
        <span className="absolute z-10">
          {getCenterIcon()}
        </span>
      </motion.div>
    </div>
  );
}
