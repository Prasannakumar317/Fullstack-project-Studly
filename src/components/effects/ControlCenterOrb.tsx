"use client";
import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { 
  Activity, Cpu, Shield, Zap, Server, Brain, 
  AlertTriangle, Trophy 
} from "lucide-react";

export type ControlCenterOrbState = 
  | "monitoring"
  | "analyzing"
  | "protecting"
  | "optimizing"
  | "deploying"
  | "learning"
  | "warning"
  | "celebrating";

interface ControlCenterOrbProps {
  mode?: ControlCenterOrbState;
  explanationText?: string;
}

export default function ControlCenterOrb({ mode = "monitoring", explanationText }: ControlCenterOrbProps) {
  const controls = useAnimation();
  const [displayedText, setDisplayedText] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Dynamic breathing and rotation speeds based on the orb state
    if (mode === "monitoring") {
      controls.start({
        scale: [1, 1.05, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: { duration: 16, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "analyzing") {
      controls.start({
        scale: [1.02, 1.07, 1.02],
        rotate: [0, -120, -240, -360],
        transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "protecting") {
      controls.start({
        scale: [0.97, 1.02, 0.97],
        rotate: [0, 45, -45, 0],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "optimizing") {
      controls.start({
        scale: [1, 1.1, 1],
        rotate: [0, 180, 360],
        transition: { duration: 4, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "deploying") {
      controls.start({
        scale: [1.02, 1.08, 1.02],
        rotate: [0, 30, -30, 0],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "learning") {
      controls.start({
        scale: [1.01, 1.05, 1.01],
        rotate: [0, 60, 120, 180, 240, 300, 360],
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
      });
    } else if (mode === "warning") {
      controls.start({
        scale: [0.94, 1.06, 0.94],
        rotate: [0, 20, -20, 0],
        transition: { duration: 1.2, repeat: Infinity, ease: "linear" },
      });
    } else if (mode === "celebrating") {
      controls.start({
        scale: [1, 1.25, 1],
        rotate: [0, 360],
        transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
      });
    }
  }, [mode, controls]);

  // Dialogue text typing simulation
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
      case "monitoring":
        return ["#d946ef", "#f472b6", "#a21caf"]; // Pink / Fuchsia
      case "analyzing":
        return ["#3b82f6", "#60a5fa", "#1d4ed8"]; // Blue
      case "protecting":
        return ["#6366f1", "#818cf8", "#4338ca"]; // Indigo
      case "optimizing":
        return ["#06b6d4", "#22d3ee", "#0891b2"]; // Cyan
      case "deploying":
        return ["#f59e0b", "#fbbf24", "#d97706"]; // Gold
      case "learning":
        return ["#10b981", "#34d399", "#059669"]; // Emerald / Green
      case "warning":
        return ["#ef4444", "#f97316", "#dc2626"]; // Red / Orange
      case "celebrating":
        return ["#10b981", "#06b6d4", "#a855f7", "#ef4444"]; // Rainbow cycle
      default:
        return ["#d946ef", "#6366f1", "#06b6d4"];
    }
  };

  const getGlowShadow = () => {
    switch (mode) {
      case "monitoring": return "drop-shadow-[0_0_25px_rgba(217,70,239,0.45)]";
      case "analyzing": return "drop-shadow-[0_0_25px_rgba(59,130,246,0.45)]";
      case "protecting": return "drop-shadow-[0_0_25px_rgba(99,102,241,0.45)]";
      case "optimizing": return "drop-shadow-[0_0_25px_rgba(6,182,212,0.45)]";
      case "deploying": return "drop-shadow-[0_0_25px_rgba(245,158,11,0.45)]";
      case "learning": return "drop-shadow-[0_0_25px_rgba(16,185,129,0.45)]";
      case "warning": return "drop-shadow-[0_0_25px_rgba(239,68,68,0.55)]";
      case "celebrating": return "drop-shadow-[0_0_30px_rgba(168,85,247,0.55)]";
      default: return "drop-shadow-[0_0_25px_rgba(99,102,241,0.4)]";
    }
  };

  const getCenterIcon = () => {
    switch (mode) {
      case "monitoring": return <Activity className="w-5 h-5 text-white animate-pulse" />;
      case "analyzing": return <Cpu className="w-5 h-5 text-white animate-pulse" />;
      case "protecting": return <Shield className="w-5 h-5 text-white animate-pulse" />;
      case "optimizing": return <Zap className="w-5 h-5 text-white animate-pulse" />;
      case "deploying": return <Server className="w-5 h-5 text-white animate-pulse" />;
      case "learning": return <Brain className="w-5 h-5 text-white animate-pulse" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-white animate-bounce" />;
      case "celebrating": return <Trophy className="w-5 h-5 text-white animate-bounce" />;
      default: return <Activity className="w-5 h-5 text-white animate-pulse" />;
    }
  };

  return (
    <div className="relative w-40 h-40 flex items-center justify-center select-none z-20">
      
      {/* Ripple ring contours */}
      <AnimatePresence>
        {mode !== "warning" && (
          <div className="absolute w-full h-full pointer-events-none">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1.45, opacity: [0, 0.3, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full border border-white/5 ${
                mode === "optimizing" ? "border-cyan-500/20" :
                mode === "protecting" ? "border-indigo-500/20" :
                mode === "learning" ? "border-emerald-500/20" : "border-pink-500/20"
              }`}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Floating text dialog box */}
      <AnimatePresence>
        {explanationText && displayedText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, x: 15 }}
            className="absolute left-36 top-2 w-60 apple-glass p-3 bg-[#04040a]/95 border-white/10 rounded-2xl z-30 select-text text-left"
          >
            <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 border-b border-white/5 pb-1 mb-2 font-bold uppercase tracking-wider">
              <span>Core Intelligence</span>
              <span className={`animate-pulse ${
                mode === "warning" ? "text-red-400" :
                mode === "optimizing" ? "text-accent-cyan" : "text-accent-purple"
              }`}>System Live</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-300 font-mono">
              {displayedText}
              <span className="inline-block w-1.5 h-3 bg-accent-cyan ml-0.5 animate-pulse" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breathing SVG Orb */}
      <motion.div
        animate={controls}
        whileHover={{ scale: 1.05 }}
        className="w-24 h-24 relative flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className={`w-full h-full filter ${getGlowShadow()}`}
        >
          <motion.path
            d="M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
            fill="url(#controlOrbGradient)"
            animate={{
              d: mode === "monitoring"
                ? [
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z",
                    "M50,16 C78,12 80,38 80,50 C80,62 70,82 50,82 C30,82 20,62 20,50 C20,38 22,16 50,16 Z",
                    "M50,14 C75,18 84,32 84,50 C84,68 68,84 50,84 C32,84 16,68 16,50 C16,32 25,14 50,14 Z"
                  ]
                : mode === "optimizing"
                ? [
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z",
                    "M50,15 C68,10 82,30 82,48 C82,66 68,82 50,82 C32,82 18,66 18,48 C18,30 32,15 50,15 Z",
                    "M50,12 C72,12 88,24 88,48 C88,72 72,88 50,88 C28,88 12,72 12,48 C12,24 28,12 50,12 Z"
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
              duration: mode === "optimizing" ? 2 : mode === "warning" ? 1.4 : 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="controlOrbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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

        {/* Center state icon */}
        <span className="absolute z-10">
          {getCenterIcon()}
        </span>
      </motion.div>
    </div>
  );
}
