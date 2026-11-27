"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  CheckCircle2,
  Sparkles,
  Download,
  ArrowRight,
  Check,
  Building,
  Scale,
  Layers,
  ChevronRight,
  ShieldCheck,
  Plus,
  BookOpen,
  Search,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface PracticeTab {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
}

const TABS: PracticeTab[] = [
  {
    id: "mna",
    tabLabel: "M&A",
    title: "Mergers and Acquisitions",
    description:
      "Handle due diligence and transaction workflows with speed and precision. Review large volumes of documents and draft detailed agreements efficiently across deal cycles.",
    ctaText: "Explore Zobay Legal",
    ctaHref: "/solutions#mna",
  },
  {
    id: "inhouse",
    tabLabel: "IN-HOUSE",
    title: "In-House",
    description:
      "Empower legal teams with end-to-end visibility across contracts, obligations, and requests. Reduce turnaround time and support business decisions with centralized legal intelligence.",
    ctaText: "Explore Zobay Legal",
    ctaHref: "/solutions#inhouse",
  },
  {
    id: "litigation",
    tabLabel: "LITIGATION",
    title: "Litigation",
    description:
      "Prepare cases faster with AI-powered research and structured insights. Identify key arguments, organize evidence, and build stronger strategies with clarity and confidence.",
    ctaText: "Explore Zobay Legal",
    ctaHref: "/solutions#litigation",
  },
  {
    id: "realestate",
    tabLabel: "REAL ESTATE",
    title: "Real Estate",
    description:
      "Streamline due diligence, title review, and transaction documentation with AI-assisted analysis. Surface critical clauses quickly and move deals forward with greater certainty.",
    ctaText: "Explore Zobay Legal",
    ctaHref: "/solutions#realestate",
  },
];

/* ─────────────────────────────────────────────────────────────
   Mockup 1: M&A (Parallel Review & Clause Comparison)
   ───────────────────────────────────────────────────────────── */
