"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";
import { MagneticButton } from "../ui/MagneticButton";

const plans = [
  {
    name: "Builder Plan",
    desc: "For solo founders or early stages shaping their thesis.",
    priceMonthly: 79,
    priceAnnually: 63,
    features: [
      "5 AI Startup Validation Audits / mo",
      "Dynamic Milestone Roadmap",
      "Basic Funding Radar Match",
      "Standard legal template folder",
      "Single project workspace dashboard",
    ],
    cta: "Start Building Free",
    glow: "blue" as const,
    popular: false,
  },
  {
    name: "Scale Plan",
    desc: "For funded startups or builders running multi-layered projects.",
    priceMonthly: 249,
    priceAnnually: 199,
    features: [
      "Unlimited AI Startup Validation Audits",
      "Full HIPAA/Regulatory roadmap checks",
      "Premium Funding Navigator Matches",
      "Unlimited VC matches & warmth paths",
      "1 Vetted Mentor Consultation / mo",
      "Sign & store unlimited SAFE documents",
      "Priority API assistance queue",
    ],
    cta: "Acquire Scale Access",
    glow: "purple" as const,
    popular: true,
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");

  return (
    <section id="pricing" className="relative py-28 bg-[#030307] z-10 border-t border-white/5">
      {/* Top Background Glow */}
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-blue">
            Flexible Licensing
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4 text-white">
            Designed for the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple text-glow-blue">
              Modern Founder
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-base">
            No hidden support items. Unlock validated roadmap structures and financing channels.
          </p>

          {/* Toggle Billing Cycles */}
          <div className="inline-flex items-center gap-1.5 p-1 bg-white/5 rounded-full border border-white/5 mt-10">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                billingCycle === "monthly" ? "bg-white text-black" : "text-slate-400 hover:text-white"
              }`}
            >
              Billed Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annually")}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annually" ? "bg-white text-black" : "text-slate-400 hover:text-white"
              }`}
            >
              Billed Annually
              <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-accent-blue/15 text-accent-blue border border-accent-blue/20">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-6">
          {plans.map((plan) => {
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnually;

            return (
              <GlassCard
                key={plan.name}
                glowColor={plan.glow}
                className={`flex flex-col justify-between p-8 md:p-10 bg-[#08080f]/50 border-white/5 transition-all duration-300 ${
                  plan.popular
                    ? "border-accent-purple/30 shadow-[0_0_30px_rgba(168,85,247,0.1)]"
                    : ""
                }`}
              >
                <div>
                  {/* Plan Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-wider uppercase text-slate-400">
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-accent-purple/10 border border-accent-purple/30 text-accent-purple flex items-center gap-1">
                        <ShieldCheck size={10} /> Popular Option
                      </span>
                    )}
                  </div>

                  {/* Plan Description */}
                  <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Pricing Display */}
                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="text-4xl md:text-5xl font-extrabold text-white">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-500 font-semibold">
                      / month
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/5 my-8" />

                  {/* Features List */}
                  <ul className="flex flex-col gap-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check size={16} className="text-accent-blue shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action */}
                <div className="mt-10">
                  <a href="#how-it-works">
                    <MagneticButton
                      variant={plan.popular ? "glow" : "glass"}
                      size="lg"
                      className="w-full justify-center"
                    >
                      {plan.cta} <ArrowRight size={16} className="ml-1" />
                    </MagneticButton>
                  </a>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* FAQ Support Note */}
        <div className="mt-12 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
          <HelpCircle size={14} /> Custom agency or corporate plans?{" "}
          <a href="#" className="text-slate-300 hover:text-white underline font-semibold">
            Contact enterprise sales team
          </a>
        </div>
      </div>
    </section>
  );
}
