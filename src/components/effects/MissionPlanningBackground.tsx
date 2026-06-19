"use client";

import React, { useEffect, useRef } from "react";

export default function MissionPlanningBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const gridLinesSpacing = 55;
    const orbitalRadii = [120, 240, 360];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      mouseRef.current.x = canvas.width / 2;
      mouseRef.current.y = canvas.height / 2;
      mouseRef.current.targetX = canvas.width / 2;
      mouseRef.current.targetY = canvas.height / 2;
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
      time += 0.007;

      // Mouse smoothing
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      // Dark engineering backdrop
      ctx.fillStyle = "#020206";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Aurora background glow tracking mouse
      const auroraGlow = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        500
      );
      auroraGlow.addColorStop(0, "rgba(59, 130, 246, 0.08)"); // Soft Indigo
      auroraGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.03)"); // Soft Violet
      auroraGlow.addColorStop(1, "rgba(2, 2, 6, 0)");
      ctx.fillStyle = auroraGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sliding blueprint gridlines
      ctx.strokeStyle = "rgba(59, 130, 246, 0.018)";
      ctx.lineWidth = 0.8;
      const xScroll = (time * 15) % gridLinesSpacing;
      const yScroll = (time * 15) % gridLinesSpacing;

      for (let x = xScroll; x < canvas.width; x += gridLinesSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = yScroll; y < canvas.height; y += gridLinesSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Constellation grid dots that light up near mouse
      ctx.fillStyle = "rgba(6, 182, 212, 0.08)";
      for (let x = xScroll; x < canvas.width; x += gridLinesSpacing) {
        for (let y = yScroll; y < canvas.height; y += gridLinesSpacing) {
          const dx = mouseRef.current.x - x;
          const dy = mouseRef.current.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            ctx.fillStyle = `rgba(6, 182, 212, ${0.4 - (dist / 180) * 0.35})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
            
            // Connect nearby points to mouse
            if (dist < 120 && Math.random() < 0.15) {
              ctx.strokeStyle = `rgba(6, 182, 212, ${0.12 - (dist / 120) * 0.1})`;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = "rgba(6, 182, 212, 0.06)";
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }

      // Mission radar/orbits centered on right middle
      const ox = canvas.width * 0.8;
      const oy = canvas.height * 0.5;

      ctx.strokeStyle = "rgba(99, 102, 241, 0.025)";
      ctx.lineWidth = 1;
      
      orbitalRadii.forEach((radius, idx) => {
        // Draw orbital track
        ctx.beginPath();
        ctx.arc(ox, oy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw rotating satellite markers on tracks
        const speedMultiplier = (3 - idx) * 0.45;
        const angle = time * speedMultiplier;
        const sx = ox + radius * Math.cos(angle);
        const sy = oy + radius * Math.sin(angle);

        ctx.fillStyle = idx === 0 ? "rgba(6, 182, 212, 0.3)" : idx === 1 ? "rgba(168, 85, 247, 0.25)" : "rgba(59, 130, 246, 0.2)";
        ctx.beginPath();
        ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Drawing sweep lines or crosshair indicators for satellite tracking
        ctx.strokeStyle = "rgba(255,255,255,0.015)";
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      });

      // Blueprint scanning bar
      const scanY = (time * 60) % (canvas.height + 250) - 100;
      ctx.strokeStyle = "rgba(59, 130, 246, 0.02)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      // Matrix metadata overlays
      ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
      ctx.font = "bold 8px monospace";
      const mx = Math.floor(mouseRef.current.x);
      const my = Math.floor(mouseRef.current.y);
      ctx.fillText(`PLAN_COORD: [${mx}, ${my}]`, 20, canvas.height - 30);
      ctx.fillText(`MISSION_STATUS: DESIGN_WARP_06`, 20, canvas.height - 18);
      ctx.fillText(`NODE_MATRIX: CONNECTED`, canvas.width - 160, canvas.height - 18);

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
