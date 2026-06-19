"use client";

import React, { useEffect, useRef } from "react";

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  glowColor: string;
  type: "investor" | "satellite" | "particle";
  pulse: number;
}

export default function InvestorNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes: NetworkNode[] = [];
    const particles: Array<{
      x: number;
      y: number;
      speedY: number;
      char: string;
      opacity: number;
      size: number;
    }> = [];

    const currencySymbols = ["$", "€", "£", "¥", "₿", "₹"];

    // 1. Initialize Network Nodes (Constellation nodes)
    const nodeCount = Math.min(width > 768 ? 60 : 25, 80);
    for (let i = 0; i < nodeCount; i++) {
      const typeChance = Math.random();
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1.5,
        opacity: Math.random() * 0.4 + 0.15,
        glowColor: typeChance > 0.7 ? "#06b6d4" : typeChance > 0.4 ? "#a855f7" : "#10b981", // Cyan, Purple, Emerald
        type: typeChance > 0.85 ? "satellite" : "investor",
        pulse: Math.random() * Math.PI,
      });
    }

    // 2. Initialize Drifting Financial Particles
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        speedY: -(Math.random() * 0.6 + 0.2),
        char: currencySymbols[Math.floor(Math.random() * currencySymbols.length)],
        opacity: Math.random() * 0.15 + 0.03,
        size: Math.random() * 9 + 8,
      });
    }

    // Abstract Globe rotation values
    let globeAngle = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --- 1. Background Grid & Coordinates Mesh ---
      ctx.strokeStyle = "rgba(255, 255, 255, 0.008)";
      ctx.lineWidth = 1;
      const step = 60;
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

      // --- 2. Aurora Ambient Lighting Glows ---
      const radialGlow1 = ctx.createRadialGradient(
        width * 0.2,
        height * 0.3,
        0,
        width * 0.2,
        height * 0.3,
        width * 0.4
      );
      radialGlow1.addColorStop(0, "rgba(168, 85, 247, 0.02)"); // Purple
      radialGlow1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow1;
      ctx.fillRect(0, 0, width, height);

      const radialGlow2 = ctx.createRadialGradient(
        width * 0.8,
        height * 0.7,
        0,
        width * 0.8,
        height * 0.7,
        width * 0.4
      );
      radialGlow2.addColorStop(0, "rgba(6, 182, 212, 0.025)"); // Cyan
      radialGlow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow2;
      ctx.fillRect(0, 0, width, height);

      // --- 3. Rotating Digital Globe (abstract visualization on the right) ---
      const globeX = width > 1024 ? width * 0.82 : width * 0.5;
      const globeY = height * 0.6;
      const globeRadius = Math.min(width, height) * 0.26;

      globeAngle += 0.0012;

      ctx.lineWidth = 0.7;
      for (let i = 0; i < 7; i++) {
        const angleFactor = globeAngle + (i * Math.PI) / 7;
        const widthFactor = Math.sin(angleFactor);

        ctx.strokeStyle = `rgba(6, 182, 212, ${Math.abs(widthFactor) * 0.03 + 0.005})`;
        ctx.beginPath();
        ctx.ellipse(
          globeX,
          globeY,
          globeRadius * Math.abs(widthFactor),
          globeRadius,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Latitudes
        const latY = globeY + globeRadius * Math.cos((i * Math.PI) / 8 - Math.PI / 2);
        const latRad = globeRadius * Math.sin((i * Math.PI) / 8);
        ctx.strokeStyle = "rgba(168, 85, 247, 0.012)";
        ctx.beginPath();
        ctx.arc(globeX, latY, latRad, 0, Math.PI * 2);
        ctx.stroke();
      }

      // --- 4. Draw Financial Particles ---
      ctx.font = "bold 9px monospace";
      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        ctx.font = `bold ${p.size}px monospace`;
        ctx.fillStyle = `rgba(16, 185, 129, ${p.opacity})`; // Emerald
        ctx.fillText(p.char, p.x, p.y);
      });

      // --- 5. Draw Constellation Nodes & Moving Connection Lines ---
      nodes.forEach((node) => {
        // Move nodes
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off bounds
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Update pulse
        node.pulse += 0.015;
        const scaleGlow = Math.sin(node.pulse) * 4 + 6;

        // Draw node glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + scaleGlow, 0, Math.PI * 2);
        ctx.fillStyle = node.glowColor;
        ctx.globalAlpha = node.opacity * 0.18;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw core node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.type === "satellite" ? "#ffffff" : node.glowColor;
        ctx.globalAlpha = node.opacity * 0.9;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw connections between close nodes
        nodes.forEach((target) => {
          if (node === target) return;
          const dx = target.x - node.x;
          const dy = target.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = width > 768 ? 120 : 70;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.09;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.55;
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
