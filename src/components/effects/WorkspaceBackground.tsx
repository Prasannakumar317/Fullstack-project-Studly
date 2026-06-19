"use client";

import React, { useEffect, useRef } from "react";

export default function WorkspaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Collaboration network nodes
    interface CollabNode {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
    }

    const nodes: CollabNode[] = [];

    // Initialize collaboration network points
    for (let i = 0; i < 45; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? "rgba(6, 182, 212, " : "rgba(16, 185, 129, " // Cyan or Emerald
      });
    }

    let gridOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Digital Base fill
      ctx.fillStyle = "#010103";
      ctx.fillRect(0, 0, width, height);

      // 2. Moving Workstation Grids
      gridOffset += 0.08;
      if (gridOffset >= 80) gridOffset = 0;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.005)";
      ctx.lineWidth = 0.5;

      // Vertical grids
      for (let x = gridOffset; x < width; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal grids
      for (let y = gridOffset; y < height; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw neural collaboration connections (link close nodes)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        
        // Update nodes position
        n1.x += n1.speedX;
        n1.y += n1.speedY;

        // Bounce bounds check
        if (n1.x < 0 || n1.x > width) n1.speedX *= -1;
        if (n1.y < 0 || n1.y > height) n1.speedY *= -1;

        // Draw node
        ctx.fillStyle = `${n1.color}${n1.opacity})`;
        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect node to neighbors
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);

          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.07;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // 4. Draw Ambient Aurora spotlight gradients (Cyan & Emerald)
      const time = Date.now() * 0.0002;
      const x1 = width * 0.3 + Math.sin(time) * 110;
      const y1 = height * 0.4 + Math.cos(time * 0.8) * 80;
      const r1 = Math.min(width, height) * 0.5;

      const x2 = width * 0.7 + Math.cos(time * 0.9) * 100;
      const y2 = height * 0.6 + Math.sin(time * 1.1) * 120;
      const r2 = Math.min(width, height) * 0.55;

      // Cyan spotlight
      const cyanGlow = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      cyanGlow.addColorStop(0, "rgba(6, 182, 212, 0.03)");
      cyanGlow.addColorStop(0.5, "rgba(6, 182, 212, 0.01)");
      cyanGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      // Emerald spotlight
      const emeraldGlow = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      emeraldGlow.addColorStop(0, "rgba(16, 185, 129, 0.03)");
      emeraldGlow.addColorStop(0.5, "rgba(16, 185, 129, 0.01)");
      emeraldGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = emeraldGlow;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
