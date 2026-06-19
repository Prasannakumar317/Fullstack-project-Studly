"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { Sparkles, Palette, PenTool, Eye, TrendingUp, MessageSquare, Award, Presentation } from "lucide-react";

export type PresentationOrbState = "idle" | "thinking" | "writing" | "designing" | "reviewing" | "improving" | "explaining" | "celebrating";

interface PresentationOrbProps {
  mode?: PresentationOrbState;
  explanationText?: string;
}

export default function PresentationOrb({ mode = "idle", explanationText }: PresentationOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Breathing & rotation speeds map to the orb's design activities
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.04, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 16, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "thinking") {
      controls.start({
        scale: [1, 1.08, 1],
        rotate: [0, -180, -360],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "writing") {
      controls.start({
        scale: [1.02, 1.06, 1.02],
        rotate: [0, 45, 90, 45, 0],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "designing") {
      controls.start({
        scale: [1.03, 1.1, 1.03],
        rotate: [0, 120, 240, 360],
        transition: { duration: 2.5, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "reviewing") {
      controls.start({
        scale: [0.98, 1.02, 0.98],
        rotate: [0, -30, 30, 0],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "improving") {
      controls.start({
        scale: [1, 1.12, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "explaining") {
      controls.start({
        scale: [1.01, 1.05, 1.01],
        rotate: [0, 15, -15, 0],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "celebrating") {
      controls.start({
        scale: [1, 1.2, 1],
        rotate: [0, 120, 240, 360],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    }
  }, [mode, controls]);

  // Handle dialog typewriter effect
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
      case "thinking":
        return ["#8b5cf6", "#a78bfa", "#6366f1"]; // Indigo / Purple
      case "writing":
        return ["#3b82f6", "#60a5fa", "#1d4ed8"]; // Blue
      case "designing":
        return ["#06b6d4", "#22d3ee", "#0891b2"]; // Cyan / Turquoise
      case "reviewing":
        return ["#f59e0b", "#fbbf24", "#d97706"]; // Amber / Orange
      case "improving":
        return ["#d946ef", "#f472b6", "#c084fc"]; // Pink / Magenta
      case "explaining":
        return ["#94a3b8", "#cbd5e1", "#475569"]; // Slate / White
      case "celebrating":
        return ["#10b981", "#34d399", "#059669"]; // Emerald / Mint
      case "idle":
      default:
        return ["#a855f7", "#06b6d4", "#10b981"]; // Purple / Cyan / Emerald
    }
  };

  const getGlowShadow = () => {
    switch (mode) {
      case "thinking": return "drop-shadow-[0_0_25px_rgba(139,92,246,0.45)]";
      case "writing": return "drop-shadow-[0_0_25px_rgba(59,130,246,0.45)]";
      case "designing": return "drop-shadow-[0_0_25px_rgba(6,182,212,0.5)]";
      case "reviewing": return "drop-shadow-[0_0_25px_rgba(245,158,11,0.4)]";
      case "improving": return "drop-shadow-[0_0_25px_rgba(217,70,239,0.45)]";
      case "explaining": return "drop-shadow-[0_0_25px_rgba(148,163,184,0.35)]";
      case "celebrating": return "drop-shadow-[0_0_25px_rgba(16,185,129,0.5)]";
      default: return "drop-shadow-[0_0_30px_rgba(99,102,241,0.45)]";
    }
  };

  const getCenterIcon = () => {
    switch (mode) {
      case "thinking": return <Sparkles className="w-5 h-5 text-white animate-pulse" />;
      case "writing": return <PenTool className="w-5 h-5 text-white animate-pulse" />;
      case "designing": return <Palette className="w-5 h-5 text-white animate-pulse" />;
      case "reviewing": return <Eye className="w-5 h-5 text-white animate-pulse" />;
      case "improving": return <TrendingUp className="w-5 h-5 text-white animate-pulse" />;
      case "explaining": return <MessageSquare className="w-5 h-5 text-white animate-pulse" />;
      case "celebrating": return <Award className="w-5 h-5 text-white animate-bounce" />;
      default: return <Presentation className="w-5 h-5 text-white animate-pulse" />;
    }
  };

  return (
    <div className="relative w-44 h-44 flex items-center justify-center select-none z-20">
      
      {/* Laser projector rays projecting slides holographically */}
      <AnimatePresence>
        {mode === "designing" && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[350px] h-[350px] pointer-events-none z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-25">
              <motion.path
                d="M50 50 L15 100 M50 50 L85 100"
                stroke="url(#projectorLaserGrad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                exit={{ pathLength: 0 }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
              />
              <defs>
                <linearGradient id="projectorLaserGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </AnimatePresence>

      {/* Ripple effects */}
      <AnimatePresence>
        {mode !== "idle" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1.45, opacity: [0, 0.35, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full border border-white/5 ${
                mode === "designing" ? "border-cyan-500/20" :
                mode === "writing" ? "border-blue-500/20" :
                mode === "reviewing" ? "border-amber-500/20" :
                mode === "improving" ? "border-purple-500/20" : "border-indigo-500/20"
              }`}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Speech dialogue container */}
      <AnimatePresence>
        {explanationText && displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, x: 15 }}
            className="absolute left-40 top-2 w-64 apple-glass p-3.5 bg-[#05050c]/95 border-white/10 rounded-2xl z-30 select-text"
          >
            <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Presentation Director</span>
              <span className={`animate-pulse ${
                mode === "designing" ? "text-accent-cyan" :
                mode === "writing" ? "text-accent-blue" :
                mode === "reviewing" ? "text-accent-purple" : "text-accent-emerald"
              }`}>Studio Live</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-300 font-mono">
              {displayedText}
              <span className="inline-block w-1 h-3.5 bg-accent-cyan ml-0.5 animate-pulse" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breathing Main Orb */}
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
            fill="url(#presentationOrbGradient)"
            animate={{
              d: mode === "thinking"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C78,12 80,38 80,50 C80,62 70,82 50,82 C30,82 20,62 20,50 C20,38 22,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "designing"
                ? [
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z",
                    "M50,15 C68,10 82,30 82,48 C82,66 68,82 50,82 C32,82 18,66 18,48 C18,30 32,15 50,15 Z",
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z"
                  ]
                : mode === "reviewing"
                ? [
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z",
                    "M50,16 C68,18 80,28 80,46 C80,64 68,80 50,80 C32,80 20,64 20,46 C20,28 32,16 50,16 Z",
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z"
                  ]
                : [
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z",
                    "M50,17 C70,14 85,32 85,46 C85,60 70,80 50,80 C30,80 15,60 15,46 C15,32 30,17 50,17 Z",
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
                  ]
            }}
            transition={{
              duration: mode === "designing" ? 2 : mode === "writing" ? 3 : 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="presentationOrbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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

        {/* Center float icon */}
        <span className="absolute z-10">
          {getCenterIcon()}
        </span>
      </motion.div>
    </div>
  );
}
