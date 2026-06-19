"use client";

import React, { useEffect, useRef } from "react";

interface Hub {
  name: string;
  lat: number; // 0 to 180 (mapped)
  lng: number; // 0 to 360 (mapped)
  x: number;
  y: number;
  pulseSize: number;
}

export default function GlobalInvestmentBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle tracking
    const particles: Array<{
      x: number;
      y: number;
      char: string;
      speedY: number;
      opacity: number;
      size: number;
    }> = [];

    const currencies = ["$", "€", "£", "¥", "₿", "₹"];

    // Initialize currency particles
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        char: currencies[Math.floor(Math.random() * currencies.length)],
        speedY: -(Math.random() * 0.7 + 0.3),
        opacity: Math.random() * 0.25 + 0.05,
        size: Math.random() * 11 + 9,
      });
    }

    // Capital hubs coordinates relative to the digital globe center
    const hubs: Hub[] = [
      { name: "San Francisco", lat: 50, lng: 80, x: 0, y: 0, pulseSize: 0 },
      { name: "New York", lat: 55, lng: 110, x: 0, y: 0, pulseSize: 2 },
      { name: "London", lat: 40, lng: 175, x: 0, y: 0, pulseSize: 4 },
      { name: "Berlin", lat: 42, lng: 195, x: 0, y: 0, pulseSize: 1 },
      { name: "Bangalore", lat: 80, lng: 250, x: 0, y: 0, pulseSize: 3 },
      { name: "Singapore", lat: 95, lng: 275, x: 0, y: 0, pulseSize: 5 },
      { name: "Tokyo", lat: 60, lng: 310, x: 0, y: 0, pulseSize: 2 },
    ];

    let angle = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle background coordinate mesh
      ctx.strokeStyle = "rgba(255, 255, 255, 0.012)";
      ctx.lineWidth = 1;
      const step = 45;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw Digital Globe wireframe
      // Centered on the right side of the screen on desktop, middle on mobile
      const globeX = width > 1024 ? width * 0.75 : width * 0.5;
      const globeY = height * 0.55;
      const globeRadius = Math.min(width, height) * 0.32;

      // Draw outer boundary glow
      const boundaryGlow = ctx.createRadialGradient(
        globeX,
        globeY,
        globeRadius * 0.8,
        globeX,
        globeY,
        globeRadius * 1.15
      );
      boundaryGlow.addColorStop(0, "rgba(99, 102, 241, 0)");
      boundaryGlow.addColorStop(0.5, "rgba(99, 102, 241, 0.02)");
      boundaryGlow.addColorStop(1, "rgba(99, 102, 241, 0)");
      ctx.fillStyle = boundaryGlow;
      ctx.beginPath();
      ctx.arc(globeX, globeY, globeRadius * 1.2, 0, Math.PI * 2);
      ctx.fill();

      // Spin angle
      angle += 0.0015;

      // Draw latitude/longitude lines of the rotating sphere
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 9; i++) {
        // Longitude ellipses
        const rotAngle = angle + (i * Math.PI) / 9;
        const widthFactor = Math.sin(rotAngle);
        
        ctx.strokeStyle = `rgba(99, 102, 241, ${Math.abs(widthFactor) * 0.04 + 0.01})`;
        ctx.beginPath();
        ctx.ellipse(
          globeX,
          globeY,
          globeRadius * Math.abs(widthFactor),
          globeRadius,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Latitude circles projected
        const latY = globeY + globeRadius * Math.cos((i * Math.PI) / 10 - Math.PI / 2);
        const latRad = globeRadius * Math.sin((i * Math.PI) / 10);
        ctx.strokeStyle = "rgba(6, 182, 212, 0.02)";
        ctx.beginPath();
        ctx.arc(globeX, latY, latRad, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Compute and draw capital hub locations projected on 3D rotating sphere
      hubs.forEach((hub) => {
        const theta = (hub.lat * Math.PI) / 180;
        const phi = ((hub.lng * Math.PI) / 180) + angle;

        // Spherical to 3D Cartesian coordinates
        const x3d = globeRadius * Math.sin(theta) * Math.cos(phi);
        const y3d = globeRadius * Math.cos(theta);
        const z3d = globeRadius * Math.sin(theta) * Math.sin(phi);

        // Project coordinate only if it's on the front side of the sphere (z3d > -15)
        if (z3d > -15) {
          hub.x = globeX + x3d;
          hub.y = globeY + y3d;

          // Pulse expansion animations
          hub.pulseSize += 0.07;
          if (hub.pulseSize > 12) hub.pulseSize = 1;

          const hubOpacity = (z3d + globeRadius) / (globeRadius * 2); // deeper is fainter

          // Draw hub beacon indicator
          ctx.beginPath();
          ctx.arc(hub.x, hub.y, hub.pulseSize, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.28 * (1 - hub.pulseSize / 12) * hubOpacity})`;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(hub.x, hub.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(16, 185, 129, ${0.85 * hubOpacity})`;
          ctx.fill();

          // Hub labels
          if (width > 768 && hubOpacity > 0.6) {
            ctx.fillStyle = `rgba(148, 163, 184, ${0.45 * hubOpacity})`;
            ctx.font = "bold 7px var(--font-geist-mono), monospace";
            ctx.fillText(hub.name.toUpperCase(), hub.x + 8, hub.y + 2.5);
          }
        } else {
          hub.x = -9999;
          hub.y = -9999;
        }
      });

      // Draw connection curves between visible hubs
      ctx.lineWidth = 0.9;
      for (let i = 0; i < hubs.length; i++) {
        const start = hubs[i];
        if (start.x < 0) continue;

        for (let j = i + 1; j < hubs.length; j++) {
          const end = hubs[j];
          if (end.x < 0) continue;

          // Compute distance
          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect if reasonably close on projection surface
          if (dist < globeRadius * 1.3) {
            ctx.strokeStyle = "rgba(168, 85, 247, 0.035)";
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            // Draw curving arc
            const midX = (start.x + end.x) / 2 - dy * 0.1;
            const midY = (start.y + end.y) / 2 + dx * 0.1;
            ctx.quadraticCurveTo(midX, midY, end.x, end.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw currency particles drifting up
      ctx.font = "var(--font-geist-mono), monospace";
      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }

        ctx.font = `bold ${p.size}px var(--font-geist-mono), monospace`;
        ctx.fillStyle = `rgba(16, 185, 129, ${p.opacity})`;
        ctx.fillText(p.char, p.x, p.y);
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
