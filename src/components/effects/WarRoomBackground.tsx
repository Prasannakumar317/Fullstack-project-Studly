"use client";

import React, { useEffect, useRef } from "react";

export default function WarRoomBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const indicators = ["CAC", "LTV", "MRR", "ARR", "CAGR", "SOM", "SAM", "TAM", "VC", "ROI", "$", "📈", "%,", "SAFE"];
    const businessParticles: {
      x: number;
      y: number;
      text: string;
      vy: number;
      vx: number;
      size: number;
      opacity: number;
      rotation: number;
      rotSpeed: number;
    }[] = [];

    // Grid coordinates
    const gridLinesCount = 28;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      mouseRef.current.x = canvas.width / 2;
      mouseRef.current.y = canvas.height / 2;
      mouseRef.current.targetX = canvas.width / 2;
      mouseRef.current.targetY = canvas.height / 2;
    };

    // Initialize business data particles
    for (let i = 0; i < 24; i++) {
      businessParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        text: indicators[Math.floor(Math.random() * indicators.length)],
        vy: -0.15 - Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 8 + 8,
        opacity: Math.random() * 0.12 + 0.04,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008,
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
      time += 0.008;

      // Mouse smoothing
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Immersive background fill
      ctx.fillStyle = "#010103";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw active background radial glow following mouse cursor
      const cursorGlow = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        450
      );
      cursorGlow.addColorStop(0, "rgba(99, 102, 241, 0.07)"); // Soft Indigo
      cursorGlow.addColorStop(0.5, "rgba(6, 182, 212, 0.03)"); // Soft Cyan
      cursorGlow.addColorStop(1, "rgba(1, 1, 3, 0)");
      ctx.fillStyle = cursorGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 2.5D perspective boardroom network grid (horizontal vanishing lines)
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.35; // Vanishing point
      
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = "rgba(99, 102, 241, 0.03)";

      // Perspective lines projecting out from vanishing point cy
      for (let i = 0; i <= gridLinesCount; i++) {
        const angle = (Math.PI * i) / gridLinesCount;
        const targetX = cx + Math.cos(angle) * canvas.width * 1.5;
        const targetY = cy + Math.sin(angle) * canvas.height * 1.5;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
      }

      // Moving horizontal bars simulating forward motion through grid
      ctx.strokeStyle = "rgba(6, 182, 212, 0.025)";
      const depthSteps = 12;
      const speedOffset = (time * 1.5) % 1;
      
      for (let i = 0; i < depthSteps; i++) {
        const progress = (i + speedOffset) / depthSteps;
        // Exponential scale factor for 3D perspective spacing
        const radius = Math.pow(progress, 2.5) * canvas.width * 1.2;
        
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI, false);
        ctx.stroke();
      }

      // Draw floating business symbol matrices
      businessParticles.forEach((bp) => {
        bp.y += bp.vy;
        bp.x += bp.vx;
        bp.rotation += bp.rotSpeed;

        if (bp.y < -30) {
          bp.y = canvas.height + 30;
          bp.x = Math.random() * canvas.width;
        }
        if (bp.x < -30 || bp.x > canvas.width + 30) {
          bp.vx *= -1;
        }

        ctx.save();
        ctx.translate(bp.x, bp.y);
        ctx.rotate(bp.rotation);
        ctx.fillStyle = `rgba(6, 182, 212, ${bp.opacity})`;
        ctx.font = `bold ${bp.size}px monospace`;
        ctx.fillText(bp.text, 0, 0);
        ctx.restore();
      });

      // Ambient scan pulse sweep
      const scanY = (time * 80) % (canvas.height + 200) - 100;
      const scanGrad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      scanGrad.addColorStop(0, "rgba(6, 182, 212, 0)");
      scanGrad.addColorStop(0.5, "rgba(6, 182, 212, 0.012)");
      scanGrad.addColorStop(1, "rgba(6, 182, 212, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 60, canvas.width, 120);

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
