"use client";

import React, { useEffect, useRef } from "react";

export default function BusinessPlanBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle definition
    interface BusinessNode {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      pulseRate: number;
      pulseOffset: number;
    }

    // Floating sheet (A4 ratio) definition
    interface DocumentSheet {
      x: number;
      y: number;
      w: number;
      h: number;
      speedX: number;
      speedY: number;
      angle: number;
      rotationSpeed: number;
      opacity: number;
    }

    const nodes: BusinessNode[] = [];
    const sheets: DocumentSheet[] = [];

    // Initialize gold node particles
    for (let i = 0; i < 40; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.12,
        speedY: (Math.random() - 0.5) * 0.12,
        opacity: Math.random() * 0.35 + 0.1,
        pulseRate: 0.001 + Math.random() * 0.002,
        pulseOffset: Math.random() * Math.PI
      });
    }

    // Initialize floating document sheets (A4 ratio: 1:1.41)
    for (let i = 0; i < 6; i++) {
      const w = Math.random() * 80 + 70;
      sheets.push({
        x: Math.random() * width,
        y: Math.random() * height,
        w: w,
        h: w * 1.414, // A4 aspect
        speedX: (Math.random() - 0.5) * 0.08,
        speedY: (Math.random() - 0.5) * 0.08,
        angle: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.0003,
        opacity: Math.random() * 0.07 + 0.02
      });
    }

    let strategyLineOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Boardroom Dark Base fill
      ctx.fillStyle = "#020204";
      ctx.fillRect(0, 0, width, height);

      // 2. Blueprint strategy lines (drifting rows)
      strategyLineOffset += 0.08;
      if (strategyLineOffset >= 80) strategyLineOffset = 0;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.005)";
      ctx.lineWidth = 0.5;

      // Vertical blueprint grid columns
      for (let x = strategyLineOffset; x < width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal blueprint lanes
      for (let y = strategyLineOffset; y < height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw horizontal strategic roadmap vectors
      ctx.strokeStyle = "rgba(245, 158, 11, 0.015)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.4);
      ctx.lineTo(width, height * 0.4);
      ctx.moveTo(0, height * 0.7);
      ctx.lineTo(width, height * 0.7);
      ctx.stroke();

      // Mini checkmarks/nodes on the roadmap vectors
      ctx.fillStyle = "rgba(245, 158, 11, 0.02)";
      for (let x = 100; x < width; x += 300) {
        ctx.beginPath();
        ctx.arc(x + Math.sin(Date.now() * 0.0002) * 50, height * 0.4, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x - Math.cos(Date.now() * 0.0002) * 50, height * 0.7, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Draw floating document sheets
      sheets.forEach((sheet) => {
        sheet.x += sheet.speedX;
        sheet.y += sheet.speedY;
        sheet.angle += sheet.rotationSpeed;

        // Bounds wrap check
        if (sheet.x < -sheet.w) sheet.x = width;
        if (sheet.x > width) sheet.x = -sheet.w;
        if (sheet.y < -sheet.h) sheet.y = height;
        if (sheet.y > height) sheet.y = -sheet.h;

        ctx.save();
        ctx.translate(sheet.x + sheet.w / 2, sheet.y + sheet.h / 2);
        ctx.rotate(sheet.angle);

        // A4 Box border outline
        ctx.strokeStyle = `rgba(255, 255, 255, ${sheet.opacity})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(-sheet.w / 2, -sheet.h / 2, sheet.w, sheet.h);

        // Mock lines represent page paragraphs inside wireframe
        ctx.strokeStyle = `rgba(255, 255, 255, ${sheet.opacity * 0.4})`;
        ctx.beginPath();
        for (let dy = -sheet.h / 2 + 15; dy < sheet.h / 2 - 15; dy += 12) {
          ctx.moveTo(-sheet.w / 2 + 10, dy);
          ctx.lineTo(sheet.w / 2 - 10, dy);
        }
        ctx.stroke();

        ctx.restore();
      });

      // 5. Draw drifting node particles
      nodes.forEach((n) => {
        n.x += n.speedX;
        n.y += n.speedY;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        const pulse = Math.sin(Date.now() * n.pulseRate + n.pulseOffset) * 0.3 + 0.7;
        ctx.fillStyle = `rgba(245, 158, 11, ${n.opacity * pulse})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * pulse, 0, Math.PI * 2);
        ctx.fill();
      });

      // 6. Executive Spotlight Gradients (warm gold/amber & deep violet)
      const time = Date.now() * 0.0002;
      const x1 = width * 0.2 + Math.sin(time) * 120;
      const y1 = height * 0.3 + Math.cos(time * 0.7) * 90;
      const r1 = Math.min(width, height) * 0.5;

      const x2 = width * 0.8 + Math.cos(time * 0.9) * 100;
      const y2 = height * 0.7 + Math.sin(time * 1.2) * 120;
      const r2 = Math.min(width, height) * 0.55;

      // Executive Amber/Gold spotlight
      const goldGlow = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      goldGlow.addColorStop(0, "rgba(245, 158, 11, 0.03)");
      goldGlow.addColorStop(0.5, "rgba(245, 158, 11, 0.01)");
      goldGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = goldGlow;
      ctx.fillRect(0, 0, width, height);

      // Deep Purple spotlight
      const purpleGlow = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      purpleGlow.addColorStop(0, "rgba(99, 102, 241, 0.035)");
      purpleGlow.addColorStop(0.5, "rgba(99, 102, 241, 0.01)");
      purpleGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = purpleGlow;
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
