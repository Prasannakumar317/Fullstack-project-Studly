"use client";

import React, { useEffect, useRef } from "react";

export default function BlueprintBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let scanY = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gridSize = 45;
      const xOffset = 0;
      const yOffset = 0;

      // Draw dark blue engineering blueprint background
      ctx.fillStyle = "#030308";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw faint blueprint grid lines
      ctx.strokeStyle = "rgba(59, 130, 246, 0.025)";
      ctx.lineWidth = 0.8;

      for (let x = xOffset; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = yOffset; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw blueprint grid dots
      ctx.fillStyle = "rgba(6, 182, 212, 0.12)";
      for (let x = xOffset; x < canvas.width; x += gridSize) {
        for (let y = yOffset; y < canvas.height; y += gridSize) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      // Draw highlighting grid boxes near mouse pointer
      const mx = Math.floor(mouseRef.current.x / gridSize) * gridSize;
      const my = Math.floor(mouseRef.current.y / gridSize) * gridSize;
      
      ctx.fillStyle = "rgba(59, 130, 246, 0.018)";
      ctx.fillRect(mx - gridSize * 2, my - gridSize * 2, gridSize * 5, gridSize * 5);

      // Draw detailed blueprints crosshairs at mouse box
      ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(mx + gridSize / 2, my + gridSize / 2, 24, 0, Math.PI * 2);
      ctx.moveTo(mx - gridSize, my + gridSize / 2);
      ctx.lineTo(mx + gridSize * 2, my + gridSize / 2);
      ctx.moveTo(mx + gridSize / 2, my - gridSize);
      ctx.lineTo(mx + gridSize / 2, my + gridSize * 2);
      ctx.stroke();

      // Sweeping blueprint scanning line
      scanY += 1.5;
      if (scanY > canvas.height) scanY = 0;
      
      ctx.strokeStyle = "rgba(59, 130, 246, 0.05)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      // Engineering coordinates labels
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.font = "8px monospace";
      ctx.fillText(`LOC: [${mx}, ${my}]`, 15, canvas.height - 25);
      ctx.fillText(`SYS: INITIALIZED_BLUEPRINT`, 15, canvas.height - 12);
      ctx.fillText(`DYN_MAT: 0x${Math.round(scanY).toString(16).toUpperCase()}`, canvas.width - 120, canvas.height - 12);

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
