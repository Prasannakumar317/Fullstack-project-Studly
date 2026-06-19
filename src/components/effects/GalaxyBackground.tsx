"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  alphaSpeed: number;
}

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars: Star[] = [];
    const driftingItems: Array<{
      x: number;
      y: number;
      char: string;
      speedY: number;
      vx: number;
      size: number;
      opacity: number;
      pulse: number;
    }> = [];

    const bookChars = ["📚", "📖", "🎓", "✏️", "💡", "🧠", "📁"];

    // 1. Initialize Space Background Stars
    const starCount = Math.min(width > 768 ? 120 : 50, 160);
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random(),
        alphaSpeed: Math.random() * 0.02 + 0.005,
      });
    }

    // 2. Initialize Drifting Books / Knowledge Items
    for (let i = 0; i < 15; i++) {
      driftingItems.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        char: bookChars[Math.floor(Math.random() * bookChars.length)],
        speedY: -(Math.random() * 0.45 + 0.15),
        vx: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 8 + 8,
        opacity: Math.random() * 0.12 + 0.02,
        pulse: Math.random() * Math.PI,
      });
    }

    // Centered Galaxy spin parameters
    let spinAngle = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --- 1. Draw Star Fields (twinkling) ---
      stars.forEach((star) => {
        star.alpha += star.alphaSpeed;
        if (star.alpha <= 0 || star.alpha >= 1) {
          star.alphaSpeed *= -1;
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, star.alpha * 0.4)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- 2. Spinning Galaxy Center Spiral (rendered abstractly on right) ---
      spinAngle += 0.0006;
      const galaxyX = width > 1024 ? width * 0.82 : width * 0.5;
      const galaxyY = height * 0.5;
      const baseRadius = Math.min(width, height) * 0.28;

      ctx.lineWidth = 0.6;
      for (let i = 0; i < 6; i++) {
        const theta = spinAngle + (i * Math.PI) / 6;
        const aspectFactor = Math.sin(theta);
        ctx.strokeStyle = `rgba(168, 85, 247, ${Math.abs(aspectFactor) * 0.025 + 0.004})`; // Purple orbit paths
        ctx.beginPath();
        ctx.ellipse(
          galaxyX,
          galaxyY,
          baseRadius * Math.abs(aspectFactor),
          baseRadius,
          spinAngle * 0.2,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.strokeStyle = `rgba(6, 182, 212, ${Math.abs(aspectFactor) * 0.02 + 0.003})`; // Cyan orbit paths
        ctx.beginPath();
        ctx.ellipse(
          galaxyX,
          galaxyY,
          baseRadius * 0.85 * Math.abs(aspectFactor),
          baseRadius * 0.85,
          -spinAngle * 0.1,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // --- 3. Aurora Gradients ---
      const radialGlow1 = ctx.createRadialGradient(
        width * 0.15,
        height * 0.35,
        0,
        width * 0.15,
        height * 0.35,
        width * 0.4
      );
      radialGlow1.addColorStop(0, "rgba(6, 182, 212, 0.02)"); // Cyan aurora
      radialGlow1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow1;
      ctx.fillRect(0, 0, width, height);

      const radialGlow2 = ctx.createRadialGradient(
        width * 0.8,
        height * 0.65,
        0,
        width * 0.8,
        height * 0.65,
        width * 0.45
      );
      radialGlow2.addColorStop(0, "rgba(168, 85, 247, 0.022)"); // Purple aurora
      radialGlow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow2;
      ctx.fillRect(0, 0, width, height);

      // --- 4. Draw Drifting Books ---
      driftingItems.forEach((item) => {
        item.y += item.speedY;
        item.x += item.vx;
        if (item.y < -30) {
          item.y = height + 30;
          item.x = Math.random() * width;
        }
        item.pulse += 0.012;
        const currentOpacity = item.opacity * (1 + Math.sin(item.pulse) * 0.25);
        ctx.font = `${item.size}px sans-serif`;
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.fillText(item.char, item.x, item.y);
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
