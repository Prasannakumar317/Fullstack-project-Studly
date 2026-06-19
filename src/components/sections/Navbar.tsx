"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Rocket, Sparkles, Layers, ShieldCheck } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";
import Link from "next/link";

const navLinks = [
  {
    name: "Features",
    href: "#features",
    dropdown: [
      { name: "AI Startup Validation", desc: "Test market viability using AI models.", icon: Sparkles },
      { name: "Founder Roadmap", desc: "Build execution stages with automated milestones.", icon: Rocket },
      { name: "Funding Navigator", desc: "Match your profile with equity/non-dilutive grants.", icon: Layers },
      { name: "Investor CRM", desc: "Find and match VCs & angel networks.", icon: ShieldCheck },
    ],
  },
  {
    name: "Solutions",
    href: "#how-it-works",
  },
  {
    name: "Pricing",
    href: "#pricing",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-4 inset-x-0 z-50 px-4 md:px-8 select-none pointer-events-none">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`mx-auto max-w-6xl w-full pointer-events-auto rounded-full transition-all duration-500 border ${
            scrolled
              ? "apple-glass py-2 px-4 shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
              : "bg-transparent border-transparent py-4 px-2"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.35)] group-hover:scale-105 transition-transform duration-300">
                <span className="font-extrabold text-black text-sm">S</span>
              </div>
              <span className="font-bold text-base tracking-tight text-white group-hover:text-slate-300 transition-colors duration-300">
                STUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">LYF</span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1.5">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredLink(link.name);
                    if (link.dropdown) setActiveDropdown(link.name);
                  }}
                  onMouseLeave={() => {
                    setHoveredLink(null);
                    setActiveDropdown(null);
                  }}
                >
                  <a
                    href={link.href}
                    className="px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 rounded-full transition-all duration-300 select-none relative"
                  >
                    {link.name}
                    {link.dropdown && (
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${
                          activeDropdown === link.name ? "rotate-180" : ""
                        }`}
                      />
                    )}

                    {/* Animated gliding hover background */}
                    {hoveredLink === link.name && (
                      <motion.span
                        layoutId="navHover"
                        className="absolute inset-0 bg-white/5 rounded-full -z-10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </a>

                  {/* Dropdown menu */}
                  {link.dropdown && (
                    <AnimatePresence>
                      {activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.95 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 p-3 rounded-2xl apple-glass shadow-2xl"
                        >
                          <div className="grid gap-1.5">
                            {link.dropdown.map((subItem) => {
                              const IconComp = subItem.icon;
                              return (
                                <a
                                  key={subItem.name}
                                  href={link.href}
                                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors duration-200 group"
                                >
                                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-accent-blue group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-accent-blue group-hover:to-accent-purple transition-all duration-300">
                                    <IconComp size={14} />
                                  </div>
                                  <div>
                                    <div className="text-xs font-bold text-white group-hover:text-accent-blue transition-colors duration-200">
                                      {subItem.name}
                                    </div>
                                    <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                                      {subItem.desc}
                                    </div>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/auth/login">
                <MagneticButton variant="link" size="sm" className="text-xs font-bold">
                  Login
                </MagneticButton>
              </Link>
              <Link href="/auth/register">
                <MagneticButton variant="glow" size="sm" className="text-xs font-bold shadow-md shadow-accent-blue/10">
                  Get Started
                </MagneticButton>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-40 lg:hidden p-6 apple-glass shadow-2xl flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-2">
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-bold text-slate-200 hover:text-white py-1 flex justify-between items-center"
                  >
                    {link.name}
                  </a>
                  {link.dropdown && (
                    <div className="pl-4 border-l border-white/5 flex flex-col gap-2 mt-1">
                      {link.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-xs text-slate-400 hover:text-white py-1"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="h-px bg-white/5" />

            <div className="flex flex-col gap-3">
              <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <MagneticButton
                  variant="glass"
                  size="md"
                  className="w-full justify-center text-xs font-bold"
                >
                  Login
                </MagneticButton>
              </Link>
              <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <MagneticButton
                  variant="glow"
                  size="md"
                  className="w-full justify-center text-xs font-bold"
                >
                  Get Started
                </MagneticButton>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
