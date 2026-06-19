"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, ShieldCheck, AlertCircle, Sparkles, 
  Upload, CheckCircle, ChevronDown, ChevronUp 
} from "lucide-react";

interface DocInfo {
  id: string;
  name: string;
  fileName: string;
  score: number;
  status: "verified" | "review" | "missing";
  missingSections: string[];
  recommendations: string[];
}

const initialDocs: DocInfo[] = [
  {
    id: "doc_1",
    name: "Pitch Deck Proposal",
    fileName: "vektor_pitch_deck_v2.pdf",
    score: 92,
    status: "verified",
    missingSections: ["Competitor defense matrices (needs detail)", "5-Year Volumetric projections breakdown"],
    recommendations: ["Expand the slide outlining target banking API regulatory integrations.", "Convert standard list items on page 6 into visual diagram arcs."]
  },
  {
    id: "doc_2",
    name: "5-Year Financial Projections",
    fileName: "vektor_financial_model_preseed.xlsx",
    score: 78,
    status: "review",
    missingSections: ["Detailed customer acquisition cost (CAC) scaling limits", "Volumetric transaction tiers model"],
    recommendations: ["Break out separate margins models for direct vs indirect banking partners.", "Reduce annual growth curves on Series A targets to 140% (current 220% triggers compliance alerts)."]
  },
  {
    id: "doc_3",
    name: "Corporate Cap Table",
    fileName: "vektor_cap_table_equity.xlsx",
    score: 95,
    status: "verified",
    missingSections: [],
    recommendations: ["Ensure standard vesting clauses (1-year cliff, 4-year monthly) are explicitly stated in advisor shares contracts."]
  },
  {
    id: "doc_4",
    name: "FDIC Secure API Sandbox Audit Logs",
    fileName: "No File Uploaded",
    score: 0,
    status: "missing",
    missingSections: ["Complete sandboxed banking transaction audit trails"],
    recommendations: ["Provide API schema output logs verifying FDIC auto-recovery rules compliance checks."]
  },
  {
    id: "doc_5",
    name: "Business Plan & Go-To-Market Thesis",
    fileName: "vektor_business_plan_detailed.pdf",
    score: 85,
    status: "review",
    missingSections: ["Distribution partnerships channels", "Enterprise pricing matrices"],
    recommendations: ["Clarify how outbound sales forces align with direct banking core networks.", "Elaborate on the enterprise volume-discount triggers in section 3."]
  },
  {
    id: "doc_6",
    name: "Legal Articles & Delaware C-Corp Certificates",
    fileName: "vektor_incorporation_de.pdf",
    score: 98,
    status: "verified",
    missingSections: [],
    recommendations: ["Verify that local state registrations in California match Delaware filings exactly.", "Delaware certificate of good standing must be updated for Q3 reviews."]
  }
];

export default function DocumentCenter() {
  const [docsState, setDocsState] = useState<DocInfo[]>(initialDocs);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  // Trigger mock upload file
  const handleUploadMock = (docId: string) => {
    setDocsState((prev) =>
      prev.map((d) => {
        if (d.id === docId) {
          return {
            ...d,
            fileName: "vektor_uploaded_doc_secure.pdf",
            score: 88,
            status: "verified",
            recommendations: ["AI completed file scan.", "Format checks validated. Score updated."]
          };
        }
        return d;
      })
    );
  };

  return (
    <div className="w-full flex flex-col gap-4 select-none pointer-events-auto">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          <FileText size={13} className="text-accent-cyan animate-pulse" />
          AI Document Verification Center
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 font-bold uppercase">
          SECURE SCANNING ACTIVE
        </span>
      </div>

      <div className="apple-glass p-5 bg-[#05050b]/85 border-white/5 rounded-3xl flex flex-col gap-3">
        
        {/* Listing cards */}
        {docsState.map((doc) => {
          const isSelected = selectedDocId === doc.id;
          const isMissing = doc.status === "missing";
          const isReview = doc.status === "review";

          return (
            <div 
              key={doc.id}
              className={`p-3.5 rounded-xl border flex flex-col gap-3 transition-colors text-left ${
                isMissing 
                  ? "bg-red-500/[0.005] border-red-500/10 hover:border-red-500/20" 
                  : isReview
                  ? "bg-yellow-500/[0.005] border-yellow-500/10 hover:border-yellow-500/20"
                  : "bg-white/[0.005] border-white/5 hover:border-white/12"
              }`}
            >
              {/* Row grid header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-xl border shrink-0 mt-0.5 ${
                    isMissing 
                      ? "bg-red-500/10 border-red-500/20 text-red-400" 
                      : isReview 
                      ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500" 
                      : "bg-accent-emerald/10 border-accent-emerald/20 text-accent-emerald"
                  }`}>
                    <FileText size={14} />
                  </div>
                  <div>
                    <h4 className="text-[10.5px] font-black text-white tracking-wide">
                      {doc.name}
                    </h4>
                    <span className="text-[8.5px] font-mono text-slate-500 block mt-0.5">
                      File: <span className="text-slate-300 font-semibold">{doc.fileName}</span>
                    </span>
                  </div>
                </div>

                {/* Score & Controls indicators */}
                <div className="flex items-center gap-3 self-end sm:self-auto font-mono text-[9px] font-bold">
                  {doc.score > 0 ? (
                    <div className="text-right">
                      <span className="text-slate-500 block uppercase text-[7.5px]">Quality Score</span>
                      <span className={`font-black block mt-0.5 ${
                        doc.score >= 90 ? "text-accent-emerald" : "text-yellow-500"
                      }`}>
                        {doc.score}% Passing
                      </span>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleUploadMock(doc.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-red-500/20 hover:border-red-500/40 bg-red-500/5 hover:bg-red-500/10 text-red-400 cursor-pointer transition-all flex items-center gap-1.5"
                    >
                      <Upload size={10} /> Upload File
                    </button>
                  )}

                  {doc.score > 0 && (
                    <button
                      onClick={() => setSelectedDocId(isSelected ? null : doc.id)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                    >
                      {isSelected ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                </div>
              </div>

              {/* Suggestions details dropdown */}
              <AnimatePresence>
                {isSelected && doc.score > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-white/5 pt-3.5 mt-1.5 flex flex-col gap-3 text-[9.5px] leading-relaxed font-semibold text-slate-400"
                  >
                    {/* Missing fields */}
                    {doc.missingSections.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[7.5px] text-red-400 uppercase font-bold tracking-wider flex items-center gap-1">
                          <AlertCircle size={10} /> Detected Missing Information
                        </span>
                        <ul className="list-disc pl-4 text-slate-300">
                          {doc.missingSections.map((sec, i) => (
                            <li key={i}>{sec}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* AI feedback */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[7.5px] text-accent-purple uppercase font-bold tracking-wider flex items-center gap-1">
                        <Sparkles size={9} /> AI Improvement Strategy
                      </span>
                      <ul className="list-disc pl-4 text-slate-300">
                        {doc.recommendations.map((rec, i) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ul>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          );
        })}

      </div>

    </div>
  );
}
