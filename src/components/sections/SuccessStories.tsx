"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  funding: string;
  quote: string;
  rating: number;
  glow: "blue" | "purple" | "cyan" | "emerald";
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CEO & Co-founder",
    company: "Vektor AI",
    funding: "$1.2M Seed Closed",
    quote: "The Funding Navigator saved us months of research. We matched with our lead VC and closed our SAFE round directly within the platform. Essential for early founders.",
    rating: 5,
    glow: "blue",
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Founder",
    company: "HelioGrid",
    funding: "$250k NSF Grant Secured",
    quote: "STUDLYF validated our market sizing metrics in minutes, which we directly copied into our NSF Phase I SBIR grant application. The AI roadmap is incredibly detailed.",
    rating: 5,
    glow: "purple",
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Chief Technology Officer",
    company: "MedFlow",
    funding: "$750k Pre-Seed Closed",
    quote: "Vetting our legal files and connecting with HIPAA mentors saved us at least $15k in early legal consulting. The copilot advice is extremely contextual and sharp.",
    rating: 5,
    glow: "cyan",
  },
];

export default function SuccessStories() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIdx]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.4 },
    }),
  };

  const current = testimonials[activeIdx];

  return (
    <section className="relative py-28 bg-[#030307] z-10 overflow-hidden border-t border-white/5">
      {/* Bottom Right background lighting */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-blue">
            Founder Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 text-white">
            Validated by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-cyan text-glow-blue">
              High-Growth Teams
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-base">
            See how scaling startups validate ideas and unlock non-dilutive + venture capital.
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative max-w-3xl mx-auto min-h-[340px] flex items-center justify-center">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full absolute"
            >
              <GlassCard
                glowColor={current.glow}
                className="bg-[#08080f]/50 border-white/5 p-8 md:p-12 relative flex flex-col gap-6 md:gap-8 hover:-translate-y-0.5"
              >
                {/* Floating quote watermark decoration */}
                <Quote className="absolute right-8 top-8 w-24 h-24 text-white/[0.02] pointer-events-none" />

                {/* Stars */}
                <div className="flex gap-1.5 text-accent-blue">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-accent-blue/20 text-accent-blue animate-pulse-slow" />
                  ))}
                </div>

                {/* Quote body text */}
                <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-medium italic">
                  "{current.quote}"
                </p>

                {/* Profile row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-white/5 pt-6 gap-4">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                      {current.name} <CheckCircle2 size={14} className="text-accent-blue" />
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {current.role} at <span className="text-slate-300 font-semibold">{current.company}</span>
                    </p>
                  </div>

                  {/* Vetted Funding Badge */}
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue">
                    {current.funding}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIdx ? 1 : -1);
                    setActiveIdx(i);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIdx ? "bg-accent-blue w-6" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
