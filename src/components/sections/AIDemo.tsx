"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Terminal, ShieldAlert, BadgePercent, ArrowRight } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface Message {
  role: "user" | "assistant";
  content: string;
  isStructured?: boolean;
  score?: number;
  data?: {
    tam: string;
    sam: string;
    risk: string;
  };
}

const suggestions = [
  { text: "AI Compliance Auditor for Fintech", theme: "cyan" },
  { text: "Decentralized Microgrid Software", theme: "purple" },
  { text: "B2B SaaS for Commercial Bakeries", theme: "blue" },
];

export default function AIDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your AI Founder Copilot. Enter a startup concept or click one of the suggestions below to run a real-time market validation audit.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentPromptIdx, setCurrentPromptIdx] = useState<number | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const simulateValidation = async (promptText: string) => {
    setIsTyping(true);
    setMessages((prev) => [...prev, { role: "user", content: promptText }]);

    // Short simulated network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsTyping(false);

    // Add initial typing stream placeholder
    const responseText = `Here is your real-time validation audit for: "${promptText}"\n\nBased on index scanning of SaaS registers, active regulatory updates, and Google search trends, here is the synthesis:`;
    
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: responseText,
        isStructured: true,
        score: 87,
        data: {
          tam: "$4.2B global market, growing at 18.4% CAGR driven by compliance shifts.",
          sam: "$650M addressable within North American mid-market segment.",
          risk: "High regulatory lock-in. Replicability is medium; proprietary data integrations will serve as your moat.",
        },
      },
    ]);
  };

  const handleSuggestionClick = (text: string, idx: number) => {
    if (isTyping) return;
    setCurrentPromptIdx(idx);
    simulateValidation(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    simulateValidation(inputValue);
    setInputValue("");
  };

  return (
    <section id="ai-demo" className="relative py-28 bg-[#030307] z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Copy */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-accent-cyan text-xs font-semibold mb-6">
              <Sparkles size={14} />
              Interactive Playground
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Validate Ideas in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-blue text-glow-blue">
                Real-Time Stream
              </span>
            </h2>
            <p className="text-slate-400 mt-6 text-base leading-relaxed">
              STUDLYF interfaces directly with patent databases, Google Search indexes, VC sector trackers, and regulatory changes to give you institutional-grade viability reports.
            </p>

            {/* Step suggestions */}
            <div className="flex flex-col gap-3 mt-8 w-full">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Select a Test Prompt</span>
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(sug.text, idx)}
                  disabled={isTyping}
                  className="flex items-center justify-between p-3.5 rounded-xl glass-panel bg-[#07070d]/40 text-left text-sm text-slate-300 hover:text-white hover:border-white/15 transition-all duration-300 group"
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${sug.theme === "cyan" ? "bg-accent-cyan" : sug.theme === "purple" ? "bg-accent-purple" : "bg-accent-blue"}`} />
                    {sug.text}
                  </span>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Glass Chat Interface Mockup */}
          <div className="lg:col-span-7">
            <GlassCard glowColor="cyan" className="p-0 border-white/5 overflow-hidden shadow-2xl bg-[#07070d]/85 backdrop-blur-2xl rounded-2xl">
              
              {/* Header */}
              <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="text-xs text-slate-400 font-mono ml-4 flex items-center gap-1.5">
                    <Terminal size={12} /> validation_engine_v1.sh
                  </span>
                </div>
                <div className="text-[10px] font-bold text-accent-cyan px-2 py-0.5 rounded-md bg-accent-cyan/10 border border-accent-cyan/20">
                  Ready
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 h-[380px] overflow-y-auto flex flex-col gap-4 hide-scrollbar">
                <AnimatePresence initial={false}>
                  {messages.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-accent-cyan text-black font-semibold rounded-tr-none"
                            : "bg-white/5 border border-white/5 text-slate-200 rounded-tl-none"
                        }`}
                      >
                        {msg.content}

                        {/* Structured Validation Output */}
                        {msg.isStructured && msg.data && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="mt-5 border-t border-white/10 pt-4 flex flex-col gap-4"
                          >
                            <div className="flex items-center justify-between bg-accent-cyan/10 border border-accent-cyan/20 rounded-xl p-3.5">
                              <span className="font-semibold text-accent-cyan flex items-center gap-2">
                                <BadgePercent size={16} /> Market Viability Score:
                              </span>
                              <span className="font-bold text-lg text-accent-cyan">{msg.score}%</span>
                            </div>

                            <div className="grid gap-3 text-xs text-slate-300">
                              <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                                <span className="font-semibold text-white block mb-1">TAM Estimation</span>
                                {msg.data.tam}
                              </div>
                              <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                                <span className="font-semibold text-white block mb-1">SAM Target</span>
                                {msg.data.sam}
                              </div>
                              <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex gap-2">
                                <ShieldAlert size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-semibold text-white block mb-1">Moat & Risks</span>
                                  {msg.data.risk}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Thinking Loader */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none p-4 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSubmit} className="p-4 bg-white/5 border-t border-white/5 flex gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask validation engine (e.g., decentralized supply chain for medical drugs)..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/20"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="w-10 h-10 rounded-xl bg-accent-cyan hover:bg-accent-cyan/85 text-black flex items-center justify-center transition-colors shadow-lg disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
