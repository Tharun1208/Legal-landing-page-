"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Sparkles,
  ChevronRight,
  X,
  Scale,
  Shield,
  Clock,
  CheckCircle2,
  Tag,
  AlertTriangle,
  Lock,
  ListTodo,
  Layers,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

// Unified shared card container styling identical to the Solutions page "See the firm without chasing updates" card
const SHARED_CARD_CONTAINER =
  "relative w-full h-[450px] sm:h-[470px] lg:h-[485px] rounded-2xl bg-[#B8D3E5] p-3 sm:p-4 lg:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center";

export function MattersCaseDemoCard() {
  const [targetedRow, setTargetedRow] = useState(0);
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);

  // Directly covers every feature requested by the user:
  // "Keep every case record, stage, priority, assigned advocate, procedural milestone, and action item unified in one living workspace.
  // 1. Matter records & hierarchical dispute tags
  // 2. Case stage, milestones & priority tracking
  // 3. Restricted matter confidentiality controls
  // 4. Next actions & case-level tasks"
  const rows = [
    {
      badge: "01",
      category: "MATTER RECORDS & HIERARCHICAL DISPUTE TAGS",
      featureTitle: "Matter records & hierarchical dispute tags",
      caseRecord: "Aarav Infrastructure v. State · CNR: KAR-HC-2026-0042",
      liveData: "Tags: Commercial Infra > EPC Contract > Sec. 9 Stay",
      proceduralDetail: "14 case filings & orders bound to living record timeline",
      assignedAdvocate: "Adv. Priya Sharma (Senior Counsel)",
      statusColor: "emerald",
      statusBadge: "Hierarchy Bound",
      detailsTitle: "Matter Records & Hierarchical Dispute Tags",
      detailsSummary:
        "Unified case taxonomy: Connects arbitration proceedings, High Court appeals, and contract disputes under one living certified CNR record.",
      detailsQuote:
        "Dispute tags applied: [Infrastructure] > [EPC Contracts] > [Section 9 Stay]. Every pleading, order, and limitation milestone anchors directly to the case timeline.",
    },
    {
      badge: "02",
      category: "CASE STAGE, MILESTONES & PRIORITY TRACKING",
      featureTitle: "Case stage, milestones & priority tracking",
      caseRecord: "High Court of Karnataka · Commercial Division Bench 4",
      liveData: "Stage: Admission & Stay · Priority: Critical",
      proceduralDetail: "Procedural Milestone 3 of 5 reached · Next Date: 30 Oct 2026",
      assignedAdvocate: "Adv. Priya Sharma (Senior Counsel)",
      statusColor: "red",
      statusBadge: "Critical Priority",
      detailsTitle: "Case Stage, Milestones & Priority Tracking",
      detailsSummary:
        "Real-time procedural tracking: Automatically recalculates statutory limitation deadlines and highlights high-stakes hearings across the chamber.",
      detailsQuote:
        "Procedural milestone 3 of 5 reached: Counter-affidavit filed; rejoinder submitted. Critical priority alert: 90-day appeal limitation window actively monitored.",
    },
    {
      badge: "03",
      category: "RESTRICTED MATTER CONFIDENTIALITY CONTROLS",
      featureTitle: "Restricted matter confidentiality controls",
      caseRecord: "Attorney-Client Privilege Wall Architecture",
      liveData: "Confidentiality: Partner-Locked · Restricted Access Only",
      proceduralDetail: "Ethical wall: Partner margin notes & fee ledgers masked",
      assignedAdvocate: "Adv. Kabir Sen (Access Controller)",
      statusColor: "indigo",
      statusBadge: "Privilege Enforced",
      detailsTitle: "Restricted Matter Confidentiality Controls",
      detailsSummary:
        "Multi-tier privilege shielding: Isolates sensitive corporate disputes so junior associates and clients never see internal partner margin notes or fee ledgers.",
      detailsQuote:
        "Ethical wall active: Associates assigned research and drafting roles only. Client portal access restricted strictly to certified orders, preventing draft leaks.",
    },
    {
      badge: "04",
      category: "NEXT ACTIONS & CASE-LEVEL TASKS",
      featureTitle: "Next actions & case-level tasks",
      caseRecord: "Centralized Procedural Action Item Matrix",
      liveData: "Action Item: Oral argument compilation book for Court Hall 4",
      proceduralDetail: "Due: Tomorrow, 4:00 PM · Precedents & SCC citations bookmarked",
      assignedAdvocate: "Adv. Priya Sharma (Senior Counsel)",
      statusColor: "blue",
      statusBadge: "Task In Progress",
      detailsTitle: "Next Actions & Case-Level Tasks",
      detailsSummary:
        "Work from the matter, not the inbox. Assign case-level tasks with automated reminders so lead counsel, associates, and court clerks never lose context.",
      detailsQuote:
        "Action item assigned: Senior Counsel bench compilation due tomorrow, 4:00 PM. Precedents bookmarked and indexed with SCC citations for hearing on 30 Oct 2026.",
    },
  ];

  // Cycles to the next row every 5 seconds, identical to the Solutions page card
  useEffect(() => {
    let clickTimeout: NodeJS.Timeout;
    let openTimeout: NodeJS.Timeout;
    let closeTimeout: NodeJS.Timeout;

    const runAnimationCycle = () => {
      setHighlightedRow(null);
      setIsDetailsOpen(false);
      setIsClicking(false);
      setCursorVisible(true);
      setAnimCycle((prev) => prev + 1);

      setTargetedRow((prevTarget) => {
        const nextTarget = (prevTarget + 1) % 4;

        clickTimeout = setTimeout(() => {
          setIsClicking(true);
          setHighlightedRow(nextTarget);

          openTimeout = setTimeout(() => {
            setIsClicking(false);
            setCursorVisible(false);
            setIsDetailsOpen(true);
          }, 350);
        }, 950);

        return nextTarget;
      });

      closeTimeout = setTimeout(() => {
        setIsDetailsOpen(false);
      }, 4400);
    };

    // Initial glide on mount
    clickTimeout = setTimeout(() => {
      setIsClicking(true);
      setHighlightedRow(0);
      openTimeout = setTimeout(() => {
        setIsClicking(false);
        setCursorVisible(false);
        setIsDetailsOpen(true);
      }, 350);
    }, 950);

    closeTimeout = setTimeout(() => {
      setIsDetailsOpen(false);
    }, 4400);

    const interval = setInterval(runAnimationCycle, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(clickTimeout);
      clearTimeout(openTimeout);
      clearTimeout(closeTimeout);
    };
  }, []);

  const handleRowClick = (index: number) => {
    setTargetedRow(index);
    setHighlightedRow(index);
    setIsClicking(true);
    setCursorVisible(false);
    setTimeout(() => {
      setIsClicking(false);
      setIsDetailsOpen(true);
    }, 150);
  };

  const activeRow = rows[highlightedRow ?? targetedRow];

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Main SaaS Table Window */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
      >
        {/* Top Header Bar showing Living Workspace & Case Parameters */}
        <div className="border-b border-slate-100 bg-white px-3.5 py-2 shrink-0 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-500 font-medium">
              <span className="text-[#17324D] font-bold text-[11px] sm:text-xs">
                Aarav Infrastructure v. State
              </span>
              <ChevronRight className="size-3 text-slate-400" />
              <span className="text-slate-400 text-[10px] sm:text-[11px]">Living Matter Workspace</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200/80 font-mono">
                <span className="size-1.5 rounded-full bg-amber-600 animate-pulse" />
                <span>Priority: Critical</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 text-[10px] font-medium border border-slate-200/80 font-mono">
                <span>CNR: KAR-HC-2026-0042</span>
              </div>
            </div>
          </div>

          <p className="text-[9.5px] text-slate-400 font-medium truncate">
            Case record, stage, priority, assigned advocate, procedural milestone, and action item unified in one living workspace.
          </p>
        </div>

        {/* Table Rows: 4 clean rows evenly distributed at 25% height */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <table className="w-full h-full table-fixed text-left text-[10px] sm:text-[10.5px]">
            <thead className="shrink-0">
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[9px] sm:text-[9.5px] font-semibold text-slate-500 uppercase tracking-wider h-7">
                <th className="py-1 px-3 sm:px-3.5 w-[33%]">FEATURE &amp; CASE RECORD</th>
                <th className="py-1 px-3 sm:px-3.5 w-[42%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    <span>STAGE, PRIORITY &amp; MILESTONE</span>
                  </div>
                </th>
                <th className="py-1 px-3 sm:px-3.5 w-[25%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-[#17324D]" />
                    <span>ASSIGNED ADVOCATE</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 h-[calc(100%-1.75rem)]">
              {rows.map((r, i) => {
                const isTargetRow = i === targetedRow;
                const isSelected = highlightedRow === i;

                return (
                  <tr
                    key={i}
                    onClick={() => handleRowClick(i)}
                    className={cn(
                      "h-[25%] transition-colors duration-300 cursor-pointer select-none",
                      isSelected ? "bg-amber-50/80 font-medium" : "hover:bg-slate-50/70"
                    )}
                  >
                    {/* Feature & Case Record */}
                    <td className="py-1.5 px-3 sm:px-3.5 font-medium text-slate-800 align-middle">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={cn(
                            "text-[7.5px] sm:text-[8px] font-bold px-1.5 py-0.2 rounded shrink-0 border font-mono",
                            isSelected
                              ? "bg-[#17324D] text-white border-[#17324D]"
                              : "text-[#17324D] bg-[#17324D]/10 border-[#17324D]/20"
                          )}
                        >
                          {r.badge}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="truncate block font-semibold text-slate-900 text-[10px] sm:text-[10.5px] leading-tight">
                            {r.featureTitle}
                          </span>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight">
                            {r.caseRecord}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Stage, Priority & Procedural Milestone */}
                    <td className="py-1.5 px-3 sm:px-3.5 text-slate-700 leading-snug align-middle">
                      <div className="relative flex items-center justify-between gap-1 min-w-0">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={cn(
                                "size-1.5 rounded-full shrink-0",
                                r.statusColor === "red"
                                  ? "bg-red-500 animate-pulse"
                                  : r.statusColor === "blue"
                                  ? "bg-blue-500"
                                  : r.statusColor === "indigo"
                                  ? "bg-indigo-500"
                                  : "bg-emerald-500"
                              )}
                            />
                            <span
                              className={cn(
                                "font-medium truncate block text-[10px] sm:text-[10.5px] leading-tight",
                                r.statusColor === "red"
                                  ? "text-red-700 font-bold"
                                  : isSelected
                                  ? "text-slate-900 font-semibold"
                                  : "text-slate-800"
                              )}
                            >
                              {r.liveData}
                            </span>
                          </div>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate pl-3 leading-tight font-mono">
                            {r.proceduralDetail}
                          </span>
                        </div>

                        {/* Animated Mouse Pointer (Cycles every 5 seconds) */}
                        {isTargetRow && (
                          <div className="relative inline-flex items-center justify-center shrink-0">
                            {isClicking && (
                              <motion.span
                                key={`ripple-${animCycle}-${i}`}
                                initial={{ scale: 0.4, opacity: 1 }}
                                animate={{ scale: 2.6, opacity: 0 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="absolute -top-1 -right-1 size-5 rounded-full border-2 border-amber-600 pointer-events-none"
                              />
                            )}

                            {cursorVisible && (
                              <motion.div
                                key={`cursor-${animCycle}-${i}`}
                                initial={{ opacity: 0, x: 55, y: 35, scale: 1 }}
                                animate={{
                                  opacity: [0, 1, 1, 1, 0],
                                  x: [55, 0, 0, 0, 0],
                                  y: [35, 0, 0, 0, 0],
                                  scale: [1, 1, 0.8, 1, 1],
                                }}
                                transition={{
                                  duration: 1.4,
                                  times: [0, 0.45, 0.68, 0.85, 1],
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

                    {/* Assigned Advocate & Status */}
                    <td className="py-1.5 px-3 sm:px-3.5 text-slate-600 leading-snug align-middle">
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-900 block truncate text-[10px] sm:text-[10.5px] leading-tight">
                          {r.assignedAdvocate}
                        </span>
                        <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight font-mono">
                          {r.statusBadge}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Floating Details Modal displaying the exact feature correlation */}
        <AnimatePresence mode="wait">
          {isDetailsOpen && (
            <motion.div
              key={`modal-matters-${highlightedRow ?? targetedRow}`}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 max-w-[320px] sm:max-w-[380px] w-[90%] bg-white rounded-xl border border-slate-200/95 shadow-2xl p-2.5 sm:p-3 text-left text-xs z-30"
            >
              <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                <span className="text-[9px] font-bold text-[#17324D] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#B48652]" />
                  <span>{activeRow.category}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsDetailsOpen(false)}
                  className="size-4.5 rounded flex items-center justify-center hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                  title="Close card"
                >
                  <X className="size-3 text-slate-400" />
                </button>
              </div>

              <div className="pt-1">
                <h4 className="font-serif text-xs font-bold text-slate-900 leading-snug">
                  {activeRow.detailsTitle}
                </h4>
                <p className="mt-0.5 text-slate-600 text-[9.5px] sm:text-[10px] leading-relaxed">
                  {activeRow.detailsSummary}
                </p>

                <div className="mt-1 text-[9.5px] sm:text-[10px]">
                  <span className="font-semibold block text-slate-900 mb-0.5 text-[9px]">
                    {activeRow.featureTitle}
                  </span>
                  <p
                    className={cn(
                      "p-1.5 rounded-lg border leading-relaxed font-sans shadow-xs text-[9px]",
                      activeRow.statusColor === "red"
                        ? "bg-red-50/70 border-red-200 text-red-950"
                        : "bg-slate-50 border-slate-200 text-slate-800"
                    )}
                  >
                    {activeRow.detailsQuote}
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
