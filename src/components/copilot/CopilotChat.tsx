"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Sparkles, Mic, FileText, Download, CheckCircle, 
  Paperclip, Plus, ArrowUpRight, Zap, RefreshCw, X, AlertTriangle
} from "lucide-react";
import { CopilotOrbState } from "@/components/effects/CopilotOrb";

interface Message {
  id: string;
  sender: "founder" | "copilot";
  type: "text" | "card" | "upload";
  text: string;
  timestamp: string;
  cardData?: {
    title: string;
    metrics?: Array<{ label: string; value: string }>;
    checklist?: Array<{ item: string; done: boolean }>;
    codeBlock?: string;
  };
}

interface CopilotChatProps {
  onStateChange: (state: CopilotOrbState, text: string) => void;
  onSelectAction: (actionKey: string) => void;
}

export default function CopilotChat({ onStateChange, onSelectAction }: CopilotChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg_1",
      sender: "copilot",
      type: "card",
      text: "Vektor AI active database loaded. I've analyzed your pre-seed compliance metrics and flagged structural gaps.",
      timestamp: "09:30 AM",
      cardData: {
        title: "Startup Health Briefing - Vektor AI",
        metrics: [
          { label: "AI MATCH RATIO", value: "96% FIT" },
          { label: "SAFE DILUTION", value: "18.5% TARGET" },
          { label: "READINESS", value: "VENTURE FIT" }
        ],
        checklist: [
          { item: "Clarify Delaware Sandbox loop validation triggers", done: false },
          { item: "Calculate LTV/CAC customer acquisition metrics", done: true },
          { item: "Formulate 18-month use of funds safe reserves", done: true }
        ]
      }
    }
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `msg_u_${Date.now()}`,
      sender: "founder",
      type: "text",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    onStateChange("thinking", "Analyzing core regulatory loops query...");

    // Simulated Copilot dynamic response streams
    setTimeout(() => {
      onStateChange("generating", "Generating legal framework recommendation card...");
      
      const copilotResponse: Message = {
        id: `msg_c_${Date.now()}`,
        sender: "copilot",
        type: "card",
        text: "Synchronized with your roadmap milestones. Here is the suggested legal compliance layout:",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        cardData: {
          title: "AI Compliance Generation - Sandbox Ledger",
          checklist: [
            { item: "Integrate Continuous API validation hook in compile files", done: false },
            { item: "Structure post-money SAFE dilution multiplier guidelines", done: false },
            { item: "Draft Delaware Sandbox application memo", done: true }
          ]
        }
      };

      setMessages((prev) => [...prev, copilotResponse]);
      onStateChange("idle", "Standing by. Founder command center synchronized.");
    }, 1800);
  };

  const handleVoiceToggle = () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
      onStateChange("idle", "Voice connection closed.");
    } else {
      setIsVoiceActive(true);
      onStateChange("listening", "Listening... Speak your query to compile startup tasks.");
    }
  };

  // Drag-and-drop file triggers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFiles([...uploadedFiles, file.name]);
      
      // Post file check update
      onStateChange("thinking", `Analyzing uploaded document: ${file.name}`);
      setTimeout(() => {
        onStateChange("success", `Document ${file.name} successfully analyzed!`);
        
        const fileMsg: Message = {
          id: `msg_file_${Date.now()}`,
          sender: "copilot",
          type: "card",
          text: `Document audit finished for ${file.name}:`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          cardData: {
            title: `Document Analysis - ${file.name}`,
            checklist: [
              { item: "Address high-dilution Safe clause in Cap sheet page 3", done: false },
              { item: "Highlight Stripe API latency index comparison in Appendix", done: true }
            ]
          }
        };
        setMessages((prev) => [...prev, fileMsg]);
        onStateChange("idle", "Briefing review complete.");
      }, 1500);
    }
  };

  const quickActionCards = [
    { label: "Pitch Strategy", key: "pitch", desc: "Compile SAFE slides" },
    { label: "Dilution Caps", key: "forecasting", desc: " SAFE dilution projections" },
    { label: "Sandbox Memo", key: "legal", desc: "Delaware loop memo" },
    { label: "Competitor Attractiveness", key: "competitors", desc: "Sector SWOT indexes" }
  ];

  return (
    <div className="w-full h-[520px] bg-[#080814]/75 border border-white/5 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden select-none text-left">
      
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
          </span>
          <div>
            <h3 className="text-xs font-black text-white font-mono uppercase tracking-wider">
              Co-Founder Copilot Terminal
            </h3>
            <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase block mt-0.5">
              Secure ledger connection active
            </span>
          </div>
        </div>
      </div>

      {/* Messages Stream scroll section */}
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`flex-1 overflow-y-auto pr-1 flex flex-col gap-4 relative min-h-[220px] ${
          isDragging ? "bg-accent-cyan/[0.02] border border-dashed border-accent-cyan/25 rounded-2xl" : ""
        }`}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isFounder = msg.sender === "founder";
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col max-w-[85%] font-mono text-[9px] ${
                  isFounder ? "self-end items-end" : "self-start items-start"
                }`}
              >
                <span className="text-[7px] text-slate-600 font-bold uppercase mb-1">
                  {isFounder ? "Founder (Sarah)" : "AI Co-Founder"} • {msg.timestamp}
                </span>
                
                {msg.type === "text" ? (
                  <div className="p-3 rounded-2xl bg-accent-purple/10 border border-accent-purple/30 text-white rounded-tr-none leading-relaxed">
                    {msg.text}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 text-slate-300 rounded-tl-none leading-relaxed flex flex-col gap-3.5 w-full">
                    <p className="text-[9.5px] text-slate-300 font-semibold">{msg.text}</p>
                    
                    {msg.cardData && (
                      <div className="p-3 bg-[#030308]/80 border border-white/5 rounded-xl flex flex-col gap-3">
                        <div className="text-[9.5px] font-black text-white uppercase border-b border-white/5 pb-1 flex justify-between">
                          <span>{msg.cardData.title}</span>
                          <Sparkles size={10} className="text-accent-cyan" />
                        </div>
                        
                        {/* Render metrics if any */}
                        {msg.cardData.metrics && (
                          <div className="grid grid-cols-3 gap-2">
                            {msg.cardData.metrics.map((m, idx) => (
                              <div key={idx} className="bg-white/[0.01] border border-white/5 p-2 rounded-lg">
                                <span className="text-slate-500 block text-[6.5px] font-bold uppercase">{m.label}</span>
                                <span className="text-white font-extrabold block text-[9.5px] mt-0.5">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Render checklist if any */}
                        {msg.cardData.checklist && (
                          <div className="flex flex-col gap-1.5 mt-1.5">
                            {msg.cardData.checklist.map((item, idx) => (
                              <div key={idx} className="flex gap-2 items-center">
                                <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                                  item.done 
                                    ? "bg-accent-emerald/10 border-accent-emerald/30 text-accent-emerald" 
                                    : "border-white/20"
                                }`}>
                                  {item.done && <CheckCircle size={10} className="fill-accent-emerald/10" />}
                                </div>
                                <span className={`text-[8.5px] ${item.done ? "text-slate-500 line-through" : "text-slate-300 font-bold"}`}>
                                  {item.item}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={chatEndRef} />
        
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[9px] uppercase font-bold text-accent-cyan pointer-events-none">
            <Paperclip size={16} className="animate-bounce mr-2" /> Drag and drop files to analyze
          </div>
        )}
      </div>

      {/* Voice mode active visualizer overlay */}
      <AnimatePresence>
        {isVoiceActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3.5 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-between font-mono text-[9px] mt-3 mb-2"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-slate-300 font-bold uppercase">Voice Channel Live</span>
            </div>
            
            {/* Animated Waveform */}
            <div className="flex gap-0.5 items-center">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 16, 4] }}
                  transition={{ duration: 0.6 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
                  className="w-0.5 bg-white"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag uploader logs indicators */}
      {uploadedFiles.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2.5 font-mono text-[8px]">
          {uploadedFiles.map((file, i) => (
            <span key={i} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-400 flex items-center gap-1.5">
              <FileText size={8} /> {file}
              <button onClick={() => setUploadedFiles(uploadedFiles.filter(f => f !== file))} className="text-slate-600 hover:text-red-400">
                <X size={8} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Suggested Quick Actions */}
      <div className="flex flex-col gap-1 border-t border-white/5 pt-3 mt-3">
        <span className="text-slate-500 font-bold uppercase text-[7px] tracking-wider flex items-center gap-1 font-mono">
          <Sparkles size={10} className="text-accent-cyan" /> Suggested Copilot Actions
        </span>
        <div className="grid grid-cols-2 gap-1.5 mt-1 font-mono text-[8.5px]">
          {quickActionCards.map((act) => (
            <button
              key={act.key}
              onClick={() => onSelectAction(act.key)}
              className="p-2 bg-white/[0.01] border border-white/5 rounded-xl text-left hover:border-accent-cyan/30 transition-all flex justify-between items-center group"
            >
              <div>
                <span className="text-white font-extrabold block uppercase group-hover:text-accent-cyan transition-colors">{act.label}</span>
                <span className="text-slate-500 text-[7px] block mt-0.5 font-semibold">{act.desc}</span>
              </div>
              <ArrowUpRight size={10} className="text-slate-600 group-hover:text-white transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Input panel row */}
      <div className="flex gap-2 mt-3.5">
        <button
          onClick={handleVoiceToggle}
          className={`p-2 rounded-xl border transition-all ${
            isVoiceActive 
              ? "bg-white text-black border-white" 
              : "bg-white/5 border-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
          }`}
          title="Toggle Voice Mode"
        >
          <Mic size={14} className={isVoiceActive ? "animate-pulse" : ""} />
        </button>

        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
          placeholder="Sync query with your Co-Founder..."
          className="flex-1 bg-[#030308]/80 border border-white/10 rounded-xl px-3.5 py-2 text-[10px] font-mono text-white focus:outline-none focus:border-accent-purple/40 placeholder-slate-700"
        />

        <button
          onClick={() => handleSend(inputValue)}
          className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all tracking-wider flex items-center justify-center gap-1"
        >
          Send <Send size={10} />
        </button>
      </div>

    </div>
  );
}
