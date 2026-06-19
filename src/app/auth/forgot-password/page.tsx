"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, ArrowLeft, Send, Check } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Link from "next/link";
import IdentityChamberBackground from "@/components/effects/IdentityChamberBackground";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setShake(false);

    if (!email || !email.includes("@")) {
      setError("Please specify a valid email address.");
      setShake(true);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to trigger recovery link.");
        setShake(true);
      } else {
        setSuccess("Recovery links dispatched! Audits logs checking instructions.");
      }
    } catch (err) {
      console.error(err);
      setError("Connection failure to dispatch nodes.");
      setShake(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#020205] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* 3D Swirling Background */}
      <IdentityChamberBackground />

      {/* Cybernetic sweep overlay */}
      <div className="scanner-overlay" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, x: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: shake ? [0, -10, 10, -10, 10, 0] : 0,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        className="w-full max-w-md relative z-10"
      >
        <div className="apple-glass p-8 md:p-10">
          
          {/* Header */}
          <div className="text-center">
            <Link href="/auth/login" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-white transition-colors mb-6 group font-bold">
              <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> Back to Sign In
            </Link>
            
            <h1 className="text-xl font-extrabold text-white tracking-tight">
              Recover Password
            </h1>
            <p className="text-xs text-slate-400 mt-2 font-medium">
              Provide your email to receive recovery instructions.
            </p>
          </div>

          {/* Feedback alerts */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl font-bold"
              >
                ✕ {error}
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 p-3.5 bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-xs rounded-xl font-bold flex gap-2"
              >
                <Check size={16} className="shrink-0 mt-0.5" />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {!success && (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              
              {/* Email Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Mail size={14} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Form Button */}
              <div className="mt-4">
                <MagneticButton
                  variant="glow"
                  size="lg"
                  type="submit"
                  disabled={loading}
                  className="w-full justify-center text-xs font-bold py-3 shadow-lg shadow-accent-purple/10"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Reset Instructions <Send size={14} className="ml-1.5" />
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          )}

        </div>
      </motion.div>
    </main>
  );
}
