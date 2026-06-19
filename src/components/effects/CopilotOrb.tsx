"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { Sparkles, AlertTriangle, Mic, Volume2 } from "lucide-react";

export type CopilotOrbState = "thinking" | "listening" | "success" | "warning" | "generating" | "idle";

interface CopilotOrbProps {
  mode?: CopilotOrbState;
  textBrief?: string;
}

export default function CopilotOrb({ mode = "idle", textBrief }: CopilotOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Morphing breathing cycles custom-tailored to Copilot states
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.06, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 14, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "thinking") {
      controls.start({
        scale: [1, 1.12, 1],
        rotate: [0, -180, -360],
        transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "listening") {
      controls.start({
        scale: [1, 1.18, 1],
        rotate: [0, 360],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "success") {
      controls.start({
        scale: [1, 1.25, 1],
        rotate: [0, 120, 240, 360],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "warning") {
      controls.start({
        scale: [0.95, 1.05, 0.95],
        rotate: [0, 25, -25, 0],
        transition: { duration: 1.6, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "generating") {
      controls.start({
        scale: [1.05, 1.15, 1.05],
        rotate: [0, 360],
        transition: { duration: 2.2, repeat: Infinity, ease: "linear" },
      });
    }
  }, [mode, controls]);

  // Typing simulator effect
  useEffect(() => {
    if (typingTimer.current) clearInterval(typingTimer.current);

    if (textBrief) {
      setDisplayedText("");
      let i = 0;
      typingTimer.current = setInterval(() => {
        setDisplayedText((prev) => prev + textBrief.charAt(i));
        i++;
        if (i >= textBrief.length) {
          if (typingTimer.current) clearInterval(typingTimer.current);
        }
      }, 15);
    } else {
      setDisplayedText("");
    }

    return () => {
      if (typingTimer.current) clearInterval(typingTimer.current);
    };
  }, [textBrief]);

  // Resolve gradients colors
  const getGradientColors = () => {
    switch (mode) {
      case "thinking":
        return ["#2563eb", "#3b82f6", "#60a5fa"]; // Blue
      case "listening":
        return ["#ffffff", "#e2e8f0", "#94a3b8"]; // White / Silver
      case "success":
        return ["#10b981", "#34d399", "#059669"]; // Green
      case "warning":
        return ["#f97316", "#fb923c", "#ea580c"]; // Orange
      case "generating":
        return ["#8b5cf6", "#a855f7", "#ec4899"]; // Purple / Magenta
      case "idle":
      default:
        return ["#3b82f6", "#8b5cf6", "#06b6d4"]; // Multi
    }
  };

  return (
    <div className="relative w-44 h-44 flex items-center justify-center select-none z-20">
      
      {/* Dynamic Laser rays projection (generating mode) */}
      <AnimatePresence>
        {mode === "generating" && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[350px] h-[350px] pointer-events-none z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-25">
              <motion.path
                d="M50 50 L20 100 M50 50 L80 100"
                stroke="url(#copilotLaser)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                exit={{ pathLength: 0 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              />
              <defs>
                <linearGradient id="copilotLaser" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Sparkles (success mode) */}
      <AnimatePresence>
        {mode === "success" && (
          <div className="absolute w-[200px] h-[200px] pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1.3, 0],
                  opacity: [1, 0.8, 0],
                  x: Math.sin((i * Math.PI) / 3) * 75 + (Math.random() - 0.5) * 15,
                  y: Math.cos((i * Math.PI) / 3) * 75 + (Math.random() - 0.5) * 15,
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

      {/* Warning aura ripples (warning mode) */}
      <AnimatePresence>
        {mode === "warning" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 0.4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-orange-500/40"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Interactive voice ripple waveform waves (listening mode) */}
      <AnimatePresence>
        {mode === "listening" && (
          <div className="absolute w-full h-full pointer-events-none flex items-center justify-center">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.9, opacity: 0.6 }}
                animate={{ scale: 1.4 + i * 0.15, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
                className="absolute w-32 h-32 rounded-full border border-white/30"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Floating HUD Bubble Dialogue */}
      <AnimatePresence>
        {displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className="absolute left-48 top-4 w-72 apple-glass p-4 bg-[#08080f]/95 z-30 select-text"
          >
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Co-Founder Stream</span>
              <span className={mode === "warning" ? "text-orange-400" : "text-accent-cyan"}>
                {mode.toUpperCase()}
              </span>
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
        className="w-28 h-28 relative flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-[0_0_30px_rgba(59,130,246,0.45)]"
        >
          <motion.path
            d="M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
            fill="url(#copilotOrbGradient)"
            animate={{
              d: mode === "thinking"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C78,12 80,38 80,50 C80,62 70,82 50,82 C30,82 20,62 20,50 C20,38 22,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "listening"
                ? [
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z",
                    "M50,12 C72,16 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z",
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
                  ]
                : mode === "warning"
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
              duration: mode === "listening" ? 1.5 : mode === "warning" ? 1.2 : 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="copilotOrbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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

        {/* Center Icons */}
        <span className="absolute z-10 pointer-events-none">
          {mode === "warning" && (
            <AlertTriangle className="w-5 h-5 text-white animate-bounce filter drop-shadow-[0_0_8px_#ea580c]" />
          )}
          {mode === "listening" && (
            <Mic className="w-5 h-5 text-black animate-pulse" />
          )}
        </span>
      </motion.div>
    </div>
  );
}
