"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, Sparkles, X, Minimize2, Maximize2, Terminal } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Summarize dashboard metrics",
  "VC matches radar list",
  "Active roadmap checkpoints",
];

export default function AICopilotPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello Sarah. I am your AI Founder Copilot. Ask me questions about Vektor AI's viability score, NSF SBIR grant deadlines, or SAFEs." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;
    setIsTyping(true);
    setMessages((prev) => [...prev, { role: "user", content: text }]);

    try {
      const res = await fetch("/api/dashboard/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      
      setIsTyping(false);

      if (res.ok) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Apologies, communication check link dropped." }]);
      }
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "assistant", content: "API latency error. Please check nodes status." }]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      
      {/* Floating Toggle Bubble */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-black shadow-[0_4px_30px_rgba(59,130,246,0.35)] cursor-pointer"
        >
          <MessageSquare size={22} />
        </motion.button>
      )}

      {/* Floating Dialog Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="w-[360px] md:w-[400px]"
          >
            <GlassCard glowColor="purple" interactive={false} className="p-0 bg-[#07070c]/95 backdrop-blur-2xl border-white/10 shadow-2xl rounded-2xl overflow-hidden">
              
              {/* Header */}
              <div className="px-5 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center">
                    <Sparkles size={12} className="text-black" />
                  </div>
                  <span className="text-xs font-bold text-white tracking-wide">AI Founder Copilot</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-6 h-6 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <Minimize2 size={12} />
                </button>
              </div>

              {/* Chat screen messages */}
              <div className="p-5 h-[280px] overflow-y-auto flex flex-col gap-4 hide-scrollbar">
                {messages.map((m, idx) => {
                  const isUser = m.role === "user";
                  return (
                    <div key={idx} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-xl p-3.5 text-[11px] leading-relaxed ${
                        isUser
                          ? "bg-accent-purple text-white font-semibold rounded-tr-none"
                          : "bg-white/5 border border-white/5 text-slate-300 rounded-tl-none"
                      }`}>
                        {m.content}
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none p-3.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Suggestions shortcuts (Show only on start or empty logs) */}
              {messages.length === 1 && !isTyping && (
                <div className="px-5 pb-3 flex flex-wrap gap-2">
                  {suggestions.map((sug) => (
                    <button
                      key={sug}
                      onClick={() => handleSend(sug)}
                      className="px-2.5 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-[9px] font-bold text-slate-400 hover:text-white cursor-pointer transition-colors"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}

              {/* Chat Input form */}
              <form onSubmit={handleFormSubmit} className="p-4 bg-white/5 border-t border-white/5 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Vektor AI roadmap tips..."
                  className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-200 focus:outline-none focus:border-accent-purple/50"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="w-8 h-8 rounded-xl bg-accent-purple hover:bg-accent-purple/85 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Send size={12} />
                </button>
              </form>

            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
