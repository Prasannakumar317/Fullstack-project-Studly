"use client";
import React, { useEffect, useRef } from "react";

export default function ControlCenterBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Data pipelines & nodes
    interface DataPacket {
      x: number;
      y: number;
      speed: number;
      size: number;
      targetX: number;
      targetY: number;
      progress: number;
      color: string;
    }

    interface PipelineNode {
      x: number;
      y: number;
      size: number;
      pulseRate: number;
      pulse: number;
      label: string;
    }

    const packets: DataPacket[] = [];
    const pipelineNodes: PipelineNode[] = [];

    // Initialize fixed command center pipeline terminals
    const initNodes = () => {
      pipelineNodes.length = 0;
      // Core, Security terminal, DB gateway, and API routers
      pipelineNodes.push({ x: width * 0.5, y: height * 0.5, size: 6, pulseRate: 0.05, pulse: 0, label: "CORE GATEWAY" });
      pipelineNodes.push({ x: width * 0.2, y: height * 0.3, size: 4, pulseRate: 0.03, pulse: 0, label: "SEC_NODE_01" });
      pipelineNodes.push({ x: width * 0.8, y: height * 0.25, size: 4, pulseRate: 0.04, pulse: 0, label: "DB_REPLICA_07" });
      pipelineNodes.push({ x: width * 0.15, y: height * 0.75, size: 4, pulseRate: 0.02, pulse: 0, label: "API_GATEWAY_V2" });
      pipelineNodes.push({ x: width * 0.85, y: height * 0.7, size: 4, pulseRate: 0.035, pulse: 0, label: "P2P_ROUTING" });
    };

    initNodes();

    const spawnPacket = () => {
      if (pipelineNodes.length < 2) return;
      const startIndex = Math.floor(Math.random() * pipelineNodes.length);
      let endIndex = Math.floor(Math.random() * pipelineNodes.length);
      while (endIndex === startIndex) {
        endIndex = Math.floor(Math.random() * pipelineNodes.length);
      }
      const start = pipelineNodes[startIndex];
      const end = pipelineNodes[endIndex];

      packets.push({
        x: start.x,
        y: start.y,
        speed: Math.random() * 0.005 + 0.002,
        size: Math.random() * 2 + 1,
        targetX: end.x,
        targetY: end.y,
        progress: 0,
        color: Math.random() > 0.5 ? "#3b82f6" : "#a855f7", // Blue or Purple
      });
    };

    let radarAngle = 0;
    let gridOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Digital Base fill
      ctx.fillStyle = "#020205";
      ctx.fillRect(0, 0, width, height);

      // 2. Command Grid lines
      gridOffset += 0.05;
      if (gridOffset >= 60) gridOffset = 0;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.004)";
      ctx.lineWidth = 0.5;

      for (let x = gridOffset; x < width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = gridOffset; y < height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw Holographic Circular Radar Rings (Bridge Deck)
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const maxRadarRadius = Math.min(width, height) * 0.45;

      radarAngle += 0.005;

      ctx.strokeStyle = "rgba(99, 102, 241, 0.015)";
      ctx.lineWidth = 1;
      
      // Radar rings
      for (let r = 50; r <= maxRadarRadius; r += 120) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();

        // Print coordinates or details
        ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
        ctx.font = "8px monospace";
        ctx.fillText(`R_${r}M`, centerX + r - 15, centerY - 5);
      }

      // Radar sweeping vector line
      ctx.strokeStyle = "rgba(99, 102, 241, 0.03)";
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(radarAngle) * maxRadarRadius,
        centerY + Math.sin(radarAngle) * maxRadarRadius
      );
      ctx.stroke();

      // 4. Update and Draw pipeline terminals
      pipelineNodes.forEach((node) => {
        node.pulse += node.pulseRate;
        const currentRadius = node.size + Math.sin(node.pulse) * 2.5;

        // Outer pulse circle
        ctx.strokeStyle = "rgba(59, 130, 246, 0.07)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius + 5, 0, Math.PI * 2);
        ctx.stroke();

        // Node center
        ctx.fillStyle = "rgba(59, 130, 246, 0.25)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();

        // Text label
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.font = "7.5px monospace";
        ctx.fillText(node.label, node.x - 30, node.y - 12);
      });

      // 5. Update and Draw packets traversing pipelines
      if (packets.length < 35 && Math.random() < 0.15) {
        spawnPacket();
      }

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          packets.splice(i, 1);
          continue;
        }

        // Interpolate position
        const currentX = p.x + (p.targetX - p.x) * p.progress;
        const currentY = p.y + (p.targetY - p.y) * p.progress;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(currentX, currentY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Light trail
        ctx.strokeStyle = p.color + "15";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x + (p.targetX - p.x) * Math.max(0, p.progress - 0.1), p.y + (p.targetY - p.y) * Math.max(0, p.progress - 0.1));
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
      }

      // 6. Draw Ambient Aurora spotlight gradients (Purple, Blue, and Mint Green)
      const time = Date.now() * 0.0001;
      const x1 = width * 0.25 + Math.sin(time) * 120;
      const y1 = height * 0.35 + Math.cos(time * 0.7) * 90;
      const r1 = Math.min(width, height) * 0.6;

      const x2 = width * 0.75 + Math.cos(time * 0.8) * 110;
      const y2 = height * 0.65 + Math.sin(time * 1.2) * 130;
      const r2 = Math.min(width, height) * 0.65;

      // Indigo spotlight
      const purpleGlow = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      purpleGlow.addColorStop(0, "rgba(168, 85, 247, 0.04)");
      purpleGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.015)");
      purpleGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);

      // Cyan / Blue spotlight
      const blueGlow = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      blueGlow.addColorStop(0, "rgba(59, 130, 246, 0.04)");
      blueGlow.addColorStop(0.5, "rgba(59, 130, 246, 0.015)");
      blueGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = blueGlow;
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
