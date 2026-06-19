"use client";

import React, { useEffect, useRef } from "react";

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  glowColor: string;
  type: "expert" | "neural" | "concept";
  pulse: number;
}

export default function MentorNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes: ConstellationNode[] = [];
    const particles: Array<{
      x: number;
      y: number;
      speedY: number;
      char: string;
      opacity: number;
      size: number;
      vx: number;
    }> = [];

    const knowledgeSymbols = ["📚", "💡", "🧠", "💻", "📈", "⚙️", "⚛️", "φ", "Σ", "Ω"];

    // 1. Initialize Neural Network Nodes
    const nodeCount = Math.min(width > 768 ? 50 : 20, 70);
    for (let i = 0; i < nodeCount; i++) {
      const typeChance = Math.random();
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1.5,
        opacity: Math.random() * 0.3 + 0.15,
        glowColor: typeChance > 0.7 ? "#ec4899" : typeChance > 0.4 ? "#06b6d4" : "#a855f7", // Rose, Cyan, Purple
        type: typeChance > 0.8 ? "expert" : "concept",
        pulse: Math.random() * Math.PI,
      });
    }

    // 2. Initialize Drifting Knowledge Particles
    for (let i = 0; i < 20; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        speedY: -(Math.random() * 0.45 + 0.15),
        vx: (Math.random() - 0.5) * 0.1,
        char: knowledgeSymbols[Math.floor(Math.random() * knowledgeSymbols.length)],
        opacity: Math.random() * 0.15 + 0.02,
        size: Math.random() * 8 + 8,
      });
    }

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --- 1. Background Grid ---
      ctx.strokeStyle = "rgba(255, 255, 255, 0.007)";
      ctx.lineWidth = 1;
      const step = 70;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // --- 2. Soft Aurora Gradients (moving ambient lights) ---
      const time = Date.now() * 0.0003;
      const glowX1 = width * 0.3 + Math.sin(time) * width * 0.1;
      const glowY1 = height * 0.4 + Math.cos(time) * height * 0.1;
      const glowX2 = width * 0.7 + Math.cos(time * 0.8) * width * 0.1;
      const glowY2 = height * 0.6 + Math.sin(time * 0.8) * height * 0.1;

      const radialGlow1 = ctx.createRadialGradient(glowX1, glowY1, 0, glowX1, glowY1, width * 0.35);
      radialGlow1.addColorStop(0, "rgba(168, 85, 247, 0.02)"); // Purple
      radialGlow1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow1;
      ctx.fillRect(0, 0, width, height);

      const radialGlow2 = ctx.createRadialGradient(glowX2, glowY2, 0, glowX2, glowY2, width * 0.35);
      radialGlow2.addColorStop(0, "rgba(6, 182, 212, 0.015)"); // Cyan
      radialGlow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow2;
      ctx.fillRect(0, 0, width, height);

      const radialGlow3 = ctx.createRadialGradient(width * 0.5, height * 0.2, 0, width * 0.5, height * 0.2, width * 0.3);
      radialGlow3.addColorStop(0, "rgba(236, 72, 153, 0.01)"); // Rose
      radialGlow3.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow3;
      ctx.fillRect(0, 0, width, height);

      // --- 3. Draw Knowledge Particles ---
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.vx;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        ctx.font = `${p.size}px sans-serif`;
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fillText(p.char, p.x, p.y);
      });

      // --- 4. Draw Constellation Graph ---
      nodes.forEach((node) => {
        // Move node
        node.x += node.vx;
        node.y += node.vy;

        // Bounce
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Pulse size
        node.pulse += 0.012;
        const currentGlow = Math.sin(node.pulse) * 3 + 5;

        // Draw Glow Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + currentGlow, 0, Math.PI * 2);
        ctx.fillStyle = node.glowColor;
        ctx.globalAlpha = node.opacity * 0.15;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw Core Node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.type === "expert" ? "#ffffff" : node.glowColor;
        ctx.globalAlpha = node.opacity * 0.85;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw Connections
        nodes.forEach((target) => {
          if (node === target) return;
          const dx = target.x - node.x;
          const dy = target.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = width > 768 ? 130 : 80;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.075;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#020205]"
    />
  );
}
