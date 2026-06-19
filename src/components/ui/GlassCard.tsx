"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: "blue" | "purple" | "cyan" | "emerald" | "none";
  interactive?: boolean;
}

export function GlassCard({
  children,
  className,
  glowColor = "blue",
  interactive = true,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactive) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  const glowColors = {
    blue: "rgba(59, 130, 246, 0.12)",
    purple: "rgba(168, 85, 247, 0.12)",
    cyan: "rgba(6, 182, 212, 0.12)",
    emerald: "rgba(16, 185, 129, 0.12)",
    none: "transparent",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "apple-glass relative rounded-2xl overflow-hidden p-6 transition-all duration-300",
        interactive && "hover:border-white/20 hover:bg-[#0e0e1a]/60 hover:-translate-y-1 hover:shadow-2xl",
        className
      )}
      {...props}
    >
      {/* Spotlight glow effect */}
      {interactive && isHovered && glowColor !== "none" && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, ${glowColors[glowColor]}, transparent 80%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
