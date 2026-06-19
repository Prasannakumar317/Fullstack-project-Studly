"use client";

import React, { useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";

interface ValidationOrbProps {
  mode?: "idle" | "listening" | "scanning";
}

export default function ValidationOrb({ mode = "idle" }: ValidationOrbProps) {
  const controls = useAnimation();

  useEffect(() => {
    if (mode === "idle") {
      controls.start({
        scale: [1, 1.06, 1],
        rotate: [0, 90, 180, 270, 360],
        transition: {
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        },
      });
    } else if (mode === "listening") {
      controls.start({
        scale: [1.02, 1.12, 1.02],
        rotate: [0, -180, -360],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      });
    } else if (mode === "scanning") {
      controls.start({
        scale: [1.1, 1.25, 1.1],
        rotate: [0, 360],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        },
      });
    }
  }, [mode, controls]);

  return (
    <div className="relative w-40 h-40 flex items-center justify-center select-none z-20">
      
      {/* Outer Scanning Ring (Only visible in scanning mode) */}
      <AnimatePresence>
        {mode === "scanning" && (
          <>
            {/* Outer Hologram Tracker */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.45, opacity: [0, 0.4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-full h-full rounded-full border border-accent-cyan/40"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.6, opacity: [0, 0.3, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
              className="absolute w-full h-full rounded-full border border-accent-purple/30"
            />

            {/* Sweep Scan line overlay inside Orb container */}
            <motion.div
              initial={{ y: -60 }}
              animate={{ y: 60 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[140px] h-[1.5px] bg-accent-cyan shadow-[0_0_12px_var(--accent-cyan)] z-30"
            />
          </>
        )}
      </AnimatePresence>

      {/* Orbiting particles (Visible in listening/scanning mode) */}
      {(mode === "listening" || mode === "scanning") && (
        <div className="absolute w-full h-full pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: mode === "scanning" ? 1.5 : 4, repeat: Infinity, ease: "linear" }}
            className="w-full h-full relative"
          >
            {/* Sub-node 1 */}
            <span className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--accent-cyan)]" />
            {/* Sub-node 2 */}
            <span className="absolute top-1/2 right-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent-purple shadow-[0_0_10px_var(--accent-purple)]" />
          </motion.div>
        </div>
      )}

      {/* Main Breathing Morphing Orb Container */}
      <motion.div
        animate={controls}
        whileHover={{ scale: 1.08 }}
        className="w-28 h-28 relative flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-[0_0_30px_rgba(168,85,247,0.45)]"
        >
          {/* Morphing gradient shape */}
          <motion.path
            d="M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
            fill="url(#orbGradient)"
            animate={{
              d: mode === "scanning"
                ? [
                    "M50,15 C72,18 85,32 85,50 C85,68 68,85 50,85 C32,85 15,68 15,50 C15,32 28,15 50,15 Z",
                    "M50,18 C78,15 82,38 82,50 C82,62 72,82 50,82 C28,82 18,62 18,50 C18,38 22,18 50,18 Z",
                    "M50,15 C72,18 85,32 85,50 C85,68 68,85 50,85 C32,85 15,68 15,50 C15,32 28,15 50,15 Z"
                  ]
                : mode === "listening"
                ? [
                    "M50,15 C65,18 80,30 80,48 C80,66 65,80 50,80 C35,80 20,66 20,48 C20,30 35,15 50,15 Z",
                    "M50,18 C72,12 85,35 85,48 C85,61 68,82 50,82 C32,82 15,61 15,48 C15,35 28,18 50,18 Z",
                    "M50,15 C65,18 80,30 80,48 C80,66 65,80 50,80 C35,80 20,66 20,48 C20,30 35,15 50,15 Z"
                  ]
                : [
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z",
                    "M50,17 C70,14 85,32 85,46 C85,60 70,80 50,80 C30,80 15,60 15,46 C15,32 30,17 50,17 Z",
                    "M50,15 C68,15 82,28 82,46 C82,64 68,82 50,82 C32,82 18,64 18,46 C18,28 32,15 50,15 Z"
                  ]
            }}
            transition={{
              duration: mode === "scanning" ? 1.5 : 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="orbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="35%" stopColor="#a855f7" />
              <stop offset="70%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>

        {/* Faint Center Cyber Core Dot */}
        <span className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#ffffff]" />
      </motion.div>
    </div>
  );
}
