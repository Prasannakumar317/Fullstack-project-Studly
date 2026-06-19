"use client";

import React, { useEffect, useRef } from "react";

export default function PitchStudioBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle nodes definition
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
    }

    // Floating slide outline definition
    interface SlideOutline {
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

    const particles: Particle[] = [];
    const slides: SlideOutline[] = [];

    // Initialize particles
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? "rgba(6, 182, 212, " : "rgba(168, 85, 247, "
      });
    }

    // Initialize floating slide outlines (16:9 aspect ratios)
    for (let i = 0; i < 5; i++) {
      const w = Math.random() * 100 + 80;
      slides.push({
        x: Math.random() * width,
        y: Math.random() * height,
        w: w,
        h: w * 0.5625, // 16:9
        speedX: (Math.random() - 0.5) * 0.1,
        speedY: (Math.random() - 0.5) * 0.1,
        angle: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.0005,
        opacity: Math.random() * 0.08 + 0.02
      });
    }

    // Design grid parameter offset
    let gridOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw dark background fill
      ctx.fillStyle = "#020205";
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Moving Design Grid Pattern
      gridOffset += 0.1;
      if (gridOffset >= 60) gridOffset = 0;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.007)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = gridOffset; x < width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = gridOffset; y < height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw Design Anchor Coordinate Intersections (twinkling dots)
      ctx.fillStyle = "rgba(255, 255, 255, 0.025)";
      for (let x = 120; x < width; x += 240) {
        for (let y = 120; y < height; y += 240) {
          ctx.beginPath();
          const pulseSize = 1.5 + Math.sin(Date.now() * 0.001 + (x + y) * 0.01) * 0.5;
          ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Draw Floating Slide Outlines with crosshairs
      slides.forEach((slide) => {
        slide.x += slide.speedX;
        slide.y += slide.speedY;
        slide.angle += slide.rotationSpeed;

        // Bounce bounds check
        if (slide.x < -slide.w) slide.x = width;
        if (slide.x > width) slide.x = -slide.w;
        if (slide.y < -slide.h) slide.y = height;
        if (slide.y > height) slide.y = -slide.h;

        ctx.save();
        ctx.translate(slide.x + slide.w / 2, slide.y + slide.h / 2);
        ctx.rotate(slide.angle);

        ctx.strokeStyle = `rgba(255, 255, 255, ${slide.opacity})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(-slide.w / 2, -slide.h / 2, slide.w, slide.h);

        // Center crosshair
        ctx.strokeStyle = `rgba(255, 255, 255, ${slide.opacity * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(6, 0);
        ctx.moveTo(0, -6);
        ctx.lineTo(0, 6);
        ctx.stroke();

        ctx.restore();
      });

      // 5. Draw drifting light particles
      particles.forEach((p) => {
        p.x += p.x > width ? -width : p.speedX;
        p.y += p.y > height ? -height : p.speedY;
        if (p.x < 0) p.x = width;
        if (p.y < 0) p.y = height;

        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 6. Draw Subtle Aurora Spotlight Gradients
      const time = Date.now() * 0.0003;
      const x1 = width * 0.35 + Math.sin(time) * 100;
      const y1 = height * 0.25 + Math.cos(time * 0.8) * 80;
      const r1 = Math.min(width, height) * 0.45;

      const x2 = width * 0.65 + Math.cos(time * 1.1) * 120;
      const y2 = height * 0.75 + Math.sin(time * 0.9) * 100;
      const r2 = Math.min(width, height) * 0.5;

      // Cyan spotlight
      const cyanGlow = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      cyanGlow.addColorStop(0, "rgba(6, 182, 212, 0.04)");
      cyanGlow.addColorStop(0.5, "rgba(6, 182, 212, 0.015)");
      cyanGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      // Purple spotlight
      const purpleGlow = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      purpleGlow.addColorStop(0, "rgba(168, 85, 247, 0.04)");
      purpleGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.015)");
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
