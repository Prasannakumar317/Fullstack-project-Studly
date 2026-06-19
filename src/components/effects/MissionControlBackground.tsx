"use client";

import React, { useEffect, useRef } from "react";

export default function MissionControlBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      mouseRef.current.x = canvas.width / 2;
      mouseRef.current.y = canvas.height / 2;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse coordinates interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      // Draw active telemetry scanner glow at mouse position
      const glowGrad = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        350
      );
      glowGrad.addColorStop(0, "rgba(59, 130, 246, 0.05)");
      glowGrad.addColorStop(0.5, "rgba(168, 85, 247, 0.02)");
      glowGrad.addColorStop(1, "rgba(2, 2, 5, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      angle += 0.0015;
      const cx = canvas.width - 250;
      const cy = 250;

      // Draw slow rotating holographic sonar grid lines on the top right
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      
      ctx.strokeStyle = "rgba(168, 85, 247, 0.025)";
      ctx.lineWidth = 0.5;

      // Concentric circles
      for (let r = 50; r <= 250; r += 50) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(-250, 0);
      ctx.lineTo(250, 0);
      ctx.moveTo(0, -250);
      ctx.lineTo(0, 250);
      ctx.stroke();

      // Sonar ticks
      ctx.strokeStyle = "rgba(6, 182, 212, 0.04)";
      ctx.lineWidth = 1.2;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 230, Math.sin(a) * 230);
        ctx.lineTo(Math.cos(a) * 250, Math.sin(a) * 250);
        ctx.stroke();
      }
      ctx.restore();

      // Radar sweeping visual sweep
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 1.5);
      const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 250);
      sweepGrad.addColorStop(0, "rgba(6, 182, 212, 0.03)");
      sweepGrad.addColorStop(1, "rgba(2, 2, 5, 0)");
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 250, -0.25, 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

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
