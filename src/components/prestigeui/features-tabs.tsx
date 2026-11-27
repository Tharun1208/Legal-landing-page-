"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Sparkles,
  Download,
  ArrowRight,
  Check,
  Scale,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Maximize2,
  ThumbsUp,
  ThumbsDown,
  Settings,
  HelpCircle,
  AlertCircle,
  X,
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
   Mockup 1: M&A (Parallel Review Matrix with Auto Mouse Click)
   Exact match to Image 4 (uploaded_media_3_1795765984234.jpg)
   Corner radius: rounded-2xl (canvas), rounded-xl (window/card)
   ───────────────────────────────────────────────────────────── */
function MnAPreview() {
  const [selectedRow, setSelectedRow] = useState(2); // Row 3: Lease Deed - F...
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorPhase, setCursorPhase] = useState<"idle" | "moving" | "clicking" | "done">("moving");

  // Automatic mouse glide and click animation cycle
  useEffect(() => {
    const moveTimer = setTimeout(() => {
      setCursorPhase("clicking");
      setIsClicking(true);

      setTimeout(() => {
        setIsDetailsOpen(true);
        setIsClicking(false);
        setCursorPhase("done");
      }, 350);
    }, 850);

    return () => clearTimeout(moveTimer);
  }, []);

  const handleRowClick = (index: number) => {
    setSelectedRow(index);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setIsDetailsOpen(true);
      setCursorPhase("done");
    }, 250);
  };

  const rows = [
    {
      file: "Lease Agreeme...",
      termination: "Only the Lessee may terminate early, on three months' written notice after the lock-in",
      term: "9 years, from 1 June 2023 to 31 May 2032 (Clause 2).",
      detailsSummary: "Only Lessee termination right after lock-in period of 36 months.",
      detailsQuote: "Lessee may terminate after lock-in on three months' prior written notice to Lessor (Clause 7.1).",
    },
    {
      file: "Lease Deed - E...",
      termination: "No early exit. The Lessor may terminate only for an uncured breach by the Lessee (Clause 7.2).",
      term: "30 years, from 1 June 2019 to 31 May 2049 (Clause 2).",
      detailsSummary: "No voluntary early exit. Lessor sole remedy for uncured breach.",
      detailsQuote: "Neither party has voluntary right of premature determination except upon insolvency or uncured default.",
    },
    {
      file: "Lease Deed - F...",
      termination: "Either party may terminate after the lock-in on six months' written notice (Clause 7.1). The",
      term: "9 years, from 1 January 2023 to 31 December 2031 (Clause 2).",
      detailsSummary: "Either party may terminate after the lock-in on six months' written notice (Clause 7.1). The Lessor may also terminate if rent stays unpaid for 60 days (Clause 7.2).",
      detailsQuote: "Once the lock-in period of 36 months from 1 January 2023 has run, either party may terminate the Lease by giving the other six months' prior written notice, without assigning any reason.",
    },
    {
      file: "Lease Deed - H...",
      termination: "Lock-in period of 24 months. Thereafter, 90 days written notice required by either party.",
      term: "5 years, from 1 April 2021 to 31 March 2026 (Clause 3.1).",
      detailsSummary: "Standard 24-month lock-in. Mutual exit on 90 days notice.",
      detailsQuote: "Upon completion of twenty-four months, either party may terminate by 90 days notice in writing.",
    },
    {
      file: "Sub-Lease Dee...",
      termination: "Lessor right of re-entry on 15 days notice upon failure to remedy payment breach.",
      term: "3 years, from 1 September 2022 to 31 August 2025 (Clause 2).",
      detailsSummary: "Right of re-entry on default after 15 days statutory cure notice.",
      detailsQuote: "Lessor reserves immediate right of re-entry and forfeiture of sub-lease upon failure of payment.",
    },
  ];

  const activeRow = rows[selectedRow];

  return (
    <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 lg:p-6 select-none shadow-sm flex items-center justify-center">
      {/* Main Table Window */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-white text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <span className="text-slate-800 font-semibold">Parallel Review</span>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-slate-400">...</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 text-[11px] font-medium border border-slate-200/80">
              <Sparkles className="size-3 text-amber-500" />
              <span>Ask Zobay Legal</span>
            </div>
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600">
              <span>+ Add</span>
              <ChevronDown className="size-3 text-slate-400" />
            </div>
            <div className="flex items-center gap-1.5 pl-1 border-l border-slate-200 text-slate-400">
              <ThumbsUp className="size-3" />
              <ThumbsDown className="size-3" />
              <Download className="size-3" />
            </div>
          </div>
        </div>

        {/* Table Rows */}
        <table className="w-full table-fixed text-left text-[11px] sm:text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-2.5 px-3.5 w-[24%]">FILE NAME</th>
              <th className="py-2.5 px-3.5 w-[46%]">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-slate-400" />
                  <span>TERMINATION RIGHTS</span>
                </div>
              </th>
              <th className="py-2.5 px-3.5 w-[30%]">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-slate-400" />
                  <span>LEASE TERM</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r, i) => {
              const isTargetRow = i === 2; // Row 3
              const isSelected = selectedRow === i;

              return (
                <tr
                  key={i}
                  onClick={() => handleRowClick(i)}
                  className={cn(
                    "transition-colors cursor-pointer",
                    isSelected ? "bg-blue-50/70" : "hover:bg-slate-50/70"
                  )}
                >
                  {/* File Name */}
                  <td className="py-3 px-3.5 font-medium text-slate-700 align-top">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold text-red-600 bg-red-50 border border-red-200 px-1 py-0.2 rounded shrink-0">
                        PDF
                      </span>
                      <span className="truncate">{r.file}</span>
                    </div>
                  </td>

                  {/* Termination Rights */}
                  <td className="py-3 px-3.5 text-slate-600 leading-snug align-top">
                    <div className="flex items-start justify-between gap-1">
                      <span className="line-clamp-2">{r.termination}</span>

                      {/* Interactive Inspect Button on Target Row */}
                      {isTargetRow && (
                        <div className="relative inline-flex items-center justify-center shrink-0 ml-1.5 mt-0.5">
                          <button
                            type="button"
                            className={cn(
                              "size-4 rounded-full flex items-center justify-center shadow-xs transition-all",
                              isSelected
                                ? "bg-blue-600 text-white"
                                : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                            )}
                            title="Click to view full clause analysis"
                          >
                            <Search className="size-2.5 stroke-[2.5]" />
                          </button>

                          {/* Expanding Click Ripple Wave */}
                          {isClicking && (
                            <motion.span
                              initial={{ scale: 0.6, opacity: 1 }}
                              animate={{ scale: 2.8, opacity: 0 }}
                              transition={{ duration: 0.45, ease: "easeOut" }}
                              className="absolute size-4 rounded-full border-2 border-blue-500 pointer-events-none"
                            />
                          )}

                          {/* Automatic Animated Mouse Cursor */}
                          {cursorPhase !== "done" && (
                            <motion.div
                              initial={{ opacity: 0, x: 90, y: 60, scale: 1 }}
                              animate={{
                                opacity: [0, 1, 1, 1, 0],
                                x: [90, 0, 0, 0, 0],
                                y: [60, 0, 0, 0, 0],
                                scale: [1, 1, 0.8, 1, 1],
                              }}
                              transition={{
                                duration: 1.4,
                                times: [0, 0.55, 0.75, 0.9, 1],
                                ease: "easeInOut",
                              }}
                              className="absolute -bottom-1 -right-1 z-30 pointer-events-none drop-shadow-xl"
                            >
                              <svg
                                className="size-5 fill-slate-900 text-white"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              >
                                <path d="M3 3l7 18 3-7 7-3L3 3z" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Lease Term */}
                  <td className="py-3 px-3.5 text-slate-600 leading-snug align-top">
                    <span className="line-clamp-2">{r.term}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Floating File Details Card (rounded-xl with subtle shadow) */}
        <AnimatePresence>
          {isDetailsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 max-w-[340px] sm:max-w-[400px] w-[90%] bg-white rounded-xl border border-slate-200/95 shadow-2xl p-3.5 sm:p-4 text-left text-xs z-20"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  FILE DETAILS
                </span>
                <div className="flex items-center gap-2 text-slate-400">
                  <Download className="size-3.5 cursor-pointer hover:text-slate-600" />
                  <button
                    type="button"
                    onClick={() => setIsDetailsOpen(false)}
                    className="size-5 rounded flex items-center justify-center hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                    title="Close card"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-serif text-sm font-bold text-slate-900 leading-snug">
                  Termination Rights
                </h4>
                <p className="mt-1 text-slate-600 text-[10.5px] sm:text-[11px] leading-relaxed">
                  {activeRow.detailsSummary}
                </p>

                <div className="mt-2 text-[10.5px] sm:text-[11px] text-slate-800">
                  <span className="font-semibold block text-slate-900 mb-0.5">
                    Mutual right after the lock-in
                  </span>
                  <p className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed font-sans shadow-xs">
                    {activeRow.detailsQuote}{" "}
                    <span className="inline-block text-[8.5px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 2: IN-HOUSE (Word Add-In Contract Redlining & Playbook)
   Exact match to uploaded_media_1795767489092.png
   Corner radius: rounded-2xl (canvas), rounded-xl (card), rounded-lg (boxes)
   ───────────────────────────────────────────────────────────── */
function InHousePreview() {
  const [applied, setApplied] = useState(true);

  return (
    <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 lg:p-6 select-none shadow-sm flex flex-col justify-start">
      {/* Background Word Document Sheet with centered Word icon */}
      <div className="w-[92%] mx-auto rounded-t-xl bg-white border border-slate-200/90 pt-2 pb-6 px-4 text-left text-slate-700 space-y-1.5 opacity-65 shadow-xs -mb-4 sm:-mb-5">
        {/* Word Document Icon Centered at top */}
        <div className="flex justify-center pb-1">
          <div className="size-3.5 rounded-xs bg-[#005A9E] flex items-center justify-center text-[7px] font-bold text-white shadow-xs">
            W
          </div>
        </div>

        <p className="text-[10.5px] sm:text-[11.5px] text-slate-700 leading-relaxed font-serif pl-1">
          4.2 The Service Provider shall bill the Customer through an invoice, in which case, full payment for the invoices issued must be received by Service Provider within{" "}
          <span className="text-[#6D28D9] line-through decoration-[#6D28D9] font-serif">three (3)</span>{" "}
          <span className="text-[#6D28D9] line-through decoration-[#6D28D9] font-serif">thirty (30)</span>{" "}
          <span className="text-[#6D28D9] underline font-serif font-semibold">seven (7)</span>{" "}
          days from the date of the invoice,{" "}
          <span className="text-[#6D28D9] underline font-serif">provided that such invoice is accompanied by adequate supporting information to allow Customer to verify the charges.</span>
        </p>
        <div className="text-[11px] font-bold text-slate-900 pt-0.5 font-serif pl-1">
          5. TERM AND TERMINATION
        </div>
      </div>

      {/* Floating Foreground: Zobay Legal Add-In for Word */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        transition={{ delay: 0.1, duration: 0.4, ease: framerEase }}
        className="relative z-10 w-full bg-white rounded-xl border border-slate-200/90 shadow-xl p-3.5 sm:p-4 text-left"
      >
        {/* Header Title Bar */}
        <div className="text-xs font-semibold text-slate-900 pb-2 border-b border-slate-100">
          Zobay Legal Add-In for Word
        </div>

        {/* Tab Strip */}
        <div className="flex items-center justify-between py-2 border-b border-slate-100 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-800 text-[11px]">Z</span>
            <span className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 cursor-pointer text-[11px]">
              <Sparkles className="size-3 text-amber-500" />
              Ask Zobay
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md shadow-xs text-[11px]">
              <Check className="size-3 text-emerald-600 stroke-[3]" />
              Review Playbooks
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-600 cursor-pointer text-[11px] hidden sm:inline-flex">
              <Settings className="size-3 text-slate-400" />
              Settings
            </span>
          </div>
          <span className="text-[10px] text-slate-400">5 items</span>
        </div>

        {/* Status Line */}
        <div className="flex items-center gap-1.5 py-2 text-xs">
          <AlertCircle className="size-3.5 fill-red-100 text-red-600" />
          <span className="font-bold text-red-600 text-[11px]">Not Acceptable</span>
        </div>

        {/* Payment Terms Red-Bordered Card (rounded-lg) */}
        <div className="p-3 rounded-lg border border-red-200/90 bg-red-50/20 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900 text-[11px] sm:text-xs">
              Payment Terms (Invoice Payment Period): Not Acceptable
            </span>
            <span className="text-[9px] font-bold text-red-700 bg-red-100/90 px-2 py-0.5 rounded border border-red-200">
              Mandatory
            </span>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed">
            Clause 4.2 sets the invoice payment period at thirty (30) days from the date of invoice (shown as a tracked change from three (3) days), which exceeds the fourteen (14) day threshold in the Not Acceptable position for this rule.{" "}
            <span className="text-[9px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
          </p>

          {/* Hide bar */}
          <div className="flex items-center justify-center py-1 rounded bg-stone-100/80 text-[10px] text-slate-500 font-medium cursor-pointer hover:bg-stone-200/70 transition-colors">
            <ChevronUp className="size-3 text-slate-400 mr-0.5" /> Hide
          </div>

          {/* Generated Edits Subsection */}
          <div className="pt-2 border-t border-red-100 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span className="font-semibold text-slate-700">Generated Edits (1)</span>
              <span className="text-slate-400 hover:text-slate-600 cursor-pointer">Clear &amp; Regenerate</span>
            </div>

            <div
              onClick={() => setApplied(!applied)}
              className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-[11px] cursor-pointer hover:border-slate-300 transition-colors"
            >
              <span className="text-slate-800 font-medium truncate max-w-[240px] sm:max-w-none">
                Shorten invoice payment term to 7 days (Section 4)
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                {applied ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <Check className="size-3 stroke-[3]" /> Applied
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    Apply Edit
                  </span>
                )}
                <ChevronRight className="size-3 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Termination Notice (rounded-lg) */}
        <div className="mt-2.5 p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between text-[11px]">
          <span className="text-slate-700 font-medium truncate max-w-[280px] sm:max-w-none">
            Termination for Non-Payment: Not Acceptable - 30-day notice period exceeds cap
          </span>
          <span className="text-[9px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded border border-red-200 shrink-0">
            Mandatory
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 3: LITIGATION (AI Statutory Synthesis & Court Record)
   Corner radius: rounded-2xl (canvas), rounded-xl (window/card)
   ───────────────────────────────────────────────────────────── */
function LitigationPreview() {
  return (
    <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 lg:p-6 select-none shadow-sm flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Left: Court Judgment Document Viewer */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: framerEase }}
          className="md:col-span-5 rounded-xl bg-white border border-slate-200/90 shadow-md p-3.5 text-left flex flex-col justify-between"
        >
          <div>
            {/* Document Tab Bar */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[10px] text-slate-500">
              <div className="flex items-center gap-1 truncate font-medium max-w-[160px]">
                <FileText className="size-3 text-slate-400" />
                <span className="truncate">...DINESHCHAND SURANAVSUCO BA</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <span>...</span>
                <span>✕</span>
              </div>
            </div>

            {/* Document Controls */}
            <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-[10px] text-slate-500">
              <div className="flex items-center gap-1">
                <Search className="size-3" />
                <span>100% Q</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                <span>&lt;</span>
                <span className="text-slate-700 font-semibold">30</span>
                <span>/ 151</span>
                <span>&gt;</span>
              </div>
              <span className="text-blue-600 font-medium hover:underline cursor-pointer">
                View Source
              </span>
            </div>

            {/* Document Body */}
            <div className="mt-2.5 space-y-1.5 text-[9px] sm:text-[10px] text-slate-600 font-serif leading-relaxed">
              <div className="font-bold text-slate-900 tracking-wide text-[10px]">
                D. ANALYSIS
              </div>
              <p>
                46. Before adverting to the conspectus of facts before us, we must address ourselves on the nature of the proceeding instituted under Section 138 of the NI Act and the object that is sought to be achieved therefrom.
              </p>
              <p>47. Section 138 reads thus:</p>
              <div className="p-2 rounded-lg bg-amber-100/90 text-amber-950 border border-amber-200/80 leading-snug">
                &ldquo;138. Dishonour of cheque for insufficiency, etc., of funds in the account. — Where any cheque drawn by a person on an account maintained by him with a banker for payment of any amount of money to another person... is returned by the bank unpaid, either because of the amount of money standing to the credit of that account is insufficient...&rdquo;
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Ask Zobay Legal & AI Synthesis */}
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: framerEase }}
          className="md:col-span-7 rounded-xl bg-white border border-slate-200/90 shadow-md p-3.5 sm:p-4 text-left flex flex-col justify-between"
        >
          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[10px] text-slate-500">
              <div className="flex items-center gap-1 truncate text-slate-600">
                <span className="font-bold text-slate-800">Ask Zobay Legal</span>
                <span>&gt;</span>
                <span className="truncate max-w-[140px]">What are the limitation periods and pro...</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                <span>99</span>
                <span className="text-blue-600 font-semibold">View Sources 11</span>
              </div>
            </div>

            {/* Prompt Card */}
            <div className="mt-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 leading-snug">
              What are the limitation periods and procedural steps for a Section 138 complaint on a dishonoured Rs 12 lakh cheque, and where does the Supreme Court stand on interim compensation?
            </div>

            {/* Legal Framework Answer */}
            <div className="mt-3 space-y-1.5">
              <h4 className="font-bold text-xs text-slate-900">
                Legal Framework
              </h4>
              <div className="text-[10px] font-semibold text-slate-600">
                Ingredients and notice
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-600 leading-relaxed pl-1">
                • Section 138 applies only if (a) the cheque was presented to the bank within six months of its date or within its validity period, whichever is earlier, (b) the payee gave a written demand notice within thirty days of receiving information from the bank of the return, and (c) the drawer failed to pay within fifteen days of receiving the notice.{" "}
                <span className="text-[9px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600">
              <Scale className="size-3 text-slate-400" />
              Supreme Court of India Precedents
            </span>
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              Copy Synthesis
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 4: REAL ESTATE (Vernacular Deed OCR & Dual Translation)
   Corner radius: rounded-2xl (canvas), rounded-xl (window/card)
   ───────────────────────────────────────────────────────────── */
function RealEstatePreview() {
  return (
    <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 lg:p-6 select-none shadow-sm flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left"
      >
        {/* Window Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-2.5 bg-white">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs sm:text-sm text-slate-900">
              Zobay Legal Translate
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-slate-500 hover:text-slate-800 cursor-pointer hidden sm:inline-flex items-center gap-1">
              <HelpCircle className="size-3 text-slate-400" />
              How it was translated
            </span>
            <button
              type="button"
              className="px-2.5 py-1 rounded bg-[#0E1B38] text-white font-semibold flex items-center gap-1 shadow-xs cursor-pointer hover:bg-[#1a2d54]"
            >
              <Download className="size-3" /> Download Word file
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Download PDF
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer hidden sm:inline-block"
            >
              Download original
            </button>
            <span className="text-slate-500 hover:text-slate-800 cursor-pointer hidden md:inline-block">
              Translate another
            </span>
          </div>
        </div>

        {/* Side-by-Side Dual View */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-3 sm:p-4 gap-3">
          {/* Left: Original Hindi Stamp Paper Deed */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
              <span>Original</span>
              <Maximize2 className="size-3 text-slate-400 cursor-pointer hover:text-slate-600" />
            </div>

            <div className="p-3 rounded-lg bg-[#F8E8EC] border border-pink-200/80 font-serif text-[10px] text-stone-800 space-y-1.5 shadow-inner">
              <div className="text-center font-bold border-b border-pink-200/60 pb-1 text-[9px] text-stone-700 tracking-wider">
                खसरा नं. 4/1 भाग - विक्रय पत्र पंजीयन
              </div>
              <div className="text-[9px] text-stone-600 space-y-0.5">
                <div>पूर्व में : खसरा नं. 4/1 भाग (क्रेता द्वारा पूर्व क्रय)</div>
                <div>पश्चिम में : खसरा नं. 3 का शेष भाग</div>
                <div>उत्तर में : मुख्य मार्ग (पक्का रोड)</div>
                <div>दक्षिण में : नाला</div>
              </div>
              <p className="text-[9px] leading-relaxed italic text-stone-700 pt-1">
                ...विक्रीत भूमि प्रधानमंत्री ग्राम सड़क योजना के अंतर्गत पक्के मार्ग पर स्थित है। उक्त भूमि शासन या न्यायालय द्वारा अधिग्रहित नहीं है। विक्रेता का उक्त भूमि पर पूर्ण स्वामित्व व आधिपत्य है तथा अंतरण का विधिक अधिकार प्राप्त है...
              </p>
            </div>
          </div>

          {/* Right: Certified English Translation */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
              <span>Translation</span>
              <Maximize2 className="size-3 text-slate-400 cursor-pointer hover:text-slate-600" />
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-700 space-y-2 font-sans">
              {/* Boundaries Table */}
              <div className="border border-slate-200 rounded-lg overflow-hidden text-[9px]">
                <table className="w-full divide-y divide-slate-200">
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-100/60 w-1/3">In the East</td>
                      <td className="px-2 py-0.5 text-slate-800">Khasra No. 4/1 Part (previously purchased by the Purchaser)</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the West</td>
                      <td className="px-2 py-0.5 text-slate-800">Remaining land of Khasra No. 3</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the North</td>
                      <td className="px-2 py-0.5 text-slate-800">Road</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the South</td>
                      <td className="px-2 py-0.5 text-slate-800">Drain (Nala)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Title Description */}
              <p className="text-[9px] leading-relaxed text-slate-600">
                That the sold land is situated on the main road and the road constructed under the Prime Minister&apos;s Scheme, which is shown in red circle in the map attached to this sale deed, which map is an important part of this document. The said land has not been acquired by the court, competent authority Bhopal, or the government, nor has the possession of the land been taken. The sold land has been in the continuous possession of the Seller till today, and is clear and free, for which the Seller has the legal right to sell.
              </p>

              {/* Other Details */}
              <div className="text-[9px] space-y-0.5 text-slate-600 pt-0.5 border-t border-slate-200/60">
                <div className="font-semibold text-slate-800">Other Details:</div>
                <p>1. That the above described sold land is the property of the Seller&apos;s title, ownership and possession. For which the Seller has the legal right as the land-owner under the Madhya Pradesh Land Revenue Code.</p>
                <p>2. That the sold land has not been encumbered by the Seller anywhere by way of transfer, gift, mortgage, pledge, lien, will, etc. nor has any person&apos;s guarantee, etc. been given...</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main FeaturesTabs Component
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

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveTabId((prevId) => {
        const currIdx = tabs.findIndex((t) => t.id === prevId);
        const nextIdx = (currIdx + 1) % tabs.length;
        return tabs[nextIdx].id;
      });
    }, 7000);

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
        {/* ── Top Tabs Bar ── */}
        <div className="relative mb-12 sm:mb-16">
          <div className="relative w-full border-t border-slate-200">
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
                    {isActive && (
                      <motion.div
                        layoutId="zobay-tab-tracker"
                        className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-slate-900 z-10 flex items-center justify-center"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      >
                        <span className="relative flex size-3 items-center justify-center">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-40" />
                          <span className="relative inline-flex size-2 sm:size-2.5 rounded-full bg-slate-900 border-2 border-white shadow-xs" />
                        </span>
                      </motion.div>
                    )}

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

        {/* ── 2-Column Content Display ── */}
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

            {/* Right Column: High-Fidelity Practice Area Mockup with authentic corner radius */}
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
