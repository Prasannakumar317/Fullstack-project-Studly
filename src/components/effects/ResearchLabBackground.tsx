"use client";

import React, { useEffect, useRef } from "react";

export default function ResearchLabBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    const symbols = ["Σ", "λ", "Δ", "π", "f(x)", "θ", "Ω", "μ", "01", "10", "GTM", "TAM", "ROI"];
    const textParticles: { x: number; y: number; text: string; vy: number; size: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      mouseRef.current.x = canvas.width / 2;
      mouseRef.current.y = canvas.height / 2;
    };

    // Initialize floating math characters
    for (let i = 0; i < 20; i++) {
      textParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        text: symbols[Math.floor(Math.random() * symbols.length)],
        vy: -0.2 - Math.random() * 0.45,
        size: Math.random() * 9 + 8,
        opacity: Math.random() * 0.15 + 0.05,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.012;

      // Smooth mouse coordination
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      // Draw cybernetic laboratory background color
      ctx.fillStyle = "#010103";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw faint lab network grids
      ctx.strokeStyle = "rgba(168, 85, 247, 0.015)";
      ctx.lineWidth = 0.8;
      const step = 40;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw ambient light following mouse coordinates
      const ambientGlow = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        400
      );
      ambientGlow.addColorStop(0, "rgba(6, 182, 212, 0.06)");
      ambientGlow.addColorStop(0.5, "rgba(99, 102, 241, 0.02)");
      ambientGlow.addColorStop(1, "rgba(2, 2, 5, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw floating math symbols
      ctx.font = "monospace";
      textParticles.forEach((tp) => {
        tp.y += tp.vy;
        if (tp.y < -30) {
          tp.y = canvas.height + 30;
          tp.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = `rgba(168, 85, 247, ${tp.opacity})`;
        ctx.font = `${tp.size}px sans-serif`;
        ctx.fillText(tp.text, tp.x, tp.y);
      });

      // Draw rotating DNA double helix at the left side
      const hx = 100;
      const hy = canvas.height / 2;
      const hHeight = canvas.height * 0.7;
      const spacing = 15;
      ctx.lineWidth = 1.2;

      for (let y = -hHeight / 2; y < hHeight / 2; y += spacing) {
        const rad = y * 0.015 + time * 1.5;
        const width = 35;
        const x1 = hx + Math.sin(rad) * width;
        const x2 = hx - Math.sin(rad) * width;
        const cy = hy + y;

        // Faint connecting ladder rung
        ctx.strokeStyle = "rgba(6, 182, 212, 0.04)";
        ctx.beginPath();
        ctx.moveTo(x1, cy);
        ctx.lineTo(x2, cy);
        ctx.stroke();

        // Helix strand dots
        ctx.fillStyle = "rgba(6, 182, 212, 0.28)";
        ctx.beginPath();
        ctx.arc(x1, cy, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(168, 85, 247, 0.28)";
        ctx.beginPath();
        ctx.arc(x2, cy, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw circuits paths (fixed tracks that light up)
      ctx.strokeStyle = "rgba(99, 102, 241, 0.03)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      // Track 1
      ctx.moveTo(canvas.width - 300, 0);
      ctx.lineTo(canvas.width - 300, 150);
      ctx.lineTo(canvas.width - 150, 300);
      ctx.lineTo(canvas.width, 300);
      ctx.stroke();

      // Track 2
      ctx.beginPath();
      ctx.moveTo(0, canvas.height - 200);
      ctx.lineTo(200, canvas.height - 200);
      ctx.lineTo(350, canvas.height - 50);
      ctx.lineTo(canvas.width, canvas.height - 50);
      ctx.stroke();

      // Running light dot on circuit paths
      const lightOffset = (time * 80) % 700;
      ctx.fillStyle = "rgba(6, 182, 212, 0.4)";
      ctx.beginPath();
      if (lightOffset < 150) {
        ctx.arc(canvas.width - 300, lightOffset, 3.5, 0, Math.PI * 2);
      } else if (lightOffset < 362) {
        const t = (lightOffset - 150) / 212;
        ctx.arc(
          canvas.width - 300 + t * 150,
          150 + t * 150,
          3.5,
          0,
          Math.PI * 2
        );
      } else {
        const t = (lightOffset - 362) / 338;
        ctx.arc(canvas.width - 150 + t * 150, 300, 3.5, 0, Math.PI * 2);
      }
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
