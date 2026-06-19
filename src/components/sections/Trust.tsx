"use client";

import React from "react";
import { motion } from "framer-motion";

const partners = [
  { name: "Y Combinator", label: "YC ALUMNI NETWORK" },
  { name: "Techstars", label: "ACCELERATOR PARTNER" },
  { name: "Stanford University", label: "STARTX COLLABORATIVE" },
  { name: "MIT Innovation Hub", label: "ENGINEERING ALIGNMENT" },
  { name: "AWS Activate", label: "INFRASTRUCTURE PROVIDER" },
  { name: "Google for Startups", label: "AI INITIATIVE MEMBER" },
  { name: "Microsoft Founders Hub", label: "SCALEUP SYNDICATE" },
  { name: "Berkeley SkyDeck", label: "ACADEMIC INCUBATOR" },
];

export default function Trust() {
  // Duplicate list to achieve a seamless loop in the slider
  const doublePartners = [...partners, ...partners];

  return (
    <section className="relative py-16 bg-[#030307] border-y border-white/5 overflow-hidden z-10">
      {/* Soft gradient blur overlays on the sides of the slider */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030307] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030307] to-transparent z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 text-center mb-8"
        >
          Backed by Leading Global Accelerators and Startup Ecosystems
        </motion.p>

        {/* Scrolling track */}
        <div className="w-full flex overflow-hidden py-4">
          <motion.div
            className="flex gap-16 md:gap-24 shrink-0 min-w-full justify-around items-center"
            animate={{ x: [0, "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear",
            }}
          >
            {doublePartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex flex-col items-start gap-1 opacity-45 hover:opacity-100 transition-opacity duration-300 select-none group"
              >
                {/* Glowing typography-driven logo */}
                <div className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue opacity-70 group-hover:bg-accent-purple transition-colors duration-300" />
                  {partner.name}
                </div>
                <div className="text-[9px] font-semibold text-slate-500 tracking-wider">
                  {partner.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
