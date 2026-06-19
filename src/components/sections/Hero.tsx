"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, ArrowUpRight, CheckCircle2, TrendingUp, Users, Award, Shield, Sparkles } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";
import { GlassCard } from "../ui/GlassCard";
import Link from "next/link";
import gsap from "gsap";

// Animated Counter Component
function Counter({ value, suffix = "", duration = 1500 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Mouse positions for 3D parallax on the floating cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 22 };
  const cardX1 = useSpring(useTransform(mouseX, [-400, 400], [-20, 20]), springConfig);
  const cardY1 = useSpring(useTransform(mouseY, [-400, 400], [-20, 20]), springConfig);

  const cardX2 = useSpring(useTransform(mouseX, [-400, 400], [25, -25]), springConfig);
  const cardY2 = useSpring(useTransform(mouseY, [-400, 400], [25, -25]), springConfig);

  const cardX3 = useSpring(useTransform(mouseX, [-400, 400], [-30, 30]), springConfig);
  const cardY3 = useSpring(useTransform(mouseY, [-400, 400], [30, -30]), springConfig);

  const cardX4 = useSpring(useTransform(mouseX, [-400, 400], [35, -35]), springConfig);
  const cardY4 = useSpring(useTransform(mouseY, [-400, 400], [-35, 35]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // GSAP animations for the SVG node network
    if (svgRef.current) {
      const paths = svgRef.current.querySelectorAll(".connection-line");
      const nodes = svgRef.current.querySelectorAll(".network-node");

      // Pulsing nodes
      gsap.to(nodes, {
        scale: 1.15,
        opacity: 0.95,
        duration: "random(1.5, 2.5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.15,
          from: "random",
        },
      });

      // Flowing dashes along lines
      paths.forEach((path) => {
        const length = (path as SVGPathElement).getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: "random(2.5, 5)",
          repeat: -1,
          ease: "none",
          delay: "random(0, 2)",
        });
      });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background Lights */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-accent-blue/8 blur-[130px] animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-accent-purple/8 blur-[130px] animate-pulse-slow [animation-delay:3s]" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 text-accent-blue text-xs font-semibold mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
            Active Platform Room: Startup Universe
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-white"
          >
            AI-Powered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan text-glow-blue">
              Founder Operating System
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-slate-400 mt-6 max-w-lg leading-relaxed font-medium"
          >
            Everything founders need to validate ideas, build roadmaps, discover funding, and connect with VCs on one intelligent workspace.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mt-8 w-full sm:w-auto"
          >
            <Link href="/auth/register" className="w-full sm:w-auto">
              <MagneticButton variant="primary" size="lg" className="w-full shadow-lg shadow-accent-blue/15">
                Start Building <ArrowUpRight className="ml-1" size={18} />
              </MagneticButton>
            </Link>
            <a href="#ai-demo" className="w-full sm:w-auto">
              <MagneticButton variant="glass" size="lg" className="w-full">
                <Play className="mr-2 text-accent-blue fill-accent-blue/20" size={16} /> Watch Demo
              </MagneticButton>
            </a>
          </motion.div>

          {/* Core Dashboard Statistics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 border-t border-white/5 pt-8 w-full select-none"
          >
            <div>
              <div className="text-xl md:text-2xl font-black text-white">
                <Counter value={14200} suffix="+" />
              </div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Founders Active</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black text-white">
                <Counter value={42} suffix="M+" />
              </div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Grants Identified</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black text-white">
                <Counter value={1800} suffix="+" />
              </div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Premium Mentors</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black text-white">
                <Counter value={85} suffix="K+" />
              </div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">AI Reports Done</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Premium Holographic SVG startup ecosystem and floating cards */}
        <div className="lg:col-span-6 relative w-full aspect-square flex items-center justify-center">
          
          {/* Futuristic Cybernetic SVG Network */}
          <div className="absolute inset-0 z-0">
            <svg
              ref={svgRef}
              viewBox="0 0 500 500"
              className="w-full h-full opacity-50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Rotating Hologram Rings */}
              <circle cx="250" cy="250" r="140" stroke="rgba(99, 102, 241, 0.05)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="250" cy="250" r="100" stroke="rgba(6, 182, 212, 0.05)" strokeWidth="0.8" />
              <circle cx="250" cy="250" r="60" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />

              {/* Connection lines */}
              <path id="path1" className="connection-line" d="M100 120 L250 250" stroke="url(#blue-gradient)" strokeWidth="1.5" />
              <path id="path2" className="connection-line" d="M400 100 L250 250" stroke="url(#purple-gradient)" strokeWidth="1.5" />
              <path id="path3" className="connection-line" d="M120 380 L250 250" stroke="url(#cyan-gradient)" strokeWidth="1.5" />
              <path id="path4" className="connection-line" d="M380 400 L250 250" stroke="url(#emerald-gradient)" strokeWidth="1.5" />
              <path id="path5" className="connection-line" d="M100 120 L400 100" stroke="rgba(255,255,255,0.02)" strokeWidth="0.8" />
              <path id="path6" className="connection-line" d="M120 380 L380 400" stroke="rgba(255,255,255,0.02)" strokeWidth="0.8" />

              {/* Glowing nodes */}
              <circle cx="250" cy="250" r="16" fill="#020205" stroke="url(#center-gradient)" strokeWidth="3.5" className="network-node" />
              <circle cx="100" cy="120" r="8" fill="#3b82f6" fillOpacity="0.85" className="network-node" />
              <circle cx="400" cy="100" r="8" fill="#a855f7" fillOpacity="0.85" className="network-node" />
              <circle cx="120" cy="380" r="8" fill="#06b6d4" fillOpacity="0.85" className="network-node" />
              <circle cx="380" cy="400" r="8" fill="#10b981" fillOpacity="0.85" className="network-node" />

              {/* Gradients */}
              <defs>
                <linearGradient id="blue-gradient" x1="100" y1="120" x2="250" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient id="purple-gradient" x1="400" y1="100" x2="250" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
                <linearGradient id="cyan-gradient" x1="120" y1="380" x2="250" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="emerald-gradient" x1="380" y1="400" x2="250" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <radialGradient id="center-gradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          {/* Floating Apple Vision Pro Glass Panels */}
          
          {/* Card 1: Startup Health Index */}
          <motion.div
            style={{ x: cardX1, y: cardY1 }}
            className="absolute top-[8%] left-[2%] w-[210px] z-10 pointer-events-auto select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="apple-glass apple-glass-hover p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center text-accent-blue">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Viability Score</div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                    94.2% Passed <CheckCircle2 size={12} className="text-accent-emerald" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Grants Radar */}
          <motion.div
            style={{ x: cardX2, y: cardY2 }}
            className="absolute top-[5%] right-[2%] w-[220px] z-10 pointer-events-auto select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="apple-glass apple-glass-hover p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-purple/15 border border-accent-purple/30 flex items-center justify-center text-accent-purple">
                  <Award size={16} />
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Grants Match</div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    $275,000 NSF SBIR
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Mentorship Vetting */}
          <motion.div
            style={{ x: cardX3, y: cardY3 }}
            className="absolute bottom-[10%] left-[5%] w-[210px] z-10 pointer-events-auto select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <div className="apple-glass apple-glass-hover p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan">
                  <Users size={16} />
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Mentor Pool</div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    12 Vetted Advisors
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: AI Copilot Assistant */}
          <motion.div
            style={{ x: cardX4, y: cardY4 }}
            className="absolute bottom-[8%] right-[2%] w-[230px] z-10 pointer-events-auto select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <div className="apple-glass apple-glass-hover p-4">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-accent-emerald/15 border border-accent-emerald/30 flex items-center justify-center text-accent-emerald shrink-0 mt-0.5">
                  <Shield size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Assistant</div>
                  <p className="text-[10px] text-slate-300 mt-1 leading-normal italic font-semibold truncate">
                    "Series-A Roadmap loaded."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
