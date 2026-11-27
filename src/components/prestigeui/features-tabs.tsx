"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  CheckCircle2,
  Sparkles,
  Download,
  ExternalLink,
  Search,
  Check,
  Building,
  FileCheck,
  Scale,
  Layers,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  HelpCircle,
  Plus,
  BookOpen,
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
    ctaText: "Explore Jurisphere",
    ctaHref: "/solutions#mna",
  },
  {
    id: "inhouse",
    tabLabel: "IN-HOUSE",
    title: "In-House",
    description:
      "Empower legal teams with end-to-end visibility across contracts, obligations, and requests. Reduce turnaround time and support business decisions with centralized legal intelligence.",
    ctaText: "Explore Jurisphere",
    ctaHref: "/solutions#inhouse",
  },
  {
    id: "litigation",
    tabLabel: "LITIGATION",
    title: "Litigation",
    description:
      "Prepare cases faster with AI-powered research and structured insights. Identify key arguments, organize evidence, and build stronger strategies with clarity and confidence.",
    ctaText: "Explore Jurisphere",
    ctaHref: "/solutions#litigation",
  },
  {
    id: "realestate",
    tabLabel: "REAL ESTATE",
    title: "REAL ESTATE",
    description:
      "Streamline due diligence, title review, and transaction documentation with AI-assisted analysis. Surface critical clauses quickly and move deals forward with greater certainty.",
    ctaText: "Explore Jurisphere",
    ctaHref: "/solutions#realestate",
  },
];

/* ─────────────────────────────────────────────────────────────
   Mockup 1: M&A (Parallel Review & Clause Comparison)
   ───────────────────────────────────────────────────────────── */
