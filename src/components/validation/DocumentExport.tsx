"use client";

import React, { useState } from "react";
import { Download, FileText, CheckCircle, Presentation, FileCode, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExportFormat {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  ext: string;
  mime: string;
}

const formats: ExportFormat[] = [
  {
    id: "markdown",
    name: "Full Markdown Audit",
    icon: FileCode,
    color: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20",
    ext: "md",
    mime: "text/markdown",
  },
  {
    id: "word",
    name: "One Page Executive Brief",
    icon: FileText,
    color: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
    ext: "doc",
    mime: "application/msword",
  },
  {
    id: "powerpoint",
    name: "Investor Pitch Outline",
    icon: Presentation,
    color: "bg-accent-purple/10 text-accent-purple border-accent-purple/20",
    ext: "txt",
    mime: "text/plain",
  },
];

interface DocumentExportProps {
  startupName?: string;
  industry?: string;
}

export default function DocumentExport({ startupName = "Vektor AI", industry = "Fintech" }: DocumentExportProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const triggerDownload = (format: ExportFormat) => {
    setDownloadingId(format.id);
    
    // Simulate compilation
    setTimeout(() => {
      let content = "";
      
      if (format.id === "markdown") {
        content = `# ${startupName} Viability Audit Report\n\n` +
                  `**Industry:** ${industry}\n` +
                  `**Validation Score:** 94%\n\n` +
                  `## Executive Summary\n` +
                  `Autonomous regulatory compliance validation loops compiled successfully. Target TAM calculates at $12.4B.\n\n` +
                  `## Key Recommendations\n` +
                  `1. Deploy FDIC compliance monitoring sandboxes.\n` +
                  `2. Transition pilot partners to volumetric pricing.`;
      } else if (format.id === "word") {
        content = `EXECUTIVE BRIEF: ${startupName.toUpperCase()}\n` +
                  `==================================\n\n` +
                  `Startup validation audit report compiled successfully. Overall viability score is 94%.\n\n` +
                  `1. Core moats: Continuous validation API loops.\n` +
                  `2. Sizable TAM: $12.4 Billion.`;
      } else {
        content = `INVESTOR PITCH PRESENTATION STRUCTURE: ${startupName}\n` +
                  `==================================================\n\n` +
                  `Slide 1: Title & Vision - ${startupName} (${industry})\n` +
                  `Slide 2: The Problem - Manual compliance costs waste $12k+/mo\n` +
                  `Slide 3: The Solution - Autonomous transactional audit loops\n` +
                  `Slide 4: Market Scale - TAM calculates at $12.4B\n` +
                  `Slide 5: Ask & Timeline - 91% NSF SBIR Topic Match`;
      }

      const blob = new Blob([content], { type: format.mime });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${startupName.toLowerCase().replace(/\s+/g, "_")}_audit.${format.ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setDownloadingId(null);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      
      {/* Header Info */}
      <div className="border-b border-white/5 pb-2 mb-1 px-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Document Export Hub</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {formats.map((fmt) => {
          const Icon = fmt.icon;
          const isDownloading = downloadingId === fmt.id;

          return (
            <button
              key={fmt.id}
              onClick={() => triggerDownload(fmt)}
              disabled={downloadingId !== null}
              className={`apple-glass p-4 bg-[#08080f]/45 text-left border flex flex-col justify-between min-h-[120px] transition-all cursor-pointer border-white/5 hover:border-white/10 ${
                downloadingId !== null ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div className={`p-2 rounded-lg border ${fmt.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <span className="text-[7px] font-mono text-slate-500 font-bold uppercase tracking-widest mt-1">
                  .{fmt.ext.toUpperCase()}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between w-full">
                <span className="text-[10px] font-bold text-white tracking-wide text-left pr-2 leading-tight">
                  {fmt.name}
                </span>
                
                <div className="text-slate-400 hover:text-white transition-colors shrink-0">
                  {isDownloading ? (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-accent-cyan/25 border-t-accent-cyan animate-spin block" />
                  ) : (
                    <Download size={12} />
                  )}
                </div>
              </div>
            </button>
          );
        })}

        {/* Native Print Trigger */}
        <button
          onClick={handlePrint}
          className="apple-glass p-4 bg-[#08080f]/45 text-left border flex flex-col justify-between min-h-[120px] transition-all cursor-pointer border-white/5 hover:border-white/10"
        >
          <div className="flex justify-between items-start w-full">
            <div className="p-2 rounded-lg border bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
              <Printer className="w-4 h-4" />
            </div>
            
            <span className="text-[7px] font-mono text-slate-500 font-bold uppercase tracking-widest mt-1">
              SYS
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between w-full">
            <span className="text-[10px] font-bold text-white tracking-wide text-left pr-2 leading-tight">
              Print Viability Brief
            </span>
            <Download size={12} className="text-slate-400 shrink-0" />
          </div>
        </button>

      </div>

    </div>
  );
}
