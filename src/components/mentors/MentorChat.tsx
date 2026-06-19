"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, MessageSquare, ShieldAlert, Award, FileText, CheckCircle, Database, Plus } from "lucide-react";
import { MentorNode } from "./KnowledgeConstellation";

interface MentorChatProps {
  activeMentor: MentorNode | null;
}

interface ChatMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  timestamp: string;
}

export default function MentorChat({ activeMentor }: MentorChatProps) {
  const mentor = activeMentor || {
    id: "ment_1",
    name: "Sarah Jenkins",
    role: "Ex-Stripe Infra Lead",
    color: "#06b6d4"
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "msg_1", sender: "advisor", text: "Hey! Reviewed your Vektor AI transaction schema. Looks solid, but I spotted potential legal latency bottlenecks when checking Delaware tax loops.", timestamp: "Yesterday 04:15 PM" },
    { id: "msg_2", sender: "user", text: "Thanks Sarah. Yes, we are currently wasting months on manual compliance audits.", timestamp: "Yesterday 04:18 PM" },
    { id: "msg_3", sender: "advisor", text: "Exactly. That's why building a continuous API compliance loop is a massive value hook. Do you have benchmark outputs for sandbox latencies yet?", timestamp: "10:30 AM" }
  ]);

  const [inputValue, setInputValue] = useState("");
  const [showSummary, setShowSummary] = useState(true);

  // Suggested replies based on dialogue state
  const suggestedReplies = [
    "Sure, here are our benchmark latency outputs.",
    "Yes, let's schedule a brief call to sync on Delaware loop schema.",
    "What benchmarks should early-stage fintech systems aim for?"
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate advisor response after 1.5 seconds
    setTimeout(() => {
      const advisorResponse: ChatMessage = {
        id: `msg_a_${Date.now()}`,
        sender: "advisor",
        text: `Got it! Let's check those parameters in our scheduled sync. I'll make sure to benchmark it against Stripe's early sandbox patterns.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, advisorResponse]);
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Chat Window (7 columns) */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col justify-between h-[450px] relative overflow-hidden">
            
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-mono font-black text-xs text-white" style={{ background: `linear-gradient(135deg, ${mentor.color}, #050515)` }}>
                  {mentor.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="text-sm font-black text-white leading-tight">
                    Chat with {mentor.name}
                  </h3>
                  <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mt-0.5">
                    Secure channel encrypted
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowSummary(!showSummary)}
                className="px-2.5 py-1 text-[8.5px] font-black font-mono text-slate-400 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-all uppercase tracking-wider"
              >
                {showSummary ? "Hide Summary" : "Show Summary"}
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3.5 min-h-[220px]">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-[80%] font-mono text-[9.5px] ${
                      isUser ? "self-end items-end" : "self-start items-start"
                    }`}
                  >
                    <span className="text-[7px] text-slate-500 font-bold uppercase mb-1">
                      {isUser ? "Founder" : mentor.name} • {msg.timestamp}
                    </span>
                    <div
                      className={`p-3 rounded-2xl border leading-relaxed ${
                        isUser 
                          ? "bg-accent-purple/10 border-accent-purple/30 text-white rounded-tr-none" 
                          : "bg-white/[0.02] border-white/5 text-slate-300 rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Suggested Replies Panel */}
            <div className="flex flex-col gap-2 border-t border-white/5 pt-3.5 mt-3.5">
              <span className="text-slate-500 font-bold uppercase text-[7px] tracking-wider flex items-center gap-1 font-mono">
                <Sparkles size={10} className="text-accent-cyan animate-pulse" /> AI Suggested Replies
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[8px]">
                {suggestedReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(reply)}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-slate-300 hover:text-white transition-all text-left truncate max-w-[280px]"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input Form */}
            <div className="flex gap-2 mt-3.5">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                placeholder={`Send encrypted message to ${mentor.name}...`}
                className="flex-1 bg-[#030308]/80 border border-white/10 rounded-xl px-3.5 py-2 text-[10px] font-mono text-white focus:outline-none focus:border-accent-purple/40 placeholder-slate-700"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                className="px-4 py-2 bg-white hover:bg-slate-200 text-black font-mono text-[9px] font-black uppercase rounded-xl transition-all tracking-wider flex items-center justify-center gap-1"
              >
                Send <Send size={10} />
              </button>
            </div>

          </div>
        </div>

        {/* Right: Summary Sidebar (4 columns) */}
        <AnimatePresence>
          {showSummary && (
            <motion.div
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: "auto" }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              className="xl:col-span-4 flex flex-col gap-4 overflow-hidden h-full min-h-[450px]"
            >
              <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full font-mono text-[9px] text-slate-400">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="border-b border-white/5 pb-2">
                  <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Database size={13} className="text-accent-purple" />
                    Conversation Memory Logs
                  </h4>
                  <p className="text-[8px] text-slate-500 uppercase mt-0.5">
                    AI thread summaries and checkpoints
                  </p>
                </div>

                {/* Conversation summaries */}
                <div className="flex flex-col gap-3.5">
                  <div>
                    <span className="text-slate-500 block text-[7px] uppercase font-bold tracking-wider">Conversation Summary</span>
                    <p className="mt-1 text-slate-300 font-semibold leading-relaxed">
                      Sarah identifies Delaware sandbox legal check routes as a latency bottleneck. Suggested implementing automated schema verification checks in API routes pipelines.
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-3">
                    <span className="text-slate-500 block text-[7px] uppercase font-bold tracking-wider">Identified Roadmap Gaps</span>
                    <ul className="list-disc pl-4 mt-1.5 flex flex-col gap-1 text-slate-300 font-semibold">
                      <li>Sandbox ledger latency benchmarks.</li>
                      <li>Delaware automated regulatory pipelines.</li>
                    </ul>
                  </div>

                  <div className="border-t border-white/5 pt-3">
                    <span className="text-slate-500 block text-[7px] uppercase font-bold tracking-wider">Action Items</span>
                    <ul className="list-disc pl-4 mt-1.5 flex flex-col gap-1.5 text-slate-400">
                      <li className="flex gap-1.5 items-center"><CheckCircle size={10} className="text-accent-emerald shrink-0" /> <span>Review Stripe API patterns.</span></li>
                      <li className="flex gap-1.5 items-center"><CheckCircle size={10} className="text-accent-purple shrink-0 animate-pulse" /> <span>Benchmark ledger sandbox write speeds.</span></li>
                    </ul>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
