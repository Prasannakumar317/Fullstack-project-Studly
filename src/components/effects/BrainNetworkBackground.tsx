"use client";

import React, { useEffect, useRef } from "react";

interface Neuron {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  pulseSpeed: number;
  pulsePhase: number;
}

export default function BrainNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const neurons: Neuron[] = [];
    const memoryNodes: Array<{
      x: number;
      y: number;
      label: string;
      vx: number;
      vy: number;
      opacity: number;
      pulse: number;
    }> = [];

    // Concept words floating inside the brain background
    const concepts = ["SAFE", "Fintech", "Scale", "Compliance", "Revenue", "IP Rights", "Pitch", "TAM", "GTM"];

    // 1. Initialize Synapse/Neuron Nodes
    const neuronCount = Math.min(width > 768 ? 45 : 18, 60);
    for (let i = 0; i < neuronCount; i++) {
      neurons.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.25 + 0.1,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        pulsePhase: Math.random() * Math.PI,
      });
    }

    // 2. Initialize Floating Concept Memories
    for (let i = 0; i < 12; i++) {
      memoryNodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        label: concepts[i % concepts.length],
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        opacity: Math.random() * 0.12 + 0.02,
        pulse: Math.random() * Math.PI,
      });
    }

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --- 1. Background Grid ---
      ctx.strokeStyle = "rgba(255, 255, 255, 0.005)";
      ctx.lineWidth = 1;
      const step = 80;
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

      // --- 2. Soft Blue Energy Glows ---
      const time = Date.now() * 0.0002;
      const glowX = width * 0.5 + Math.sin(time) * width * 0.15;
      const glowY = height * 0.5 + Math.cos(time * 0.9) * height * 0.15;

      const radialGlow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, width * 0.45);
      radialGlow.addColorStop(0, "rgba(59, 130, 246, 0.025)"); // Blue energy
      radialGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      const radialGlow2 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.3);
      radialGlow2.addColorStop(0, "rgba(6, 182, 212, 0.015)"); // Cyan glow
      radialGlow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = radialGlow2;
      ctx.fillRect(0, 0, width, height);

      // --- 3. Draw Synapse Links ---
      neurons.forEach((n1, i) => {
        // Move neurons
        n1.x += n1.vx;
        n1.y += n1.vy;

        // Boundary bounce
        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < neurons.length; j++) {
          const n2 = neurons[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = width > 768 ? 140 : 90;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.06;
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();

            // Render occasional signal pulse along link lines
            if (Math.random() < 0.001) {
              ctx.fillStyle = "rgba(6, 182, 212, 0.35)";
              ctx.beginPath();
              // Pick midpoint
              ctx.arc(n1.x + dx * 0.5, n1.y + dy * 0.5, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Draw Neuron Core
        n1.pulsePhase += n1.pulseSpeed;
        const scaleGlow = Math.sin(n1.pulsePhase) * 2.5 + 3.5;

        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius + scaleGlow, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(6, 182, 212, 0.12)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = n1.opacity;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // --- 4. Draw Floating Memory Concepts ---
      ctx.font = "8px monospace";
      memoryNodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.pulse += 0.01;
        const currentOpacity = node.opacity * (1 + Math.sin(node.pulse) * 0.3);

        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.fillText(node.label.toUpperCase(), node.x, node.y);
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
