"use client";

import React, { useState } from "react";
import { Send, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "#features" },
      { name: "Solutions", href: "#how-it-works" },
      { name: "Pricing Plans", href: "#pricing" },
      { name: "Changelog", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Grants Database", href: "#" },
      { name: "SAFE Creator Docs", href: "#" },
      { name: "Mentor Directory", href: "#" },
      { name: "Startup Library", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#" },
      { name: "Blog Posts", href: "#" },
      { name: "Careers", href: "#", badge: "Hiring" },
      { name: "Press Room", href: "#" },
    ],
  },
  {
    title: "Security & Legal",
    links: [
      { name: "Terms of Use", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "SOC-2 Audits", href: "#" },
      { name: "GDPR Compliance", href: "#" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#030307] pt-24 pb-12 overflow-hidden border-t border-white/5 z-10">
      
      {/* Bottom Glowing Aurora Mesh */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-accent-blue/15 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Logo & Newsletter Column */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <span className="font-extrabold text-black text-sm">S</span>
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                STUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">LYF</span>
              </span>
            </a>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              The premium, AI-powered Founder Operating System helping builders validate, fund, and scale SaaS products.
            </p>

            {/* Newsletter form */}
            <div className="w-full max-w-sm mt-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                Subscribe to founder updates
              </h4>
              {subscribed ? (
                <div className="text-xs font-semibold text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 p-3 rounded-xl">
                  ✓ Successfully subscribed! Vetted growth briefs heading your way.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter business email"
                    className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/20"
                  />
                  <MagneticButton variant="glow" size="sm" type="submit">
                    <Send size={12} />
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-xs text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                      >
                        {link.name}
                        {link.badge && (
                          <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-accent-purple/15 text-accent-purple border border-accent-purple/20">
                            {link.badge}
                          </span>
                        )}
                        {link.href.startsWith("http") && (
                          <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-all" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer copyright and social links */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} STUDLYF, Inc. All rights reserved. Vetted by global syndicates.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 hover:scale-105 transition-all" aria-label="Twitter">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="hover:text-slate-300 hover:scale-105 transition-all" aria-label="GitHub">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="hover:text-slate-300 hover:scale-105 transition-all" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
