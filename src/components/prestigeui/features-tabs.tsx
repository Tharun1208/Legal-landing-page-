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

// Unified shared card container styling for 100% identical dimensions across all 4 practice tabs
const SHARED_CARD_CONTAINER =
  "relative w-full h-[450px] sm:h-[470px] lg:h-[485px] rounded-2xl bg-[#B8D3E5] p-3 sm:p-4 lg:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center";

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
   Mockup 1: M&A (Parallel Review Matrix with Complete Pop-up Visibility)
   Pop-up card is 100% completely visible inside the window without clipping.
   No search icon. Table evenly fills the entire card with zero bottom gap.
   ───────────────────────────────────────────────────────────── */
export function MnAPreview() {
  const [selectedRow, setSelectedRow] = useState(2); // Row 3 (index 2): Lease Deed - F...
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorPhase, setCursorPhase] = useState<"moving" | "clicking" | "done">("moving");

  // Automatic mouse glide and click animation to Row 3 (index 2)
  useEffect(() => {
    const glideTimer = setTimeout(() => {
      setCursorPhase("clicking");
      setIsClicking(true);

      // Click happens -> opens details card overlapping cleanly and 100% visible
      setTimeout(() => {
        setIsDetailsOpen(true);
        setIsClicking(false);
        setCursorPhase("done");
      }, 350);
    }, 850);

    return () => clearTimeout(glideTimer);
  }, []);

  const handleRowClick = (index: number) => {
    setSelectedRow(index);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setIsDetailsOpen(true);
    }, 200);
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
    <div className={SHARED_CARD_CONTAINER}>
      {/* Main Table Window */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5 bg-white text-xs shrink-0">
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <span className="text-slate-800 font-semibold text-[11px] sm:text-xs">Parallel Review</span>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-slate-400">...</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 text-[10px] sm:text-[11px] font-medium border border-slate-200/80">
              <Sparkles className="size-2.5 text-amber-500" />
              <span>Ask Zobay Legal</span>
            </div>
            <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-[10px] text-slate-600">
              <span>+ Add</span>
              <ChevronDown className="size-2.5 text-slate-400" />
            </div>
            <div className="flex items-center gap-1 pl-1 border-l border-slate-200 text-slate-400">
              <ThumbsUp className="size-2.5" />
              <ThumbsDown className="size-2.5" />
              <Download className="size-2.5" />
            </div>
          </div>
        </div>

        {/* Table Rows: Spanned cleanly to fill the entire card with zero empty space */}
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          <table className="w-full h-full table-fixed text-left text-[10px] sm:text-[10.5px]">
            <thead className="shrink-0">
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[9px] sm:text-[9.5px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-2 px-3.5 w-[24%]">FILE NAME</th>
                <th className="py-2 px-3.5 w-[46%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-slate-400" />
                    <span>TERMINATION RIGHTS</span>
                  </div>
                </th>
                <th className="py-2 px-3.5 w-[30%]">
                  <div className="flex items-center gap-1">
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
                      "transition-colors cursor-pointer select-none",
                      isSelected ? "bg-blue-50/80" : "hover:bg-slate-50/70"
                    )}
                  >
                    {/* File Name */}
                    <td className="py-3 px-3.5 font-medium text-slate-700 align-middle">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] font-bold text-red-600 bg-red-50 border border-red-200 px-1 py-0.2 rounded shrink-0">
                          PDF
                        </span>
                        <span className="truncate">{r.file}</span>
                      </div>
                    </td>

                    {/* Termination Rights */}
                    <td className="py-3 px-3.5 text-slate-600 leading-snug align-middle">
                      <div className="relative flex items-center justify-between gap-1">
                        <span className="line-clamp-2">{r.termination}</span>

                        {/* Animated Mouse Cursor & Click Ripple on Row 3 (No Search Icon) */}
                        {isTargetRow && (
                          <div className="relative inline-flex items-center justify-center shrink-0">
                            {/* Expanding click ripple effect */}
                            {isClicking && (
                              <motion.span
                                initial={{ scale: 0.4, opacity: 1 }}
                                animate={{ scale: 2.6, opacity: 0 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="absolute -top-1 -right-1 size-5 rounded-full border-2 border-blue-500 pointer-events-none"
                              />
                            )}

                            {/* Automatic Animated Mouse Pointer Glide & Click */}
                            {cursorPhase !== "done" && (
                              <motion.div
                                initial={{ opacity: 0, x: 65, y: 45, scale: 1 }}
                                animate={{
                                  opacity: [0, 1, 1, 1, 0],
                                  x: [65, 0, 0, 0, 0],
                                  y: [45, 0, 0, 0, 0],
                                  scale: [1, 1, 0.8, 1, 1],
                                }}
                                transition={{
                                  duration: 1.4,
                                  times: [0, 0.5, 0.72, 0.88, 1],
                                  ease: "easeInOut",
                                }}
                                className="absolute -bottom-1 -right-1 z-40 pointer-events-none drop-shadow-lg"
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
                    <td className="py-3 px-3.5 text-slate-600 leading-snug align-middle">
                      <span className="line-clamp-2">{r.term}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Floating File Details Card: 100% COMPLETELY VISIBLE inside the window */}
        <AnimatePresence>
          {isDetailsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 max-w-[340px] sm:max-w-[400px] w-[90%] bg-white rounded-xl border border-slate-200/95 shadow-2xl p-3 sm:p-3.5 text-left text-xs z-30"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider">
                  FILE DETAILS
                </span>
                <div className="flex items-center gap-2 text-slate-400">
                  <Download className="size-3 cursor-pointer hover:text-slate-600" />
                  <button
                    type="button"
                    onClick={() => setIsDetailsOpen(false)}
                    className="size-4.5 rounded flex items-center justify-center hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                    title="Close card"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              </div>

              <div className="pt-1.5">
                <h4 className="font-serif text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  Termination Rights
                </h4>
                <p className="mt-0.5 text-slate-600 text-[10px] sm:text-[10.5px] leading-relaxed">
                  {activeRow.detailsSummary}
                </p>

                <div className="mt-1.5 text-[10px] sm:text-[10.5px] text-slate-800">
                  <span className="font-semibold block text-slate-900 mb-0.5">
                    Mutual right after the lock-in
                  </span>
                  <p className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed font-sans shadow-xs">
                    {activeRow.detailsQuote}{" "}
                    <span className="inline-block text-[8px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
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
   ───────────────────────────────────────────────────────────── */
export function InHousePreview() {
  const [applied, setApplied] = useState(true);

  return (
    <div className={SHARED_CARD_CONTAINER}>
      <div className="w-full max-w-[530px] flex flex-col justify-center">
        {/* Background Word Document Sheet with centered Word icon */}
        <div className="w-[88%] mx-auto rounded-t-xl bg-white border border-slate-200/90 pt-1.5 pb-4 px-3.5 text-left text-slate-700 space-y-1 opacity-60 shadow-xs -mb-3 sm:-mb-3.5">
          <div className="flex justify-center pb-0.5">
            <div className="size-3.5 rounded-xs bg-[#005A9E] flex items-center justify-center text-[7px] font-bold text-white shadow-xs">
              W
            </div>
          </div>

          <p className="text-[9.5px] sm:text-[10px] text-slate-700 leading-snug font-serif pl-1">
            4.2 The Service Provider shall bill the Customer through an invoice, in which case, full payment for the invoices issued must be received by Service Provider within{" "}
            <span className="text-[#6D28D9] line-through decoration-[#6D28D9] font-serif">three (3)</span>{" "}
            <span className="text-[#6D28D9] line-through decoration-[#6D28D9] font-serif">thirty (30)</span>{" "}
            <span className="text-[#6D28D9] underline font-serif font-semibold">seven (7)</span>{" "}
            days from the date of the invoice,{" "}
            <span className="text-[#6D28D9] underline font-serif">provided that such invoice is accompanied by adequate supporting information to allow Customer to verify the charges.</span>
          </p>
          <div className="text-[10px] font-bold text-slate-900 pt-0.5 font-serif pl-1">
            5. TERM AND TERMINATION
          </div>
        </div>

        {/* Floating Foreground: Zobay Legal Add-In for Word */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          transition={{ delay: 0.1, duration: 0.35, ease: framerEase }}
          className="relative z-10 w-full bg-white rounded-xl border border-slate-200/90 shadow-xl p-3 sm:p-3.5 text-left"
        >
          {/* Header Title Bar */}
          <div className="text-[11px] sm:text-xs font-semibold text-slate-900 pb-1.5 border-b border-slate-100">
            Zobay Legal Add-In for Word
          </div>

          {/* Tab Strip */}
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-slate-800 text-[10.5px]">Z</span>
              <span className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 cursor-pointer text-[10px]">
                <Sparkles className="size-2.5 text-amber-500" />
                Ask Zobay
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-xs text-[10px]">
                <Check className="size-2.5 text-emerald-600 stroke-[3]" />
                Review Playbooks
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-600 cursor-pointer text-[10px] hidden sm:inline-flex">
                <Settings className="size-2.5 text-slate-400" />
                Settings
              </span>
            </div>
            <span className="text-[9.5px] text-slate-400">5 items</span>
          </div>

          {/* Status Line */}
          <div className="flex items-center gap-1.5 py-1.5 text-xs">
            <AlertCircle className="size-3 fill-red-100 text-red-600" />
            <span className="font-bold text-red-600 text-[10.5px]">Not Acceptable</span>
          </div>

          {/* Payment Terms Red-Bordered Card */}
          <div className="p-2 sm:p-2.5 rounded-lg border border-red-200/90 bg-red-50/20 space-y-1.5">
            <div className="flex items-center justify-between text-[10.5px] sm:text-[11px]">
              <span className="font-bold text-slate-900 truncate max-w-[280px] sm:max-w-none">
                Payment Terms (Invoice Payment Period): Not Acceptable
              </span>
              <span className="text-[8.5px] font-bold text-red-700 bg-red-100/90 px-1.5 py-0.5 rounded border border-red-200 shrink-0">
                Mandatory
              </span>
            </div>

            <p className="text-[10px] sm:text-[10.5px] text-slate-600 leading-snug">
              Clause 4.2 sets the invoice payment period at thirty (30) days from the date of invoice (shown as a tracked change from three (3) days), which exceeds the fourteen (14) day threshold in the Not Acceptable position for this rule.{" "}
              <span className="text-[8.5px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
            </p>

            {/* Hide bar */}
            <div className="flex items-center justify-center py-0.5 rounded bg-stone-100/80 text-[9.5px] text-slate-500 font-medium cursor-pointer hover:bg-stone-200/70 transition-colors">
              <ChevronUp className="size-2.5 text-slate-400 mr-0.5" /> Hide
            </div>

            {/* Generated Edits Subsection */}
            <div className="pt-1.5 border-t border-red-100 space-y-1">
              <div className="flex items-center justify-between text-[9.5px] text-slate-500">
                <span className="font-semibold text-slate-700">Generated Edits (1)</span>
                <span className="text-slate-400 hover:text-slate-600 cursor-pointer">Clear &amp; Regenerate</span>
              </div>

              <div
                onClick={() => setApplied(!applied)}
                className="flex items-center justify-between p-1.5 rounded-lg bg-white border border-slate-200 text-[10px] sm:text-[10.5px] cursor-pointer hover:border-slate-300 transition-colors"
              >
                <span className="text-slate-800 font-medium truncate max-w-[220px] sm:max-w-none">
                  Shorten invoice payment term to 7 days (Section 4)
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {applied ? (
                    <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      <Check className="size-2.5 stroke-[3]" /> Applied
                    </span>
                  ) : (
                    <span className="text-[9.5px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                      Apply Edit
                    </span>
                  )}
                  <ChevronRight className="size-2.5 text-slate-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Termination Notice */}
          <div className="mt-2 p-2 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between text-[10px] sm:text-[10.5px]">
            <span className="text-slate-700 font-medium truncate max-w-[260px] sm:max-w-none">
              Termination for Non-Payment: Not Acceptable - 30-day notice period exceeds cap
            </span>
            <span className="text-[8.5px] font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded border border-red-200 shrink-0">
              Mandatory
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 3: LITIGATION (AI Statutory Synthesis & Court Record)
   ───────────────────────────────────────────────────────────── */
export function LitigationPreview() {
  return (
    <div className={SHARED_CARD_CONTAINER}>
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Left: Court Judgment Document Viewer */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: framerEase }}
          className="md:col-span-5 h-full rounded-xl bg-white border border-slate-200/90 shadow-md p-3 sm:p-3.5 text-left flex flex-col justify-between"
        >
          <div>
            {/* Document Tab Bar */}
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 text-[9.5px] text-slate-500">
              <div className="flex items-center gap-1 truncate font-medium max-w-[150px]">
                <FileText className="size-2.5 text-slate-400" />
                <span className="truncate">...DINESHCHAND SURANAVSUCO BA</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 text-[9px]">
                <span>...</span>
                <span>✕</span>
              </div>
            </div>

            {/* Document Controls */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100 text-[9px] text-slate-500">
              <div className="flex items-center gap-1">
                <Search className="size-2.5" />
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
            <div className="mt-2 space-y-1.5 text-[9px] sm:text-[9.5px] text-slate-600 font-serif leading-relaxed">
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

          <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400">
            <span>Page 30 of 151</span>
            <span className="font-medium text-slate-600">Calcutta High Court</span>
          </div>
        </motion.div>

        {/* Right: Ask Zobay Legal & AI Synthesis */}
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: framerEase }}
          className="md:col-span-7 h-full rounded-xl bg-white border border-slate-200/90 shadow-md p-3 sm:p-3.5 text-left flex flex-col justify-between"
        >
          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 text-[9.5px] text-slate-500">
              <div className="flex items-center gap-1 truncate text-slate-600">
                <span className="font-bold text-slate-800">Ask Zobay Legal</span>
                <span>&gt;</span>
                <span className="truncate max-w-[130px]">What are the limitation periods and pro...</span>
              </div>
              <div className="flex items-center gap-1 text-[9px] text-slate-500 font-medium">
                <span>99</span>
                <span className="text-blue-600 font-semibold">View Sources 11</span>
              </div>
            </div>

            {/* Prompt Card */}
            <div className="mt-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-[10px] sm:text-[10.5px] text-slate-700 leading-snug">
              What are the limitation periods and procedural steps for a Section 138 complaint on a dishonoured Rs 12 lakh cheque, and where does the Supreme Court stand on interim compensation?
            </div>

            {/* Legal Framework Answer */}
            <div className="mt-2.5 space-y-1">
              <h4 className="font-bold text-xs sm:text-[13px] text-slate-900">
                Legal Framework
              </h4>
              <div className="text-[9.5px] font-semibold text-slate-600">
                Ingredients and notice
              </div>
              <p className="text-[9.5px] sm:text-[10px] text-slate-600 leading-relaxed pl-1">
                • Section 138 applies only if (a) the cheque was presented to the bank within six months of its date or within its validity period, whichever is earlier, (b) the payee gave a written demand notice within thirty days of receiving information from the bank of the return, and (c) the drawer failed to pay within fifteen days of receiving the notice.{" "}
                <span className="text-[8.5px] font-bold bg-blue-100 text-blue-700 px-1 rounded">1</span>
              </p>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600">
              <Scale className="size-2.5 text-slate-400" />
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
   ───────────────────────────────────────────────────────────── */
export function RealEstatePreview() {
  return (
    <div className={SHARED_CARD_CONTAINER}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
      >
        <div>
          {/* Window Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2 bg-white">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs sm:text-[13px] text-slate-900">
                Zobay Legal Translate
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[9.5px]">
              <span className="text-slate-500 hover:text-slate-800 cursor-pointer hidden sm:inline-flex items-center gap-1">
                <HelpCircle className="size-2.5 text-slate-400" />
                How it was translated
              </span>
              <button
                type="button"
                className="px-2 py-0.5 rounded bg-[#0E1B38] text-white font-semibold flex items-center gap-1 shadow-xs cursor-pointer hover:bg-[#1a2d54]"
              >
                <Download className="size-2.5" /> Download Word file
              </button>
              <button
                type="button"
                className="px-1.5 py-0.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Download PDF
              </button>
              <button
                type="button"
                className="px-1.5 py-0.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer hidden sm:inline-block"
              >
                Download original
              </button>
              <span className="text-slate-500 hover:text-slate-800 cursor-pointer hidden md:inline-block">
                Translate another
              </span>
            </div>
          </div>

          {/* Side-by-Side Dual View */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-2.5 sm:p-3 gap-2.5">
            {/* Left: Original Hindi Stamp Paper Deed */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500">
                <span>Original</span>
                <Maximize2 className="size-2.5 text-slate-400 cursor-pointer hover:text-slate-600" />
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-[#F8E8EC] border border-pink-200/80 font-serif text-[9px] text-stone-800 space-y-1 shadow-inner">
                <div className="text-center font-bold border-b border-pink-200/60 pb-0.5 text-[8.5px] text-stone-700 tracking-wider">
                  खसरा नं. 4/1 भाग - विक्रय पत्र पंजीयन
                </div>
                <div className="text-[8.5px] text-stone-600 space-y-0.5">
                  <div>पूर्व में : खसरा नं. 4/1 भाग (क्रेता द्वारा पूर्व क्रय)</div>
                  <div>पश्चिम में : खसरा नं. 3 का शेष भाग</div>
                  <div>उत्तर में : मुख्य मार्ग (पक्का रोड)</div>
                  <div>दक्षिण में : नाला</div>
                </div>
                <p className="text-[8.5px] leading-relaxed italic text-stone-700 pt-0.5">
                  ...विक्रीत भूमि प्रधानमंत्री ग्राम सड़क योजना के अंतर्गत पक्के मार्ग पर स्थित है। उक्त भूमि शासन या न्यायालय द्वारा अधिग्रहित नहीं है। विक्रेता का उक्त भूमि पर पूर्ण स्वामित्व व आधिपत्य है तथा अंतरण का विधिक अधिकार प्राप्त है...
                </p>
              </div>
            </div>

            {/* Right: Certified English Translation */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500">
                <span>Translation</span>
                <Maximize2 className="size-2.5 text-slate-400 cursor-pointer hover:text-slate-600" />
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[9px] text-slate-700 space-y-1.5 font-sans">
                {/* Boundaries Table */}
                <div className="border border-slate-200 rounded-lg overflow-hidden text-[8.5px]">
                  <table className="w-full divide-y divide-slate-200">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60 w-1/3">In the East</td>
                        <td className="px-1.5 py-0.5 text-slate-800">Khasra No. 4/1 Part (purchased earlier)</td>
                      </tr>
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the West</td>
                        <td className="px-1.5 py-0.5 text-slate-800">Remaining land of Khasra No. 3</td>
                      </tr>
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the North</td>
                        <td className="px-1.5 py-0.5 text-slate-800">Road</td>
                      </tr>
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60">In the South</td>
                        <td className="px-1.5 py-0.5 text-slate-800">Drain (Nala)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Title Description */}
                <p className="text-[8.5px] leading-relaxed text-slate-600">
                  That the sold land is situated on the main road and constructed under Prime Minister&apos;s Scheme. The land has not been acquired by the court, competent authority Bhopal, or the government, nor has possession been taken. Clear title with legal right to sell.
                </p>

                {/* Other Details */}
                <div className="text-[8.5px] space-y-0.5 text-slate-600 pt-0.5 border-t border-slate-200/60">
                  <p>1. Ownership under Madhya Pradesh Land Revenue Code.</p>
                  <p>2. Land has not been encumbered by gift, mortgage, lien, or guarantee.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-3.5 py-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 bg-slate-50/50">
          <span>Regional Folio: MP Land Revenue Code</span>
          <span className="text-emerald-700 font-semibold">99.8% Certified Match</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main FeaturesTabs Component (Tabs change ONLY on user click)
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

  return (
    <section
      className={cn(
        "py-10 sm:py-14 lg:py-16 bg-[#FAFAFA] border-b border-slate-200/80 font-sans overflow-hidden",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-700 shadow-xs">
            <Sparkles className="size-3 text-amber-500" />
            <span>Practice Areas</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900 leading-[1.12]">
            Local court context. Clear product experience.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Tailored AI workflows across core Indian practice areas — from transactional diligence and contract playbooks to statutory synthesis and vernacular title deed translation.
          </p>
        </div>

        {/* ── Top Tabs Bar ── */}
        <div className="relative mb-8 sm:mb-10">
          <div className="relative w-full border-t border-slate-200">
            <div className="grid grid-cols-4">
              {tabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className="group relative pt-3.5 pb-2 text-center focus:outline-none cursor-pointer"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="zobay-tab-tracker"
                        className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-slate-900 z-10 flex items-center justify-center"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      >
                        <span className="relative flex size-2.5 items-center justify-center">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-40" />
                          <span className="relative inline-flex size-2 rounded-full bg-slate-900 border-2 border-white shadow-xs" />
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: framerEase }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column: Heading, Narrative & Button */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-tight text-slate-900 leading-[1.16]">
                {activeTab.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                {activeTab.description}
              </p>

              <div className="pt-1">
                <Link
                  href={activeTab.ctaHref || "/solutions"}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1B38] text-white text-xs sm:text-sm font-medium hover:bg-[#1a2d54] transition-all shadow-sm group cursor-pointer"
                >
                  <span>{activeTab.ctaText || "Explore Zobay Legal"}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: High-Fidelity Practice Area Mockup with 100% Identical Dimensions */}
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
