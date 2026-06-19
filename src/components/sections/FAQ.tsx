"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How does the AI Validation engine compute viability?",
    answer: "The validation engine scrapes index lists, Google search trends, active patent registers, and sector VC allocations in real-time. It computes a unified score based on market saturation, technical barriers, and regulatory difficulty.",
  },
  {
    question: "Is my startup's intellectual property secure?",
    answer: "Yes, STUDLYF runs end-to-end encryption. All documents, pitch files, and database queries are stored in SOC-2 Type II secure repositories. We do not use user data to train public model structures.",
  },
  {
    question: "How does the Funding Navigator identify suitable grants?",
    answer: "The navigator matches your startup profile (sector, location, team composition, stage) against a repository of federal, state, and private grants. It handles eligibility filtering so you only apply to high-probability grants.",
  },
  {
    question: "What venture capital networks are currently active?",
    answer: "We cover major angel syndicates, corporate ventures, and early-stage VCs across North America and Europe. You can see match rates based on investor sectors and direct connection paths via co-founders.",
  },
  {
    question: "Can I export my roadmaps and operational reports?",
    answer: "Certainly. You can export milestone roadmaps, market reports, and security checklists to PDF, CSV, or directly share read-only dashboard links with current investors and team leads.",
  },
];

function AccordionItem({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-white/5 last:border-0 py-4">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-4 text-left text-white hover:text-accent-blue transition-colors cursor-pointer select-none"
      >
        <span className="text-base font-bold tracking-tight">{item.question}</span>
        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 shrink-0 ml-4 transition-transform duration-300">
          {isOpen ? <Minus size={14} className="text-accent-blue" /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-slate-400 leading-relaxed max-w-3xl">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 bg-[#030307] z-10 border-t border-white/5">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-purple">
            Information Center
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 text-white">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-cyan text-glow-purple">
              Questions
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-base">
            Get clear, simple explanations about operational features, data integrity, and capital access.
          </p>
        </div>

        {/* Accordion panel container */}
        <GlassCard glowColor="purple" className="bg-[#08080f]/50 border-white/5 p-6 md:p-8">
          <div className="flex flex-col">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                item={faq}
                isOpen={openIdx === idx}
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