function MnAPreview() {
  return (
    <div className="relative w-full rounded-2xl bg-[#EAF0F6] p-3 sm:p-5 lg:p-6 overflow-hidden select-none border border-slate-200/70 shadow-inner">
      {/* Main Table Card */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden text-left">
        {/* Top Mini Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 bg-slate-50/70 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Layers className="size-3.5 text-slate-400" />
            <span>Parallel Review</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium border border-slate-200/80">
              <Sparkles className="size-3 text-amber-500" />
              Ask Jurisphere
            </span>
            <div className="size-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-200">
              <Plus className="size-3.5" />
            </div>
          </div>
        </div>

        {/* Multi-File Split Table */}
        <div className="grid grid-cols-12 divide-x divide-slate-100 text-[11px] sm:text-xs">
          {/* File sidebar list */}
          <div className="col-span-3 bg-slate-50/40 p-2.5 space-y-1.5 hidden sm:block">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 px-1.5 py-0.5">
              Documents (3)
            </div>
            {[
              { name: "Lease Deed - 1", active: true },
              { name: "Lease Deed - 2", active: false },
              { name: "Lease Deed - 3", active: false },
              { name: "Sub-Lease Agree...", active: false },
            ].map((f, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center justify-between px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors",
                  f.active
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/80 font-semibold"
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-100/60"
                )}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <FileText className="size-3 text-slate-400 shrink-0" />
                  <span className="truncate">{f.name}</span>
                </div>
                {f.active && <Check className="size-3 text-emerald-600 shrink-0" />}
              </div>
            ))}
          </div>

          {/* Table Comparison Content */}
          <div className="col-span-12 sm:col-span-9 p-3 space-y-2.5">
            <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 pb-1 border-b border-slate-100">
              <span>Termination Rights</span>
              <span>Lease Term</span>
            </div>

            {/* Row 1 */}
            <div className="grid grid-cols-2 gap-2 text-slate-700 leading-snug py-1 border-b border-slate-50">
              <p className="text-[11px] sm:text-xs">
                Only the Lessee may terminate early, on <strong className="text-slate-900 font-semibold">three months&apos; prior written notice</strong> to the Lessor (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-medium text-slate-900">36 months</span>, from 1 August 2022 to 31 July 2025 (Clause 2.1)
              </p>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-2 text-slate-700 leading-snug py-1 border-b border-slate-50">
              <p className="text-[11px] sm:text-xs">
                Either party may terminate the lease early on <strong className="text-slate-900 font-semibold">one month&apos;s prior written notice</strong> (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-medium text-slate-900">1 year</span>, from 1 January 2023 to 31 December 2023 (Clause 2.1)
              </p>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-2 text-slate-700 leading-snug py-1">
              <p className="text-[11px] sm:text-xs">
                Only the Lessee may terminate early on <strong className="text-slate-900 font-semibold">three months&apos; prior written notice</strong> (Clause 7.1)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600">
                <span className="font-medium text-slate-900">18 months</span>, from 1 October 2023 to 31 March 2025 (Clause 2.1)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Foreground Card: Termination Rights Inspector */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4, ease: framerEase }}
        className="mt-3.5 sm:mt-0 sm:absolute sm:bottom-4 sm:right-4 sm:max-w-md w-full bg-white rounded-xl border border-slate-200/90 shadow-xl p-3.5 text-left text-xs"
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-1.5 font-semibold text-slate-900">
            <span className="size-2 rounded-full bg-blue-600" />
            <span>Termination Rights</span>
          </div>
          <span className="text-[10px] font-medium text-slate-400">File Details (Clause 7.2)</span>
        </div>

        <p className="mt-2 text-slate-600 text-[11px] sm:text-xs leading-relaxed">
          Lessee may terminate after the lock-in on six months&apos; written notice (Clause 1.1). The Lessee must also terminate early on three months&apos; prior written notice (Clause 7.2).
        </p>

        <div className="mt-2.5 p-2 rounded-lg bg-amber-50/70 border border-amber-200/60 text-[11px] text-amber-900 leading-relaxed font-sans">
          <span className="font-semibold text-amber-950">Mutual right due to lock in:</span> After the initial period of 36 months, <strong className="font-semibold underline decoration-amber-400">either party may terminate the Lease</strong> by giving the other <strong className="font-semibold">six months&apos; prior written notice</strong>, without assigning any reason.
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 2: IN-HOUSE (Word Add-in Redlining & Playbook Enforcement)
   ───────────────────────────────────────────────────────────── */
function InHousePreview() {
  return (
    <div className="relative w-full rounded-2xl bg-[#EAF0F6] p-3 sm:p-5 lg:p-6 overflow-hidden select-none border border-slate-200/70 shadow-inner">
      {/* Background Word Document Sheet */}
      <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm text-left text-slate-700 space-y-2 opacity-60">
        <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
          Master Services Agreement (Draft v4.2)
        </div>
        <div className="text-xs font-bold text-slate-900">
          6. TERM AND TERMINATION
        </div>
        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
          6.1 Payment Terms: The Service Provider shall bill the Customer through an invoice for each user. All payments for account must be received by Service Provider within <span className="bg-red-100 text-red-800 px-1 py-0.5 rounded font-mono font-medium">[30] calendar days</span> of the date of invoice. Failure to tender timely payment shall constitute a material breach...
        </p>
        <div className="text-xs font-bold text-slate-900 pt-1">
          7. REMEDIES AND GOVERNING LAW
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed truncate">
          7.1 Either party may pursue equitable relief before the competent jurisdictional benches...
        </p>
      </div>

      {/* Floating Foreground: Jurisphere Add-in for Word Modal */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4, ease: framerEase }}
        className="mt-3 sm:mt-0 sm:absolute sm:inset-x-6 sm:bottom-4 bg-white rounded-xl border border-slate-300/90 shadow-2xl p-4 text-left z-10"
      >
        {/* Add-in Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-md bg-[#005A9E] text-white flex items-center justify-center font-bold text-xs">
              W
            </div>
            <span className="font-semibold text-xs sm:text-sm text-slate-900">
              Jurisphere Add-in for Word
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60 text-[11px]">
              Suggest (2)
            </span>
            <span className="text-slate-400 hover:text-slate-600 text-[11px] cursor-pointer">
              Review Playbooks
            </span>
          </div>
        </div>

        {/* Suggestion Card 1 */}
        <div className="mt-3 p-3 rounded-lg border border-red-200/80 bg-red-50/30 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900">
              <span className="size-2 rounded-full bg-red-500" />
              <span>Payment Terms (Invoice Payment Period)</span>
            </div>
            <span className="text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full border border-red-200">
              Not Acceptable
            </span>
          </div>

          <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
            Clause 6.1 sets payment period at <strong className="text-slate-900 font-semibold">[30] days</strong>. Your enterprise playbook mandates a maximum payment term of <strong className="text-emerald-700 font-semibold">15 days</strong>, rendering standard 30-day terms not compliant.
          </p>

          {/* Options & Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-red-100/60">
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
                Due on Receipt
              </span>
              <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
                7 Days
              </span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white font-semibold flex items-center gap-1 shadow-xs">
                <Check className="size-2.5" /> 15 Days (Playbook)
              </span>
              <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 line-through">
                30 Days
              </span>
            </div>

            <button className="px-3 py-1 rounded-md bg-[#0E1B38] text-white text-[11px] font-semibold hover:bg-[#1a2d54] transition-colors shadow-xs">
              Redline &amp; Replace
            </button>
          </div>
        </div>

        {/* Suggestion Card 2 Mini */}
        <div className="mt-2 px-3 py-2 rounded-md bg-slate-50 border border-slate-200/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-700 font-medium truncate">
            Termination for Non-Payment · Requires 15-day cure notice
          </span>
          <span className="text-red-600 text-[10px] font-semibold">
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
    <div className="relative w-full rounded-2xl bg-[#EAF0F6] p-3 sm:p-5 lg:p-6 overflow-hidden select-none border border-slate-200/70 shadow-inner">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Left: Court Judgment Document Viewer */}
        <div className="md:col-span-5 rounded-xl bg-white border border-slate-200 shadow-sm p-3.5 text-left flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[10px] text-slate-400">
              <span className="font-semibold text-slate-600 truncate max-w-[140px]">
                CHOWDHURY BUILDERS v. STATE
              </span>
              <span className="text-blue-600 font-medium">View Source</span>
            </div>

            <div className="mt-2.5 space-y-1.5 text-[10px] text-slate-500 font-sans leading-relaxed">
              <div className="text-[11px] font-bold text-slate-800">
                High Court Appellate Registry · S. 138 NI Act
              </div>
              <p className="bg-amber-100/90 text-amber-950 p-1.5 rounded border border-amber-200/60 leading-snug">
                &ldquo;...The statutory notice under proviso (b) to Section 138 must be served within thirty days of receiving information from the bank regarding dishonour...&rdquo;
              </p>
              <p className="leading-snug">
                Where the drawer of the cheque fails to make payment within fifteen days of receipt of said notice, cause of action arises for filing complaint under Section 142 within one month.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
            <span>Page 4 of 24</span>
            <span className="font-medium text-slate-600">100% Zoom</span>
          </div>
        </div>

        {/* Right: AI Intelligence Synthesis Card */}
        <div className="md:col-span-7 rounded-xl bg-white border border-slate-200 shadow-sm p-4 text-left flex flex-col justify-between">
          <div>
            {/* Ask Jurisphere Query Bubble */}
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-[11px] text-slate-800 font-medium flex items-start gap-2">
              <Sparkles className="size-3.5 text-amber-500 shrink-0 mt-0.5" />
              <p className="leading-snug">
                What are the limitation periods and procedure steps for a Section 138 complaint on a dishonoured cheque? Cite statutory provisions and key decisions.
              </p>
            </div>

            {/* AI Synthesized Answer */}
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
                  Legal Framework
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Ingredients and Notice
                </span>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                Section 138 applies only if the cheque was presented within validity. The drawer must be issued a statutory notice demanding payment within <strong className="text-slate-900 font-semibold">15 days</strong> of receiving bank memo. If drawer fails to tender payment within 15 days, complaint must be filed within <strong className="text-slate-900 font-semibold">1 month</strong>.
              </p>
            </div>
          </div>

          {/* Citations Pill Bar */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200/80">
              <Scale className="size-3 text-slate-500" />
              4 Sources · Supreme Court of India · Sec 138 NI Act
            </span>
            <span className="text-blue-600 font-medium hover:underline cursor-pointer">
              Full Precedents →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 4: REAL ESTATE (Vernacular Deed OCR & Dual Translation)
   ───────────────────────────────────────────────────────────── */
function RealEstatePreview() {
  return (
    <div className="relative w-full rounded-2xl bg-[#EAF0F6] p-3 sm:p-5 lg:p-6 overflow-hidden select-none border border-slate-200/70 shadow-inner">
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden text-left">
        {/* Window Top Bar: Jurisphere Translate */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-2.5 bg-slate-50/80">
          <div className="flex items-center gap-2">
            <BookOpen className="size-3.5 text-blue-600" />
            <span className="font-semibold text-xs text-slate-900">
              Jurisphere Translate
            </span>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200">
              Judicial OCR
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px]">
            <button className="px-2.5 py-1 rounded-md bg-[#0E1B38] text-white font-semibold flex items-center gap-1 shadow-xs">
              <Download className="size-3" /> Download Dual View
            </button>
            <button className="px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 hidden sm:inline-block">
              Original
            </button>
            <button className="px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 hidden sm:inline-block">
              Translated
            </button>
          </div>
        </div>

        {/* Side-by-Side Dual View */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-3.5 gap-3">
          {/* Left: Original Scanned Vernacular Document */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              <span>Original Scanned Folio (Regional Registry)</span>
              <span className="text-amber-600 font-mono">Folio 182</span>
            </div>

            <div className="p-3 rounded-lg bg-[#FAF7EE] border border-amber-200/60 font-serif text-[11px] text-stone-700 space-y-1.5 shadow-inner">
              <div className="flex items-center justify-between border-b border-amber-200/40 pb-1 text-[9px] text-amber-800 font-mono">
                <span>SUB-REGISTRAR OFFICE SEAL</span>
                <span>REG. NO. 4582/2021</span>
              </div>
              <p className="leading-relaxed italic opacity-85">
                ಶ್ರೀ ಸೂರ್ಯೋದಯ ಪತ್ರ ... ಸದರಿ ಸರ್ವೆ ನಂ. 142/2A ರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಬರುವ ಸ್ವತ್ತಿನ ಪೂರ್ವಕ್ಕೆ ಮುಖ್ಯ ರಸ್ತೆ, ಪಶ್ಚಿಮಕ್ಕೆ ರಸ್ತೆ, ಉತ್ತರಕ್ಕೆ ರಾಜಕಾಲುವೆ, ದಕ್ಷಿಣಕ್ಕೆ ಖಾಸಗಿ ಜಮೀನು ...
              </p>
              <div className="pt-1 text-[9px] text-stone-400 font-sans flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span>Stamped Government Registry Folio Authenticated</span>
              </div>
            </div>
          </div>

          {/* Right: Certified English Translation */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              <span>Certified English Translation</span>
              <span className="text-emerald-600 font-semibold">99.8% Confidence</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] text-slate-700 space-y-1.5 font-sans">
              <div className="font-bold text-xs text-slate-900 border-b border-slate-200/60 pb-1">
                DEED OF ABSOLUTE SALE · SY NO. 142/2A
              </div>
              <p className="text-[10px] leading-relaxed">
                <strong className="text-slate-900 font-semibold">Property Description:</strong> All that piece and parcel of residential land measuring 2,400 sq.ft situated at Survey No. 142/2A.
              </p>
              <div className="p-1.5 rounded bg-white border border-slate-200 text-[10px] space-y-0.5">
                <div className="font-semibold text-slate-800">Boundaries:</div>
                <div className="text-slate-600">North: 40ft Main Road | South: Smt. Gowramma</div>
                <div className="text-slate-600">East: Sy No. 142/1 | West: 30ft Cross Road</div>
              </div>
              <div className="text-[10px] text-emerald-700 font-medium">
                Consideration: INR 48,50,000/- acknowledged and verified.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main FeaturesTabs Component (Matching the screen recording)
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
  const activeIndex = tabs.findIndex((t) => t.id === activeTabId);

  // Auto-slide like the video if not interacting (can pause on hover)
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
        {/* ── Top Tabs Bar (Exact tracking line + sliding circle dot) ── */}
        <div className="relative mb-12 sm:mb-16">
          {/* Base Horizontal Track Line */}
          <div className="relative w-full border-t border-slate-200">
            {/* The 4 Tab Buttons with Active Indicator */}
            <div className="grid grid-cols-4">
              {tabs.map((tab, idx) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className="group relative pt-4 pb-2 text-center focus:outline-none cursor-pointer"
                  >
                    {/* Active Line & Center Dot on the track line */}
                    {isActive && (
                      <motion.div
                        layoutId="jurisphere-tab-tracker"
                        className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-slate-900 z-10 flex items-center justify-center"
                        transition={{ type: "spring", stiffness: 350, damping: 32 }}
                      >
                        {/* Dot indicator matching the video */}
                        <span className="size-2 sm:size-2.5 rounded-full bg-slate-900 border-2 border-white shadow-sm ring-1 ring-slate-900" />
                      </motion.div>
                    )}

                    {/* Tab Label */}
                    <span
                      className={cn(
                        "block text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200",
                        isActive
                          ? "text-slate-900"
                          : "text-slate-400 group-hover:text-slate-600"
                      )}
                    >
                      {tab.tabLabel}
                    </span>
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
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
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0E1B38] text-white text-xs sm:text-sm font-medium hover:bg-[#1a2d54] transition-all shadow-sm group"
                >
                  <span>{activeTab.ctaText || "Explore Jurisphere"}</span>
                </Link>
              </div>
            </div>

            {/* Right Column: High-Fidelity Practice Area Mockup */}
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
