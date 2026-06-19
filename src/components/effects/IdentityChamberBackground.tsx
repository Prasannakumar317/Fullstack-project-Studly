"use client";

import React, { useEffect, useRef } from "react";

export default function IdentityChamberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;
    const particles: { x: number; y: number; r: number; speed: number; angle: number; dist: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Initialize swirling data particles
    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 45; i++) {
        particles.push({
          x: 0,
          y: 0,
          r: Math.random() * 1.5 + 0.8,
          speed: (Math.random() * 0.01 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
          angle: Math.random() * Math.PI * 2,
          dist: Math.random() * 180 + 80,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Relative distance from center
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.rx = (e.clientX - cx) / cx; // -1 to 1
      mouseRef.current.ry = (e.clientY - cy) / cy; // -1 to 1
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    resize();
    initParticles();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw cybernetic scanlines background
      ctx.strokeStyle = "rgba(99, 102, 241, 0.012)";
      ctx.lineWidth = 1;
      for (let y = 0; y < canvas.height; y += 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw subtle mouse glowing coordinates
      const radialGlow = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        250
      );
      radialGlow.addColorStop(0, "rgba(168, 85, 247, 0.06)");
      radialGlow.addColorStop(1, "rgba(2, 2, 5, 0)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      angle += 0.004;

      // Draw 3D-like perspective energy rings at the center
      const ringCount = 3;
      for (let r = 0; r < ringCount; r++) {
        ctx.save();
        ctx.translate(cx + mouseRef.current.rx * 25, cy + mouseRef.current.ry * 25);
        ctx.rotate(angle * (r === 1 ? -1.2 : 0.8) + (r * Math.PI) / 3);
        ctx.scale(1.5, 0.45); // Oval perspective

        ctx.beginPath();
        ctx.arc(0, 0, 160 + r * 35, 0, Math.PI * 2);
        ctx.lineWidth = r === 0 ? 1.5 : 0.8;
        const colorGrad = ctx.createLinearGradient(-150, 0, 150, 0);
        colorGrad.addColorStop(0, "rgba(6, 182, 212, 0.02)");
        colorGrad.addColorStop(0.5, "rgba(168, 85, 247, 0.22)");
        colorGrad.addColorStop(1, "rgba(59, 130, 246, 0.02)");
        ctx.strokeStyle = colorGrad;
        ctx.stroke();
        ctx.restore();
      }

      // Draw swirling neural data particles
      particles.forEach((p) => {
        p.angle += p.speed;
        // Apply 3D perspective to positions
        const xOffset = Math.cos(p.angle) * p.dist * 1.5;
        const yOffset = Math.sin(p.angle) * p.dist * 0.45;
        
        // Tilt relative to mouse position
        const rx = cx + xOffset + mouseRef.current.rx * 30;
        const ry = cy + yOffset + mouseRef.current.ry * 30;

        ctx.beginPath();
        ctx.arc(rx, ry, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.speed > 0 ? "rgba(168, 85, 247, 0.6)" : "rgba(6, 182, 212, 0.6)";
        ctx.fill();
        
        // Faint glowing aura on nodes
        ctx.beginPath();
        ctx.arc(rx, ry, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = p.speed > 0 ? "rgba(168, 85, 247, 0.12)" : "rgba(6, 182, 212, 0.12)";
        ctx.fill();
      });

      // Draw central holographic sphere
      const sphereRad = 45;
      const sphereGrad = ctx.createRadialGradient(
        cx + mouseRef.current.rx * 15,
        cy + mouseRef.current.ry * 15,
        0,
        cx + mouseRef.current.rx * 15,
        cy + mouseRef.current.ry * 15,
        sphereRad
      );
      sphereGrad.addColorStop(0, "rgba(168, 85, 247, 0.28)");
      sphereGrad.addColorStop(0.5, "rgba(59, 130, 246, 0.12)");
      sphereGrad.addColorStop(1, "rgba(6, 182, 212, 0.02)");
      
      ctx.beginPath();
      ctx.arc(cx + mouseRef.current.rx * 15, cy + mouseRef.current.ry * 15, sphereRad, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 0.55;
      ctx.stroke();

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
      style={{ mixBlendMode: "screen" }}
    />
  );
}
