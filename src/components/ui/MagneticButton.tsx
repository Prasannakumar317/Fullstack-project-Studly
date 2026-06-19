"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glass" | "glow" | "link";
  size?: "sm" | "md" | "lg";
}

export function MagneticButton({
  children,
  className,
  variant = "glass",
  size = "md",
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  // Springs for magnetic translation effect
  const xSpring = useSpring(0, { stiffness: 120, damping: 15, mass: 0.6 });
  const ySpring = useSpring(0, { stiffness: 120, damping: 15, mass: 0.6 });

  // Dampen the translation to be subtle
  const x = useTransform(xSpring, (val) => val * 0.35);
  const y = useTransform(ySpring, (val) => val * 0.35);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    
    // Compute distance relative to the center of the button
    const relX = clientX - (left + width / 2);
    const relY = clientY - (top + height / 2);

    xSpring.set(relX);
    ySpring.set(relY);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    xSpring.set(0);
    ySpring.set(0);
  };

  const baseStyles = "relative inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 outline-none select-none cursor-pointer focus-visible:ring-2 focus-visible:ring-accent-blue/50";
  
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary: "bg-white text-black hover:bg-neutral-100 shadow-[0_4px_20px_rgba(255,255,255,0.15)]",
    secondary: "bg-neutral-900 text-white border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800",
    glass: "glass-panel bg-white/5 border-white/5 text-slate-200 hover:bg-white/10 hover:border-white/20",
    glow: "bg-radial-aurora border border-accent-blue/30 text-white hover:border-accent-blue/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]",
    link: "text-slate-400 hover:text-white bg-transparent",
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={cn(baseStyles, sizes[size], variants[variant], className)}
      {...props}
    >
      <motion.span style={{ x, y }} className="relative z-10 flex items-center gap-2">
        {children}
      </motion.span>
      {hovered && variant !== "link" && (
        <motion.span
          layoutId="buttonGlow"
          className="absolute inset-0 rounded-full bg-white/5 blur-sm -z-10"
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
        />
      )}
    </button>
  );
}
