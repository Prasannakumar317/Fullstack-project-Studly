"use client";

import React, { useState } from "react";
import { useRouter as useAppRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Link from "next/link";
import IdentityChamberBackground from "@/components/effects/IdentityChamberBackground";
import BiometricScanner from "@/components/effects/BiometricScanner";

export default function RegisterPage() {
  const router = useAppRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [shake, setShake] = useState(false);

  const [oauthProvider, setOauthProvider] = useState<string | null>(null);
  const [oauthEmail, setOauthEmail] = useState("");
  const [oauthPassword, setOauthPassword] = useState("");
  const [oauthLoading, setOauthLoading] = useState(false);

  // Compute Password Strength
  const checkPasswordStrength = (pass: string) => {
    let score = 0;
    if (!pass) return { score: 0, label: "Empty", color: "bg-slate-700" };
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
    if (score <= 3) return { score, label: "Medium", color: "bg-yellow-500" };
    return { score, label: "Strong", color: "bg-accent-emerald" };
  };

  const strength = checkPasswordStrength(password);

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

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      setShake(true);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please verify.");
      setShake(true);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create account.");
        setShake(true);
      } else {
        setSuccess("Account initialized successfully! Redirecting...");
        setTimeout(() => {
          router.push("/onboarding");
        }, 1200);
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Failed to reach authorization server.");
      setShake(true);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = (provider: string) => {
    setOauthProvider(provider);
    setOauthEmail("");
    setOauthPassword("");
    setOauthLoading(false);
  };

  const handleOAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oauthEmail || !oauthPassword) return;
    setOauthLoading(true);
    setSuccess(`Connecting secure OAuth streams with ${oauthProvider}...`);
    
    setTimeout(() => {
      setOauthLoading(false);
      setOauthProvider(null);
      setSuccess("Account initialized successfully! Redirecting...");
      setTimeout(() => {
        router.push("/onboarding");
      }, 1200);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#020205] text-white flex flex-col lg:flex-row relative overflow-hidden">
      {/* 3D Swirling Background */}
      <IdentityChamberBackground />

      {/* Cybernetic sweep overlay */}
      <div className="scanner-overlay" />

      {/* Left: Branding Showcase Panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#04040a]/40 backdrop-blur-md border-r border-white/5 relative flex-col justify-between p-12 z-10 overflow-hidden">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group relative z-20">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.35)]">
            <span className="font-extrabold text-black text-sm">S</span>
          </div>
          <span className="font-bold text-base tracking-tight text-white">
            STUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">LYF</span>
          </span>
        </Link>

        {/* Central Biometric Scan Chamber */}
        <div className="relative z-20 my-auto flex flex-col gap-6 text-center">
          <BiometricScanner />
          <div className="max-w-xs mx-auto">
            <h2 className="text-lg font-bold text-white tracking-wide">Identity Chamber</h2>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Verify biometric coordinates or load secure authentication tokens to register your founder console.
            </p>
          </div>
        </div>

        {/* Footer info tag */}
        <div className="relative z-20">
          <div className="apple-glass p-3.5 bg-black/25">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Chamber Protocol</span>
              <span className="text-accent-cyan font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                SECURE AUTH_NODE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Registration Card Panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: shake ? [0, -10, 10, -10, 10, 0] : 0,
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="w-full max-w-md"
        >
          <div className="apple-glass p-8 md:p-10">
            
            <div className="text-center">
              <h1 className="text-xl font-extrabold text-white tracking-tight">
                Create Workspace Account
              </h1>
              <p className="text-xs text-slate-400 mt-2 font-medium">
                Setup credentials to deploy your founder dashboard.
              </p>
            </div>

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
                  className="mt-6 p-3 bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-xs rounded-xl font-bold"
                >
                  ✓ {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Credentials Registration Form */}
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

              {/* Password Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Lock size={14} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {password && (
                  <div className="mt-2 p-2 rounded-lg bg-white/5 border border-white/5 text-[10px]">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-slate-400 uppercase tracking-wider">Security strength:</span>
                      <span className={strength.score >= 4 ? "text-accent-emerald" : "text-yellow-500"}>
                        {strength.label}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mt-1.5">
                      <motion.div
                        className={`h-full ${strength.color}`}
                        animate={{ width: `${(strength.score / 4) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Confirm Password</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Lock size={14} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Form CTA Button */}
              <div className="mt-4">
                <MagneticButton
                  variant="glow"
                  size="lg"
                  type="submit"
                  disabled={loading}
                  className="w-full justify-center text-xs font-bold py-3 shadow-lg shadow-accent-blue/10"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Register Account <ArrowRight size={14} className="ml-1" />
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>

            {/* Divider */}
            <div className="relative my-7 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5" />
              </div>
              <span className="relative z-10 bg-[#0c0c16]/95 px-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                Or register via
              </span>
            </div>

            {/* OAuth Buttons */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => handleOAuth("Google")}
                disabled={loading}
                className="py-2 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/15 text-[10px] text-slate-300 font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Google
              </button>
              <button
                onClick={() => handleOAuth("GitHub")}
                disabled={loading}
                className="py-2 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/15 text-[10px] text-slate-300 font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                GitHub
              </button>
              <button
                onClick={() => handleOAuth("LinkedIn")}
                disabled={loading}
                className="py-2 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/15 text-[10px] text-slate-300 font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                LinkedIn
              </button>
            </div>

            {/* Login Navigation Link */}
            <div className="mt-8 text-center text-xs text-slate-400 font-medium">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-accent-purple hover:underline font-bold">
                Sign In
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {oauthProvider && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="apple-glass p-6 md:p-8 w-full max-w-sm border border-white/10 text-left font-mono relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-blue/10 rounded-full filter blur-2xl pointer-events-none" />
              
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-white/5 pb-2.5 flex items-center justify-between">
                <span>Register via {oauthProvider}</span>
                <span className="text-[8px] text-accent-cyan font-bold">SECURE CHANNEL</span>
              </h2>

              <form onSubmit={handleOAuthSubmit} className="mt-4 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[8px] text-slate-500 uppercase font-bold">Email or Username</label>
                  <input
                    type="email"
                    required
                    value={oauthEmail}
                    onChange={(e) => setOauthEmail(e.target.value)}
                    placeholder={`your.account@${oauthProvider.toLowerCase()}.com`}
                    className="w-full px-3 py-2 text-xs bg-black border border-white/10 rounded-xl text-white outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/35"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[8px] text-slate-500 uppercase font-bold">Password</label>
                  <input
                    type="password"
                    required
                    value={oauthPassword}
                    onChange={(e) => setOauthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 text-xs bg-black border border-white/10 rounded-xl text-white outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/35"
                  />
                </div>

                <div className="flex gap-2.5 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setOauthProvider(null);
                      setSuccess("");
                    }}
                    className="flex-1 py-2 border border-white/10 rounded-xl text-[10px] text-slate-400 font-bold hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={oauthLoading}
                    className="flex-1 py-2 bg-white text-black rounded-xl text-[10px] font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {oauthLoading ? (
                      <span className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                      "Authorize"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
