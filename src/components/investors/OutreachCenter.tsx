"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Copy, Check, Plus, Trash2, Calendar, FileText, Send, ChevronRight, RefreshCw } from "lucide-react";

const Linkedin = (props: { size?: number; className?: string }) => (
  <svg
    width={props.size || 16}
    height={props.size || 16}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={props.className}
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

interface SelectedInvestor {
  name: string;
  firm: string;
  stage: string;
  focus: string[];
}

interface OutreachCenterProps {
  activeInvestor: SelectedInvestor | null;
  startupName?: string;
  startupIndustry?: string;
}

interface Lead {
  id: string;
  name: string;
  firm: string;
  status: "Lead" | "Contacted" | "Replied" | "Meeting" | "Closed";
  date: string;
  notes: string;
}

const STATUS_COLUMNS = [
  { key: "Lead", label: "Discovery", color: "from-blue-500/20 to-blue-600/5 text-blue-400 border-blue-500/30" },
  { key: "Contacted", label: "Outreach Sent", color: "from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/30" },
  { key: "Replied", label: "In Discussion", color: "from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30" },
  { key: "Meeting", label: "Pitch Scheduled", color: "from-cyan-500/20 to-cyan-600/5 text-cyan-400 border-cyan-500/30" },
  { key: "Closed", label: "Committed", color: "from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30" },
];

export default function OutreachCenter({ activeInvestor, startupName = "My Startup", startupIndustry = "Artificial Intelligence" }: OutreachCenterProps) {
  const [activeTab, setActiveTab] = useState<"email" | "linkedin" | "followup">("email");
  const [copied, setCopied] = useState(false);
  const [templateText, setTemplateText] = useState("");
  
  // Pipeline CRM State
  const [leads, setLeads] = useState<Lead[]>([
    { id: "lead_1", name: "Sarah Jenkins", firm: "Apex Ventures", status: "Contacted", date: "2026-06-18", notes: "Shared pitch deck via cold email." },
    { id: "lead_2", name: "David Chen", firm: "Horizon Capital", status: "Replied", date: "2026-06-17", notes: "Asked about unit economics. Sending details." },
    { id: "lead_3", name: "Elena Rostova", firm: "Aether Syndicate", status: "Meeting", date: "2026-06-25", notes: "Introductory Zoom call scheduled." },
    { id: "lead_4", name: "Marc Andreessen", firm: "a16z", status: "Lead", date: "2026-06-15", notes: "High match score on AI tooling infrastructure." }
  ]);

  // Form for new lead
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadFirm, setNewLeadFirm] = useState("");
  const [newLeadStatus, setNewLeadStatus] = useState<Lead["status"]>("Lead");
  const [showAddLead, setShowAddLead] = useState(false);

  const targetInvestor = activeInvestor || {
    name: "Alex Sterling",
    firm: "Nexus Ventures",
    stage: "Seed & Series A",
    focus: ["SaaS", "AI/ML", "B2B Infrastructure"]
  };

  // Generate templates based on investor focus
  const generateTemplate = (type: typeof activeTab) => {
    const focusStr = targetInvestor.focus.slice(0, 2).join(" & ");
    switch (type) {
      case "email":
        return `Subject: Partnership Inquiry: ${startupName} x ${targetInvestor.firm}\n\nHi ${targetInvestor.name},\n\nI saw your recent investments in ${focusStr} and noticed your active thesis around B2B SaaS architecture at ${targetInvestor.firm}.\n\nWe are building ${startupName}, an intelligent platform focused on optimizing developer workflows using generative AI. We've recently launched our beta, scaling to 15k users with 22% MoM growth.\n\nGiven your focus, I thought this would align perfectly with your investment criteria. I’d love to send over our brief 10-slide deck or schedule a quick 10-minute introductory sync next week.\n\nWould you be open to a brief call?\n\nBest regards,\n[Your Name]\nFounder, ${startupName}`;
      case "linkedin":
        return `Hi ${targetInvestor.name}, I follow your insights on ${targetInvestor.firm}'s investments in ${focusStr}. We are building ${startupName} within the same domain and just crossed major traction milestones. Would love to connect here and share our pitch deck if you are open to it. Thanks!`;
      case "followup":
        return `Subject: Re: Partnership Inquiry: ${startupName} x ${targetInvestor.firm}\n\nHi ${targetInvestor.name},\n\nHope you're having a productive week.\n\nI wanted to follow up on my previous note regarding ${startupName}. Since then, we have finalized a major partnership with Stripe and secured a pilot with three enterprise customers.\n\nWe are closing our Seed round in the next two weeks, and would love to see if ${targetInvestor.firm} would like to participate. Let me know if you have 10 minutes for a quick update call this week.\n\nBest,\n[Your Name]`;
    }
  };

  useEffect(() => {
    setTemplateText(generateTemplate(activeTab));
  }, [activeTab, activeInvestor]);

  const handleCopy = () => {
    navigator.clipboard.writeText(templateText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadFirm) return;

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      name: newLeadName,
      firm: newLeadFirm,
      status: newLeadStatus,
      date: new Date().toISOString().split("T")[0],
      notes: "Created via Outreach Center."
    };

    setLeads([...leads, newLead]);
    setNewLeadName("");
    setNewLeadFirm("");
    setNewLeadStatus("Lead");
    setShowAddLead(false);
  };

  const updateLeadStatus = (id: string, nextStatus: Lead["status"]) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: nextStatus } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(leads.filter(l => l.id !== id));
  };

  const addActiveInvestorToLeads = () => {
    if (!targetInvestor) return;
    const exists = leads.some(l => l.name === targetInvestor.name && l.firm === targetInvestor.firm);
    if (exists) return;

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      name: targetInvestor.name,
      firm: targetInvestor.firm,
      status: "Lead",
      date: new Date().toISOString().split("T")[0],
      notes: `Matched via AI Discovery. Thesis: ${targetInvestor.focus.join(", ")}`
    };
    setLeads([newLead, ...leads]);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left relative pointer-events-auto">
      {/* 2-Column Split: AI Template Engine & Pipeline CRM */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Outreach Template Generator */}
        <div className="xl:col-span-5 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <Send size={14} className="text-accent-cyan" />
                  AI Outreach Sequencer
                </h3>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Contextual draft templates for {targetInvestor.name} ({targetInvestor.firm})
                </p>
              </div>
              
              <button
                onClick={addActiveInvestorToLeads}
                className="px-2.5 py-1 text-[8.5px] font-black font-mono text-accent-cyan bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/20 rounded-md transition-all uppercase tracking-wider flex items-center gap-1"
              >
                <Plus size={10} /> Add to Pipeline
              </button>
            </div>

            {/* Template Selector Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-white/[0.02] border border-white/5 p-0.5 rounded-lg">
              {(["email", "linkedin", "followup"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-1.5 text-[9px] font-bold font-mono uppercase rounded-md transition-all ${
                    activeTab === tab 
                      ? "bg-white/5 text-white border border-white/10" 
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab === "email" ? "Cold Email" : tab === "linkedin" ? "LinkedIn Note" : "Follow-up"}
                </button>
              ))}
            </div>

            {/* Editable Template Textarea */}
            <div className="relative">
              <textarea
                value={templateText}
                onChange={(e) => setTemplateText(e.target.value)}
                className="w-full h-64 bg-[#030308]/60 border border-white/5 rounded-2xl p-3 text-[10px] font-mono text-slate-300 focus:outline-none focus:border-accent-cyan/30 resize-none leading-relaxed"
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  onClick={() => setTemplateText(generateTemplate(activeTab))}
                  title="Regenerate draft"
                  className="p-1.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                >
                  <RefreshCw size={11} className="animate-hover" />
                </button>
                <button
                  onClick={handleCopy}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
                    copied 
                      ? "bg-accent-emerald text-black" 
                      : "bg-white text-black hover:bg-slate-200"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check size={11} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={11} /> Copy Draft
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Helper Alert */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-start gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1 animate-pulse" />
              <div className="font-mono text-[8.5px] text-slate-500 leading-normal">
                <span className="text-slate-300 font-bold">AI Strategist Tip:</span> This investor typically responds best to data-heavy, short cold outreach. Highlighting your growth trajectory and tech stack gives a <span className="text-accent-emerald font-bold">+18% reply rate</span> boost.
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Kanban Lead Tracker */}
        <div className="xl:col-span-7 flex flex-col gap-4">
          <div className="apple-glass bg-[#080814]/75 border-white/5 rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden h-full">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <Calendar size={14} className="text-accent-purple" />
                  Outreach CRM Pipeline
                </h3>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Track and progress investor introductions
                </p>
              </div>

              <button
                onClick={() => setShowAddLead(!showAddLead)}
                className="px-2.5 py-1 text-[8.5px] font-black font-mono text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-all uppercase tracking-wider flex items-center gap-1"
              >
                <Plus size={10} /> Add Deal
              </button>
            </div>

            {/* Add Lead Panel */}
            <AnimatePresence>
              {showAddLead && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={addLead}
                  className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col gap-3 font-mono text-[10px] overflow-hidden"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-slate-500 text-[8.5px] uppercase font-bold">Investor Name</label>
                      <input
                        type="text"
                        required
                        value={newLeadName}
                        onChange={(e) => setNewLeadName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="bg-[#030308]/80 border border-white/10 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-accent-purple/40"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-slate-500 text-[8.5px] uppercase font-bold">Fund / Firm</label>
                      <input
                        type="text"
                        required
                        value={newLeadFirm}
                        onChange={(e) => setNewLeadFirm(e.target.value)}
                        placeholder="e.g. Apex Ventures"
                        className="bg-[#030308]/80 border border-white/10 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-accent-purple/40"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-[8.5px] uppercase font-bold">Status:</span>
                      <select
                        value={newLeadStatus}
                        onChange={(e) => setNewLeadStatus(e.target.value as Lead["status"])}
                        className="bg-[#030308]/80 border border-white/10 rounded-lg px-2 py-1 text-white focus:outline-none text-[9px]"
                      >
                        <option value="Lead">Discovery</option>
                        <option value="Contacted">Outreach Sent</option>
                        <option value="Replied">In Discussion</option>
                        <option value="Meeting">Pitch Scheduled</option>
                        <option value="Closed">Committed</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddLead(false)}
                        className="px-3 py-1 bg-white/5 border border-white/5 rounded-md hover:bg-white/10 text-slate-400 font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 bg-accent-purple text-white border border-accent-purple/30 rounded-md hover:bg-accent-purple/80 font-black uppercase tracking-wider"
                      >
                        Save Lead
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Kanban Columns Layout */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 h-[360px] overflow-y-auto pr-1">
              {STATUS_COLUMNS.map((column) => {
                const columnLeads = leads.filter((l) => l.status === column.key);

                return (
                  <div key={column.key} className="flex flex-col gap-2 bg-[#04040e]/60 border border-white/5 rounded-2xl p-2.5 min-h-[300px]">
                    <div className="flex items-center justify-between border-b border-white/5 pb-1">
                      <span className="text-[8px] font-black font-mono text-slate-400 uppercase tracking-wider">
                        {column.label}
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-white/5 text-[7.5px] font-mono text-slate-500 font-bold">
                        {columnLeads.length}
                      </span>
                    </div>

                    {/* Column Content */}
                    <div className="flex flex-col gap-2 overflow-y-auto flex-1 select-none">
                      <AnimatePresence>
                        {columnLeads.map((lead) => (
                          <motion.div
                            key={lead.id}
                            layoutId={lead.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-2.5 rounded-xl bg-[#08081c]/90 border border-white/5 hover:border-white/10 transition-all flex flex-col gap-1.5 group cursor-pointer relative"
                          >
                            <div>
                              <div className="text-[9.5px] text-white font-bold tracking-tight truncate leading-tight">
                                {lead.name}
                              </div>
                              <div className="text-[7.5px] text-slate-500 font-mono font-bold truncate">
                                {lead.firm}
                              </div>
                            </div>

                            {/* Status Stepper Action buttons */}
                            <div className="flex items-center justify-between border-t border-white/5 pt-1 mt-1">
                              <span className="text-[6.5px] text-slate-600 font-mono">
                                {lead.date}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => deleteLead(lead.id)}
                                  className="p-1 rounded hover:bg-red-500/10 text-slate-600 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                                  title="Delete lead"
                                >
                                  <Trash2 size={9} />
                                </button>
                                {column.key !== "Closed" && (
                                  <button
                                    onClick={() => {
                                      const nextIndex = STATUS_COLUMNS.findIndex(c => c.key === column.key) + 1;
                                      if (nextIndex < STATUS_COLUMNS.length) {
                                        updateLeadStatus(lead.id, STATUS_COLUMNS[nextIndex].key as Lead["status"]);
                                      }
                                    }}
                                    className="p-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                                    title="Advance Status"
                                  >
                                    <ChevronRight size={10} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      
                      {columnLeads.length === 0 && (
                        <div className="flex-1 flex items-center justify-center border border-dashed border-white/[0.02] rounded-xl py-6">
                          <span className="text-[7.5px] font-mono text-slate-700 uppercase font-black">
                            Empty
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
