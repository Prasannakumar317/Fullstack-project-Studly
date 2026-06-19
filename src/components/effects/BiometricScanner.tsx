"use client";

import React from "react";
import { motion } from "framer-motion";

export default function BiometricScanner() {
  return (
    <div className="relative w-full max-w-[280px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Biometric SVG Scanner */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-accent-cyan opacity-80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Swirling Outer Tracks */}
        <motion.circle
          cx="100"
          cy="100"
          r="85"
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth="1.2"
          strokeDasharray="10 25"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity }}
        />
        <motion.circle
          cx="100"
          cy="100"
          r="75"
          stroke="rgba(168, 85, 247, 0.25)"
          strokeWidth="1"
          strokeDasharray="40 10 5 10"
          animate={{ rotate: -360 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity }}
        />

        {/* Outer Tech Brackets */}
        <path d="M 40,25 A 85,85 0 0,0 25,40" stroke="var(--accent-cyan)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 160,25 A 85,85 0 0,1 175,40" stroke="var(--accent-cyan)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 40,175 A 85,85 0 0,1 25,160" stroke="var(--accent-cyan)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 160,175 A 85,85 0 0,0 175,160" stroke="var(--accent-cyan)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Biometric Face Landmark Mesh nodes */}
        <g stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.5">
          {/* Facial lines */}
          <line x1="100" y1="55" x2="75" y2="80" />
          <line x1="100" y1="55" x2="125" y2="80" />
          <line x1="75" y1="80" x2="85" y2="110" />
          <line x1="125" y1="80" x2="115" y2="110" />
          <line x1="85" y1="110" x2="100" y2="135" />
          <line x1="115" y1="110" x2="100" y2="135" />
          
          <line x1="75" y1="80" x2="125" y2="80" />
          <line x1="85" y1="110" x2="115" y2="110" />
          
          {/* Connection lines to ears/jaw */}
          <line x1="75" y1="80" x2="55" y2="95" />
          <line x1="125" y1="80" x2="145" y2="95" />
          <line x1="85" y1="110" x2="60" y2="130" />
          <line x1="115" y1="110" x2="140" y2="130" />
          <line x1="100" y1="135" x2="100" y2="155" />
          
          <line x1="55" y1="95" x2="60" y2="130" />
          <line x1="145" y1="95" x2="140" y2="130" />
          <line x1="60" y1="130" x2="100" y2="155" />
          <line x1="140" y1="130" x2="100" y2="155" />
        </g>

        {/* Pulsing Landmarks */}
        <g fill="var(--accent-cyan)">
          <circle cx="100" cy="55" r="3" />
          <circle cx="75" cy="80" r="3" />
          <circle cx="125" cy="80" r="3" />
          <circle cx="85" cy="110" r="3" />
          <circle cx="115" cy="110" r="3" />
          <circle cx="100" cy="135" r="3" />
          
          {/* Side nodes */}
          <circle cx="55" cy="95" r="2" fill="var(--accent-purple)" />
          <circle cx="145" cy="95" r="2" fill="var(--accent-purple)" />
          <circle cx="60" cy="130" r="2" fill="var(--accent-purple)" />
          <circle cx="140" cy="130" r="2" fill="var(--accent-purple)" />
          <circle cx="100" cy="155" r="2.5" fill="var(--accent-cyan)" />
        </g>

        {/* Sweeping Laser Scan Line */}
        <motion.g
          animate={{ y: [40, 160, 40] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        >
          {/* Glowing laser line */}
          <line x1="40" y1="0" x2="160" y2="0" stroke="var(--accent-cyan)" strokeWidth="1.8" />
          {/* Underlay glow */}
          <polygon
            points="40,0 160,0 150,15 50,15"
            fill="url(#laser-glow)"
            opacity="0.35"
          />
        </motion.g>

        <defs>
          <linearGradient id="laser-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-cyan)" />
            <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Real-time scanner state indicator */}
      <div className="absolute bottom-2 font-mono text-[9px] text-accent-cyan font-bold tracking-[0.2em] animate-pulse">
        CYBER_ID: SCANNING...
      </div>
    </div>
  );
}