function MnAPreview() {
  const [selectedDoc, setSelectedDoc] = useState(0);

  const docs = [
    { name: "Lease Deed - 1", term: "36 mos (Clause 2.1)", notice: "3 mos prior written notice" },
    { name: "Lease Deed - 2", term: "1 year (Clause 2.1)", notice: "1 month prior written notice" },
    { name: "Lease Deed - 3", term: "18 mos (Clause 2.1)", notice: "3 mos prior written notice" },
    { name: "Sub-Lease Agree...", term: "24 mos (Clause 3.1)", notice: "60 days prior notice" },
  ];

  return (
    <div className="relative w-full rounded-3xl bg-[#EEF3F8] p-4 sm:p-6 lg:p-7 select-none border border-slate-200/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Main Table Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="rounded-2xl bg-white border border-slate-200/90 shadow-md overflow-hidden text-left"
      >
        {/* Top Mini Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-slate-50/70 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <Layers className="size-4 text-blue-600" />
            <span>Parallel Review</span>
            <span className="text-[10px] font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200/60">
              3 Active Files
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.span
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-[11px] font-medium border border-slate-200/80 cursor-pointer transition-colors"
            >
              <Sparkles className="size-3 text-amber-500 animate-pulse" />
              Ask Zobay Legal
            </motion.span>
            <div className="size-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-200 transition-colors">
              <Plus className="size-3.5" />
            </div>
          </div>
        </div>

        {/* Multi-File Split Table */}
        <div className="grid grid-cols-12 divide-x divide-slate-100 text-[11px] sm:text-xs">
          {/* File sidebar list with micro-interaction */}
          <div className="col-span-3 bg-slate-50/50 p-3 space-y-1.5 hidden sm:block">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 px-1 py-0.5">
              Documents ({docs.length})
            </div>
            {docs.map((f, i) => (
              <motion.button
                key={i}
                type="button"
                onClick={() => setSelectedDoc(i)}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[11px] font-medium transition-all text-left cursor-pointer",
                  selectedDoc === i
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/90 font-semibold"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/70"
                )}
              >
                <div className="flex items-center gap-2 truncate">
                  <FileText className={cn("size-3.5 shrink-0", selectedDoc === i ? "text-blue-600" : "text-slate-400")} />
                  <span className="truncate">{f.name}</span>
                </div>
                {selectedDoc === i && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="size-4 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600"
                  >
                    <Check className="size-2.5 stroke-[3]" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Table Comparison Content */}
          <div className="col-span-12 sm:col-span-9 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400 pb-1.5 border-b border-slate-100">
              <span className="flex items-center gap-1">
                <span>Termination Rights</span>
                <span className="text-[9px] text-slate-400 font-normal">(4 clauses mapped)</span>
              </span>
              <span>Lease Term &amp; Duration</span>
            </div>

            {/* Row 1 */}
            <motion.div
              animate={{ backgroundColor: selectedDoc === 0 ? "rgba(239, 246, 255, 0.6)" : "transparent" }}
              className="grid grid-cols-2 gap-3 text-slate-700 leading-snug p-2 rounded-lg border border-transparent transition-colors"
            >
              <p className="text-[11px] sm:text-xs">
                Only the Lessee may terminate early, on <strong className="text-slate-900 font-semibold">three months&apos; prior written notice</strong> to the Lessor (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-semibold text-slate-900">36 months</span>, from 1 August 2022 to 31 July 2025 (Clause 2.1)
              </p>
            </motion.div>

            {/* Row 2 */}
            <motion.div
              animate={{ backgroundColor: selectedDoc === 1 ? "rgba(239, 246, 255, 0.6)" : "transparent" }}
              className="grid grid-cols-2 gap-3 text-slate-700 leading-snug p-2 rounded-lg border border-transparent transition-colors"
            >
              <p className="text-[11px] sm:text-xs">
                Either party may terminate the lease early on <strong className="text-slate-900 font-semibold">one month&apos;s prior written notice</strong> (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-semibold text-slate-900">1 year</span>, from 1 January 2023 to 31 December 2023 (Clause 2.1)
              </p>
            </motion.div>

            {/* Row 3 */}
            <motion.div
              animate={{ backgroundColor: selectedDoc === 2 ? "rgba(239, 246, 255, 0.6)" : "transparent" }}
              className="grid grid-cols-2 gap-3 text-slate-700 leading-snug p-2 rounded-lg border border-transparent transition-colors"
            >
              <p className="text-[11px] sm:text-xs">
                Only the Lessee may terminate early on <strong className="text-slate-900 font-semibold">three months&apos; prior written notice</strong> (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-semibold text-slate-900">18 months</span>, from 1 October 2023 to 31 March 2025 (Clause 2.1)
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Floating Foreground Card: Termination Rights Inspector (with micro-hover) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        transition={{ delay: 0.15, duration: 0.45, ease: framerEase }}
        className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:right-4 sm:max-w-md w-full bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-4 text-left text-xs"
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2 font-semibold text-slate-900 text-xs sm:text-sm">
            <span className="size-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Termination Rights</span>
          </div>
          <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60">
            File Details (Clause 7.2)
          </span>
        </div>

        <p className="mt-2 text-slate-600 text-[11px] sm:text-xs leading-relaxed">
          Lessee may terminate after the lock-in six months&apos; written notice (Clause 1.1). The Lessee must also terminate early on three months&apos; prior written notice (Clause 7.2).
        </p>

        <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50/70 border-l-4 border-l-amber-500 border border-amber-200/60 text-[11px] text-amber-950 leading-relaxed font-sans shadow-xs">
          <span className="font-bold text-amber-950 block mb-0.5">Mutual right due to lock in:</span>
          After the initial period of 36 months, <strong className="font-semibold underline decoration-amber-400">either party may terminate the Lease</strong> by giving the other <strong className="font-semibold">six months&apos; prior written notice</strong>, without assigning any reason.
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 2: IN-HOUSE (Word Add-in Redlining & Playbook Enforcement)
   ───────────────────────────────────────────────────────────── */
function InHousePreview() {
  const [selectedTerm, setSelectedTerm] = useState("15 Days");
  const [replaced, setReplaced] = useState(false);

  return (
    <div className="relative w-full rounded-3xl bg-[#EEF3F8] p-4 sm:p-6 lg:p-7 select-none border border-slate-200/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Background Word Document Sheet */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm text-left text-slate-700 space-y-2 opacity-55">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>Master Services Agreement · Draft v4.2</span>
          <span>Confidential</span>
        </div>
        <div className="text-xs font-bold text-slate-900 pt-1">
          6. TERM AND TERMINATION
        </div>
        <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
          6.1 Payment Terms: The Service Provider shall bill the Customer through an invoice for each user. All payments for account must be received by Service Provider within{" "}
          {replaced ? (
            <motion.span
              initial={{ scale: 0.9, backgroundColor: "#D1FAE5" }}
              animate={{ scale: 1, backgroundColor: "#ECFDF5" }}
              className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded border border-emerald-300 inline-flex items-center gap-1"
            >
              <Check className="size-3" /> 15 calendar days
            </motion.span>
          ) : (
            <span className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-mono font-medium line-through decoration-red-500">
              [30] calendar days
            </span>
          )}{" "}
          of the date of invoice. Failure to tender timely payment shall constitute a material breach...
        </p>
        <div className="text-xs font-bold text-slate-900 pt-1">
          7. REMEDIES AND GOVERNING LAW
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed truncate">
          7.1 Either party may pursue equitable relief before the competent jurisdictional benches...
        </p>
      </div>

      {/* Floating Foreground: Zobay Legal Add-in for Word Modal */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        transition={{ delay: 0.15, duration: 0.45, ease: framerEase }}
        className="mt-4 sm:mt-0 sm:absolute sm:inset-x-6 sm:bottom-4 bg-white rounded-2xl border border-slate-300 shadow-2xl p-4 sm:p-5 text-left z-10"
      >
        {/* Add-in Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="size-7 rounded-lg bg-[#005A9E] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              W
            </div>
            <div>
              <span className="font-bold text-xs sm:text-sm text-slate-900 block leading-tight">
                Zobay Legal Add-in for Word
              </span>
              <span className="text-[10px] text-slate-400">Playbook Engine Active</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/60 text-[11px]">
              Suggest (2)
            </span>
            <span className="text-slate-400 hover:text-slate-600 text-[11px] cursor-pointer">
              Review Playbooks
            </span>
          </div>
        </div>

        {/* Suggestion Card 1 */}
        <div className="mt-3.5 p-3.5 rounded-xl border border-red-200/90 bg-red-50/40 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <span className="size-2 rounded-full bg-red-500 animate-ping" />
              <span>Payment Terms (Invoice Payment Period)</span>
            </div>
            <span className="text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full border border-red-200">
              Not Acceptable
            </span>
          </div>

          <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
            Clause 6.1 sets payment period at <strong className="text-slate-900 font-semibold">[30] days</strong>. Your enterprise playbook mandates a maximum payment term of <strong className="text-emerald-700 font-semibold">15 days</strong>, rendering standard 30-day terms not compliant.
          </p>

          {/* Interactive Options & Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-red-100">
            <div className="flex items-center gap-1.5 text-[10px]">
              {["Due on Receipt", "7 Days", "15 Days", "30 Days"].map((opt) => {
                const isSelected = selectedTerm === opt;
                const isPlaybook = opt === "15 Days";
                const isRejected = opt === "30 Days";
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedTerm(opt)}
                    className={cn(
                      "px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer",
                      isSelected && isPlaybook
                        ? "bg-emerald-600 text-white font-semibold shadow-xs flex items-center gap-1"
                        : isSelected
                        ? "bg-slate-900 text-white font-semibold shadow-xs"
                        : isRejected
                        ? "bg-red-100/80 text-red-700 line-through hover:bg-red-200/80"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    {isSelected && isPlaybook && <Check className="size-2.5 stroke-[3]" />}
                    <span>{opt}</span>
                    {isPlaybook && <span className="text-[9px] opacity-80">(Playbook)</span>}
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setReplaced(true)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer",
                replaced
                  ? "bg-emerald-600 text-white"
                  : "bg-[#0E1B38] text-white hover:bg-[#1a2d54]"
              )}
            >
              {replaced ? "Replaced in Doc ✓" : "Redline & Replace"}
            </motion.button>
          </div>
        </div>

        {/* Suggestion Card 2 Mini */}
        <div className="mt-2.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-[11px]">
          <span className="text-slate-700 font-medium truncate">
            Termination for Non-Payment · Requires 15-day cure notice
          </span>
          <span className="text-red-600 text-[10px] font-bold">
            Action Needed
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 3: LITIGATION (AI Legal Synthesis & Court Viewer)
   ───────────────────────────────────────────────────────────── */
function LitigationPreview() {
  return (
    <div className="relative w-full rounded-3xl bg-[#EEF3F8] p-4 sm:p-6 lg:p-7 select-none border border-slate-200/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Left: Court Judgment Document Viewer */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: framerEase }}
          className="md:col-span-5 rounded-2xl bg-white border border-slate-200/90 shadow-md p-4 text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[10px] text-slate-400">
              <span className="font-bold text-slate-700 truncate max-w-[150px]">
                CHOWDHURY BUILDERS v. STATE
              </span>
              <span className="text-blue-600 font-medium hover:underline cursor-pointer">
                View Source
              </span>
            </div>

            <div className="mt-3 space-y-2 text-[10px] text-slate-500 font-sans leading-relaxed">
              <div className="text-[11px] font-bold text-slate-900 flex items-center gap-1.5">
                <Scale className="size-3 text-slate-400" />
                <span>Calcutta High Court · S. 138 NI Act</span>
              </div>
              <div className="relative p-2 rounded-lg bg-amber-100/90 text-amber-950 border border-amber-200/70 leading-snug shadow-xs">
                <span className="font-semibold block text-[10px] text-amber-900 mb-0.5">Judicial Finding (Para 14):</span>
                &ldquo;...The statutory notice under proviso (b) to Section 138 must be served within thirty days of receiving information from the bank regarding dishonour...&rdquo;
              </div>
              <p className="leading-snug text-slate-600 pt-0.5">
                Where the drawer of the cheque fails to make payment within fifteen days of receipt of said notice, cause of action arises for filing complaint under Section 142 within one month.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
            <span>Page 4 of 24</span>
            <span className="font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
              100% Zoom
            </span>
          </div>
        </motion.div>

        {/* Right: AI Intelligence Synthesis Card */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: framerEase }}
          className="md:col-span-7 rounded-2xl bg-white border border-slate-200/90 shadow-md p-4 sm:p-5 text-left flex flex-col justify-between"
        >
          <div>
            {/* Ask Zobay Legal Query Bubble */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-800 font-medium flex items-start gap-2.5 shadow-xs">
              <div className="size-5 rounded-md bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="size-3" />
              </div>
              <p className="leading-snug">
                What are the limitation periods and procedure steps for a Section 138 complaint on a dishonoured cheque? Cite statutory provisions and key decisions.
              </p>
            </div>

            {/* AI Synthesized Answer */}
            <div className="mt-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  Legal Framework
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Ingredients &amp; Notice
                </span>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                Section 138 applies only if the cheque was presented within validity. The drawer must be issued a statutory notice demanding payment within <strong className="text-slate-900 font-semibold">15 days</strong> of receiving bank memo. If drawer fails to tender payment within 15 days, complaint must be filed within <strong className="text-slate-900 font-semibold">1 month</strong> before Judicial Magistrate.
              </p>
            </div>
          </div>

          {/* Citations Pill Bar */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200">
              <Scale className="size-3 text-slate-500" />
              4 Sources · Supreme Court of India · Sec 138 NI Act
            </span>
            <span className="text-blue-600 font-semibold hover:underline cursor-pointer flex items-center gap-1">
              Full Precedents <ChevronRight className="size-3" />
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 4: REAL ESTATE (Vernacular Deed OCR & Dual Translation)
   ───────────────────────────────────────────────────────────── */
function RealEstatePreview() {
  const [viewMode, setViewMode] = useState<"dual" | "original" | "translated">("dual");

  return (
    <div className="relative w-full rounded-3xl bg-[#EEF3F8] p-4 sm:p-6 lg:p-7 select-none border border-slate-200/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="rounded-2xl bg-white border border-slate-200/90 shadow-md overflow-hidden text-left"
      >
        {/* Window Top Bar: Zobay Legal Translate */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 bg-slate-50/80">
          <div className="flex items-center gap-2">
            <BookOpen className="size-4 text-blue-600" />
            <span className="font-bold text-xs sm:text-sm text-slate-900">
              Zobay Legal Translate
            </span>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold border border-emerald-200">
              Judicial OCR
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px]">
            <button
              type="button"
              onClick={() => setViewMode("dual")}
              className={cn(
                "px-3 py-1 rounded-md font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-xs",
                viewMode === "dual"
                  ? "bg-[#0E1B38] text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              )}
            >
              <Download className="size-3" /> Download Dual View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("original")}
              className={cn(
                "px-2.5 py-1 rounded-md border font-medium transition-all cursor-pointer hidden sm:inline-block",
                viewMode === "original"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              Original
            </button>
            <button
              type="button"
              onClick={() => setViewMode("translated")}
              className={cn(
                "px-2.5 py-1 rounded-md border font-medium transition-all cursor-pointer hidden sm:inline-block",
                viewMode === "translated"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              Translated
            </button>
          </div>
        </div>

        {/* Side-by-Side Dual View */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-4 gap-4">
          {/* Left: Original Scanned Vernacular Document */}
          {(viewMode === "dual" || viewMode === "original") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                <span>Original Scanned Folio (Regional Registry)</span>
                <span className="text-amber-600 font-mono">Folio 182</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF7EE] border border-amber-200/60 font-serif text-[11px] text-stone-700 space-y-2 shadow-inner">
                <div className="flex items-center justify-between border-b border-amber-200/40 pb-1.5 text-[9px] text-amber-800 font-mono font-semibold">
                  <span>SUB-REGISTRAR OFFICE SEAL</span>
                  <span>REG. NO. 4582/2021</span>
                </div>
                <p className="leading-relaxed italic opacity-85">
                  ಶ್ರೀ ಸೂರ್ಯೋದಯ ಪತ್ರ ... ಸದರಿ ಸರ್ವೆ ನಂ. 142/2A ರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಬರುವ ಸ್ವತ್ತಿನ ಪೂರ್ವಕ್ಕೆ ಮುಖ್ಯ ರಸ್ತೆ, ಪಶ್ಚಿಮಕ್ಕೆ ರಸ್ತೆ, ಉತ್ತರಕ್ಕೆ ರಾಜಕಾಲುವೆ, ದಕ್ಷಿಣಕ್ಕೆ ಖಾಸಗಿ ಜಮೀನು ...
                </p>
                <div className="pt-1.5 text-[9px] text-stone-500 font-sans flex items-center gap-2 border-t border-amber-200/30">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <span>Stamped Government Registry Folio Authenticated</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Right: Certified English Translation */}
          {(viewMode === "dual" || viewMode === "translated") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                <span>Certified English Translation</span>
                <span className="text-emerald-600 font-bold">99.8% Confidence</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-700 space-y-2 font-sans">
                <div className="font-bold text-xs text-slate-900 border-b border-slate-200/60 pb-1 flex items-center justify-between">
                  <span>DEED OF ABSOLUTE SALE · SY NO. 142/2A</span>
                  <span className="text-[10px] font-normal text-slate-400">Page 1 of 3</span>
                </div>
                <p className="text-[10px] leading-relaxed">
                  <strong className="text-slate-900 font-semibold">Property Description:</strong> All that piece and parcel of residential land measuring 2,400 sq.ft situated at Survey No. 142/2A.
                </p>
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-[10px] space-y-0.5 shadow-xs">
                  <div className="font-semibold text-slate-900">Boundaries:</div>
                  <div className="text-slate-600">North: 40ft Main Road | South: Smt. Gowramma</div>
                  <div className="text-slate-600">East: Sy No. 142/1 | West: 30ft Cross Road</div>
                </div>
                <div className="text-[10px] text-emerald-700 font-semibold pt-0.5">
                  Consideration: INR 48,50,000/- acknowledged and verified via RTGS.
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main FeaturesTabs Component (with Micro-Animations)
   ───────────────────────────────────────────────────────────── */
export function FeaturesTabs({
  tabs = TABS,
  className,
}: {
  tabs?: PracticeTab[];
  className?: string;
}) {
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || "mna");
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  // Auto-slide like the video if not interacting (pauses on hover)
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveTabId((prevId) => {
        const currIdx = tabs.findIndex((t) => t.id === prevId);
        const nextIdx = (currIdx + 1) % tabs.length;
        return tabs[nextIdx].id;
      });
    }, 6500);

    return () => clearInterval(timer);
  }, [tabs, isHovered]);

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "py-16 sm:py-24 lg:py-28 bg-[#FAFAFA] border-b border-slate-200/80 font-sans overflow-hidden",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Top Tabs Bar (Interactive line track with centered sliding dot) ── */}
        <div className="relative mb-12 sm:mb-16">
          {/* Base Horizontal Track Line */}
          <div className="relative w-full border-t border-slate-200">
            {/* The 4 Tab Buttons with Active Indicator */}
            <div className="grid grid-cols-4">
              {tabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className="group relative pt-4 pb-2 text-center focus:outline-none cursor-pointer"
                  >
                    {/* Active Line & Center Dot with Micro-Animation on the track line */}
                    {isActive && (
                      <motion.div
                        layoutId="zobay-tab-tracker"
                        className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-slate-900 z-10 flex items-center justify-center"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      >
                        {/* Micro-animated pulsing ring and solid core dot */}
                        <span className="relative flex size-3 items-center justify-center">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-40" />
                          <span className="relative inline-flex size-2 sm:size-2.5 rounded-full bg-slate-900 border-2 border-white shadow-xs" />
                        </span>
                      </motion.div>
                    )}

                    {/* Tab Label */}
                    <motion.span
                      whileHover={{ scale: 1.02 }}
                      className={cn(
                        "block text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200",
                        isActive
                          ? "text-slate-900 font-bold"
                          : "text-slate-400 group-hover:text-slate-700"
                      )}
                    >
                      {tab.tabLabel}
                    </motion.span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 2-Column Content Display (Exact Jurisphere Layout) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: framerEase }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            {/* Left Column: Heading, Narrative & Button */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-slate-900 leading-[1.14]">
                {activeTab.title}
              </h2>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                {activeTab.description}
              </p>

              <div className="pt-2">
                <Link
                  href={activeTab.ctaHref || "/solutions"}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0E1B38] text-white text-xs sm:text-sm font-medium hover:bg-[#1a2d54] transition-all shadow-sm group cursor-pointer"
                >
                  <span>{activeTab.ctaText || "Explore Zobay Legal"}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: High-Fidelity Practice Area Mockup with Micro-Animations */}
            <div className="lg:col-span-7">
              {activeTab.id === "mna" && <MnAPreview />}
              {activeTab.id === "inhouse" && <InHousePreview />}
              {activeTab.id === "litigation" && <LitigationPreview />}
              {activeTab.id === "realestate" && <RealEstatePreview />}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default FeaturesTabs;
