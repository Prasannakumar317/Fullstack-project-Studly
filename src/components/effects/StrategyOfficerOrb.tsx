"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { 
  Sparkles, FileText, Brain, Search, TrendingUp, Star, 
  AlertCircle, Trophy, BarChart3 
} from "lucide-react";

export type StrategyOfficerOrbState = 
  | "idle" 
  | "writing" 
  | "thinking" 
  | "reviewing" 
  | "forecasting" 
  | "highlighting" 
  | "correcting" 
  | "projecting" 
  | "celebrating";

interface StrategyOfficerOrbProps {
  mode?: StrategyOfficerOrbState;
  explanationText?: string;
}

export default function StrategyOfficerOrb({ mode = "idle", explanationText }: StrategyOfficerOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Breathing & rotation animations mapped to strategy actions
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.05, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 18, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "thinking") {
      controls.start({
        scale: [1, 1.08, 1],
        rotate: [0, -180, -360],
        transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "writing") {
      controls.start({
        scale: [1.02, 1.06, 1.02],
        rotate: [0, 60, -60, 0],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "reviewing") {
      controls.start({
        scale: [0.97, 1.03, 0.97],
        rotate: [0, -45, 45, 0],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "forecasting") {
      controls.start({
        scale: [1.03, 1.09, 1.03],
        rotate: [0, 180, 360],
        transition: { duration: 3, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "highlighting") {
      controls.start({
        scale: [1.01, 1.07, 1.01],
        rotate: [0, 45, 90, 45, 0],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "correcting") {
      controls.start({
        scale: [0.95, 1.05, 0.95],
        rotate: [0, 20, -20, 0],
        transition: { duration: 1.5, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "projecting") {
      controls.start({
        scale: [1, 1.1, 1],
        rotate: [0, 360],
        transition: { duration: 2, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "celebrating") {
      controls.start({
        scale: [1, 1.25, 1],
        rotate: [0, 120, 240, 360],
        transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
      });
    }
  }, [mode, controls]);

  // Handle typing simulator for explanation boxes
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
        return ["#a855f7", "#c084fc", "#6366f1"]; // Purple / Indigo
      case "writing":
        return ["#3b82f6", "#60a5fa", "#1d4ed8"]; // Blue
      case "reviewing":
        return ["#f59e0b", "#fbbf24", "#d97706"]; // Gold / Amber
      case "forecasting":
        return ["#06b6d4", "#22d3ee", "#0d9488"]; // Cyan / Teal
      case "highlighting":
        return ["#d946ef", "#f472b6", "#a21caf"]; // Pink / Fuchsia
      case "correcting":
        return ["#ef4444", "#f97316", "#dc2626"]; // Red / Orange
      case "projecting":
        return ["#6366f1", "#818cf8", "#4338ca"]; // Violet
      case "celebrating":
        return ["#10b981", "#34d399", "#059669"]; // Emerald / Green
      case "idle":
      default:
        return ["#d97706", "#6366f1", "#a855f7"]; // Gold / Indigo / Purple
    }
  };

  const getGlowShadow = () => {
    switch (mode) {
      case "thinking": return "drop-shadow-[0_0_25px_rgba(168,85,247,0.45)]";
      case "writing": return "drop-shadow-[0_0_25px_rgba(59,130,246,0.45)]";
      case "reviewing": return "drop-shadow-[0_0_25px_rgba(245,158,11,0.45)]";
      case "forecasting": return "drop-shadow-[0_0_25px_rgba(6,182,212,0.5)]";
      case "highlighting": return "drop-shadow-[0_0_25px_rgba(217,70,239,0.45)]";
      case "correcting": return "drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]";
      case "projecting": return "drop-shadow-[0_0_25px_rgba(99,102,241,0.45)]";
      case "celebrating": return "drop-shadow-[0_0_25px_rgba(16,185,129,0.5)]";
      default: return "drop-shadow-[0_0_30px_rgba(245,158,11,0.35)]";
    }
  };

  const getCenterIcon = () => {
    switch (mode) {
      case "thinking": return <Brain className="w-5 h-5 text-white animate-pulse" />;
      case "writing": return <FileText className="w-5 h-5 text-white animate-pulse" />;
      case "reviewing": return <Search className="w-5 h-5 text-white animate-pulse" />;
      case "forecasting": return <BarChart3 className="w-5 h-5 text-white animate-pulse" />;
      case "highlighting": return <Star className="w-5 h-5 text-white animate-pulse" />;
      case "correcting": return <AlertCircle className="w-5 h-5 text-white animate-bounce" />;
      case "projecting": return <TrendingUp className="w-5 h-5 text-white animate-pulse" />;
      case "celebrating": return <Trophy className="w-5 h-5 text-white animate-bounce" />;
      default: return <Sparkles className="w-5 h-5 text-white animate-pulse" />;
    }
  };

  return (
    <div className="relative w-44 h-44 flex items-center justify-center select-none z-20">
      
      {/* Dynamic projection ripples */}
      <AnimatePresence>
        {mode !== "idle" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1.45, opacity: [0, 0.35, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full border border-white/5 ${
                mode === "forecasting" ? "border-cyan-500/20" :
                mode === "correcting" ? "border-red-500/20" :
                mode === "reviewing" ? "border-amber-500/20" :
                mode === "celebrating" ? "border-emerald-500/20" : "border-indigo-500/20"
              }`}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Strategy advice bubble overlay */}
      <AnimatePresence>
        {explanationText && displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, x: 15 }}
            className="absolute left-40 top-2 w-64 apple-glass p-3.5 bg-[#05050c]/95 border-white/10 rounded-2xl z-30 select-text"
          >
            <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Chief Strategy Officer</span>
              <span className={`animate-pulse ${
                mode === "forecasting" ? "text-accent-cyan" :
                mode === "correcting" ? "text-red-400" :
                mode === "reviewing" ? "text-amber-400" : "text-accent-emerald"
              }`}>Boardroom Live</span>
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
            fill="url(#strategyOfficerGradient)"
            animate={{
              d: mode === "thinking"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C78,12 80,38 80,50 C80,62 70,82 50,82 C30,82 20,62 20,50 C20,38 22,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "forecasting"
                ? [
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z",
                    "M50,15 C68,10 82,30 82,48 C82,66 68,82 50,82 C32,82 18,66 18,48 C18,30 32,15 50,15 Z",
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z"
                  ]
                : mode === "correcting"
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
              duration: mode === "forecasting" ? 2.5 : mode === "correcting" ? 1.5 : 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="strategyOfficerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
