"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { Sparkles, AlertTriangle, Play, Pause } from "lucide-react";

export type OrbState = "idle" | "thinking" | "projecting" | "celebrating" | "warning" | "explaining";

interface StrategyOrbProps {
  mode?: OrbState;
  explanationText?: string;
}

export default function StrategyOrb({ mode = "idle", explanationText }: StrategyOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Start morphing & breathing cycles customized to CSO states
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.06, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "thinking") {
      controls.start({
        scale: [1, 1.1, 1],
        rotate: [0, -180, -360],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "projecting") {
      controls.start({
        scale: [1.05, 1.15, 1.05],
        rotate: [0, 360],
        transition: { duration: 2, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "celebrating") {
      controls.start({
        scale: [1, 1.25, 1],
        rotate: [0, 120, 240, 360],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "warning") {
      controls.start({
        scale: [0.95, 1.05, 0.95],
        rotate: [0, 30, -30, 0],
        transition: { duration: 1.5, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "explaining") {
      controls.start({
        scale: [1.02, 1.08, 1.02],
        rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
        transition: { duration: 16, repeat: Infinity, ease: "linear" },
      });
    }
  }, [mode, controls]);

  // Handle typing effect for explanations
  useEffect(() => {
    if (typingTimer.current) clearInterval(typingTimer.current);
    
    if (mode === "explaining" && explanationText) {
      setDisplayedText("");
      let i = 0;
      typingTimer.current = setInterval(() => {
        setDisplayedText((prev) => prev + explanationText.charAt(i));
        i++;
        if (i >= explanationText.length) {
          if (typingTimer.current) clearInterval(typingTimer.current);
        }
      }, 20);
    } else {
      setDisplayedText("");
    }

    return () => {
      if (typingTimer.current) clearInterval(typingTimer.current);
    };
  }, [mode, explanationText]);

  // Gradient colors for each mode
  const getGradientColors = () => {
    switch (mode) {
      case "celebrating":
        return ["#10b981", "#34d399", "#059669"]; // Emerald/Green theme
      case "warning":
        return ["#ef4444", "#f87171", "#b91c1c"]; // Red theme
      case "projecting":
        return ["#06b6d4", "#a855f7", "#3b82f6"]; // Cyan/Purple laser theme
      case "thinking":
        return ["#a855f7", "#c084fc", "#6366f1"]; // Indigo/Violet
      case "explaining":
        return ["#3b82f6", "#60a5fa", "#06b6d4"]; // Blue/Cyan
      case "idle":
      default:
        return ["#3b82f6", "#a855f7", "#06b6d4", "#10b981"]; // Multi color
    }
  };

  return (
    <div className="relative w-48 h-48 flex items-center justify-center select-none z-20">
      
      {/* Laser projector rays (when projecting) */}
      <AnimatePresence>
        {mode === "projecting" && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[350px] h-[350px] pointer-events-none z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
              <motion.path
                d="M50 50 L10 100 M50 50 L90 100"
                stroke="url(#laserGrad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                exit={{ pathLength: 0 }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
              />
              <defs>
                <linearGradient id="laserGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Emerald Sparks (when celebrating strengths) */}
      <AnimatePresence>
        {mode === "celebrating" && (
          <div className="absolute w-[200px] h-[200px] pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1.2, 0],
                  opacity: [1, 0.8, 0],
                  x: (Math.sin((i * Math.PI) / 3) * 75) + (Math.random() - 0.5) * 15,
                  y: (Math.cos((i * Math.PI) / 3) * 75) + (Math.random() - 0.5) * 15,
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Sparkles className="w-4 h-4 text-accent-emerald filter drop-shadow-[0_0_8px_#10b981]" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Warning waves (when warning on risks) */}
      <AnimatePresence>
        {mode === "warning" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.6, opacity: [0, 0.45, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-red-500/50"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.4, opacity: [0, 0.35, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              className="absolute inset-0 rounded-full border-2 border-amber-500/40"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Strategy Advisor Speech Bubble */}
      <AnimatePresence>
        {mode === "explaining" && displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className="absolute left-48 top-4 w-72 apple-glass p-4 bg-[#08080f]/95 z-30 select-text"
          >
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Strategy Briefing</span>
              <span className="text-accent-cyan animate-pulse">CSO Live</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-200">
              {displayedText}
              <span className="inline-block w-1.5 h-3 bg-accent-cyan ml-0.5 animate-pulse" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Breathing SVG Orb */}
      <motion.div
        animate={controls}
        whileHover={{ scale: 1.05 }}
        className="w-32 h-32 relative flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-[0_0_35px_rgba(99,102,241,0.5)]"
        >
          <motion.path
            d="M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
            fill="url(#strategyOrbGradient)"
            animate={{
              d: mode === "thinking"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C78,12 80,38 80,50 C80,62 70,82 50,82 C30,82 20,62 20,50 C20,38 22,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "warning"
                ? [
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z",
                    "M50,16 C68,18 80,28 80,46 C80,64 68,80 50,80 C32,80 20,64 20,46 C20,28 32,16 50,16 Z",
                    "M50,18 C65,18 78,32 78,46 C78,60 65,78 50,78 C35,78 22,60 22,46 C22,32 35,18 50,18 Z"
                  ]
                : mode === "celebrating"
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
              duration: mode === "thinking" ? 2.5 : mode === "warning" ? 1 : 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="strategyOrbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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

        {/* Core display Icon */}
        <span className="absolute z-10">
          {mode === "warning" && (
            <AlertTriangle className="w-5 h-5 text-white animate-bounce filter drop-shadow-[0_0_8px_#ef4444]" />
          )}
        </span>
      </motion.div>
    </div>
  );
}
