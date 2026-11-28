"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Sparkles,
  Download,
  Check,
  Scale,
  Search,
  ChevronDown,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  X,
  Maximize2,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Bell,
  MessageSquare,
  Send,
  BookOpen,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

// Unified shared card container styling for 100% identical dimensions across all 4 role tabs
const SHARED_CARD_CONTAINER =
  "relative w-full h-[450px] sm:h-[470px] lg:h-[485px] rounded-2xl bg-[#B8D3E5] p-3 sm:p-4 lg:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center";

/* ─────────────────────────────────────────────────────────────
   Mockup 1: MANAGING PARTNERS (Chamber Matter & Limitation Matrix)
   Directly mapped to the 5 capabilities on the left side:
   1. Firm-wide matter overview across practice areas
   2. Critical court limitation and filing deadlines tracker
   3. Workload distribution to prevent advocate burnout
   4. Matter risk alerts and high-stakes case monitoring
   5. Multi-role user and security permission administration
   Cycles to the next row every 5 seconds automatically.
   ───────────────────────────────────────────────────────────── */
export function PartnerRoleCard() {
  const [targetedRow, setTargetedRow] = useState(1); // Row targeted by the mouse pointer
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null); // Turns yellow ONLY after mouse click!
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);

  const rows = [
    {
      badge: "ARB",
      category: "PRACTICE OVERVIEW",
      leftBullet: "Firm-wide matter overview across all practice areas",
      matter: "Arb. Pet. 88/2026",
      forum: "Arbitral Tribunal",
      parties: "Tata Power v. EPC Infrastructure Ltd.",
      limitation: "Cross-examination scheduled · 28 Nov",
      limitationStatus: "Overview",
      statusColor: "emerald",
      assigned: "Adv. Rajeshwar Sharma",
      workload: "Normal load · Briefs filed",
      detailsTitle: "Cross-Practice Arbitration Portfolio",
      detailsSummary: "Firm-wide visibility: ₹48.2 Cr. dispute portfolio active across infrastructure & commercial practice areas.",
      detailsQuote: "Tribunal directed technical cross-examination for 28 Nov. Pleadings, Section 24 witness statements synchronized firm-wide.",
    },
    {
      badge: "HC",
      category: "LIMITATION TRACKER",
      leftBullet: "Critical court limitation and filing deadlines tracker",
      matter: "WP(C) 1042/2026",
      forum: "High Court of Delhi",
      parties: "Reliance Retail Ltd. v. Union of India",
      limitation: "Limitation Alert: 4 Days Left to File Appeal",
      limitationStatus: "Critical",
      statusColor: "red",
      assigned: "Adv. Ananya Sen (Partner Review)",
      workload: "Urgent · Partner sign-off pending",
      detailsTitle: "Statutory Limitation Alert — 4 Days Left",
      detailsSummary: "Section 37 appeal against arbitral award. 90-day statutory limitation period expires 02 Dec 2026.",
      detailsQuote: "Automated countdown active. Petition drafted; partner sign-off and court-fee calculation required before 3:00 PM today.",
    },
    {
      badge: "COMM",
      category: "WORKLOAD BALANCE",
      leftBullet: "Workload distribution to prevent advocate burnout",
      matter: "CS(COMM) 512/2026",
      forum: "Commercial Court 3",
      parties: "DLF Commercial v. State Bank & Anr.",
      limitation: "Injunction Hearing · Item #12 tomorrow",
      limitationStatus: "Balanced",
      statusColor: "blue",
      assigned: "Adv. Vikramaditya Roy",
      workload: "Assisted by 2 Senior Associates",
      detailsTitle: "Advocate Workload Distribution Matrix",
      detailsSummary: "Capacity optimization: 2 senior associates assigned to draft ex-parte injunction rejoinder with Adv. Vikramaditya.",
      detailsQuote: "Hearing load re-balanced across commercial litigation benches to eliminate advocate fatigue before tomorrow's list call.",
    },
    {
      badge: "SC",
      category: "RISK MONITORING",
      leftBullet: "Matter risk alerts and high-stakes case monitoring",
      matter: "SLP(C) 18492/2026",
      forum: "Supreme Court of India",
      parties: "Horizon Infra v. State of Maharashtra",
      limitation: "Cause list Item #24 · CJI Court Hall 3",
      limitationStatus: "High Stakes",
      statusColor: "amber",
      assigned: "Sr. Adv. Rajeshwar Sharma",
      workload: "High exposure (₹120 Cr.)",
      detailsTitle: "Supreme Court Risk Exposure Watch",
      detailsSummary: "High-value risk alert: Special Leave Petition challenging High Court land compensation division order.",
      detailsQuote: "Risk alert triggered: Certified digital compendium bookmarked with constitutional precedents (2024) 4 SCC 112 for Senior Counsel.",
    },
    {
      badge: "NCLT",
      category: "ROLE PERMISSIONS",
      leftBullet: "Multi-role user and security permission administration",
      matter: "Comp. App. 94/2026",
      forum: "NCLT Principal Bench",
      parties: "Monarch Aviation v. SpiceJet Ltd.",
      limitation: "Section 9 IBC reply due in 7 days",
      limitationStatus: "Restricted",
      statusColor: "indigo",
      assigned: "Adv. Kabir Sen",
      workload: "Permission-scoped access",
      detailsTitle: "Multi-Role Access & Sign-Off Control",
      detailsSummary: "Security permissions enforced: Associates granted task-scoped drafting access; partner billing ledgers masked.",
      detailsQuote: "Partner sign-off required to release registry filing lock. All drafting changes tracked on immutable chamber audit log.",
    },
  ];

  // Replay animation sequence and cycle to the next row every 5 seconds (5000ms)
  useEffect(() => {
    let clickTimeout: NodeJS.Timeout;
    let openTimeout: NodeJS.Timeout;
    let closeTimeout: NodeJS.Timeout;

    const runAnimationCycle = () => {
      // 1. Advance to the next row on each cycle (0 -> 1 -> 2 -> 3 -> 4 -> 0...)
      // Crucial: remove yellow highlight while mouse glides to the next row
      setHighlightedRow(null);
      setIsDetailsOpen(false);
      setIsClicking(false);
      setCursorVisible(true);
      setAnimCycle((prev) => prev + 1);

      setTargetedRow((prevTarget) => {
        const nextTarget = (prevTarget + 1) % 5;

        // 2. Cursor glides to the newly targeted row and clicks
        clickTimeout = setTimeout(() => {
          setIsClicking(true);
          // Yellow highlight activates ONLY after the mouse click!
          setHighlightedRow(nextTarget);

          // 3. Click ripple completes, cursor fades, details modal pops open for that row
          openTimeout = setTimeout(() => {
            setIsClicking(false);
            setCursorVisible(false);
            setIsDetailsOpen(true);
          }, 350);
        }, 950);

        return nextTarget;
      });

      // 4. Close details modal at 4.4s so it cleanly exits before the next row cycle at 5.0s
      closeTimeout = setTimeout(() => {
        setIsDetailsOpen(false);
      }, 4400);
    };

    // Initial glide on mount: mouse glides to row 1 and turns it yellow upon click
    clickTimeout = setTimeout(() => {
      setIsClicking(true);
      setHighlightedRow(1); // Yellow appears when clicked!
      openTimeout = setTimeout(() => {
        setIsClicking(false);
        setCursorVisible(false);
        setIsDetailsOpen(true);
      }, 350);
    }, 950);

    closeTimeout = setTimeout(() => {
      setIsDetailsOpen(false);
    }, 4400);

    // Advance to next row every 5000ms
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
    setHighlightedRow(index); // Instantly yellow when user clicks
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
      {/* Main Table Window */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 bg-white text-xs shrink-0">
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <span className="text-[#17324D] font-bold text-[11px] sm:text-xs">
              Singhania Chamber Operations
            </span>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-slate-400 text-[10px] sm:text-[11px]">Executive Management View</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-medium border border-emerald-200/80">
              <span className="size-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>eCourts Live Sync</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 text-[10px] font-medium border border-slate-200/80">
              <Sparkles className="size-2.5 text-[#B48652]" />
              <span>Ask Zobay Legal</span>
            </div>
          </div>
        </div>

        {/* Table Rows: Exactly distributed so all 5 rows fit 100% cleanly without clipping */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <table className="w-full h-full table-fixed text-left text-[10px] sm:text-[10.5px]">
            <thead className="shrink-0">
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[9px] sm:text-[9.5px] font-semibold text-slate-500 uppercase tracking-wider h-7">
                <th className="py-1 px-3 sm:px-3.5 w-[30%]">MATTER &amp; FORUM</th>
                <th className="py-1 px-3 sm:px-3.5 w-[42%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    <span>LIMITATION &amp; DEADLINE STATUS</span>
                  </div>
                </th>
                <th className="py-1 px-3 sm:px-3.5 w-[28%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-[#17324D]" />
                    <span>LEAD ADVOCATE</span>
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
                      "h-[20%] transition-colors duration-300 cursor-pointer select-none",
                      isSelected ? "bg-amber-50/80 font-medium" : "hover:bg-slate-50/70"
                    )}
                  >
                    {/* Matter & Forum */}
                    <td className="py-1 px-3 sm:px-3.5 font-medium text-slate-800 align-middle">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={cn(
                            "text-[7.5px] sm:text-[8px] font-bold px-1 py-0.2 rounded shrink-0 border",
                            isSelected
                              ? "bg-[#17324D] text-white border-[#17324D]"
                              : "text-[#17324D] bg-[#17324D]/10 border-[#17324D]/20"
                          )}
                        >
                          {r.badge}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="truncate block font-semibold text-slate-900 text-[10px] sm:text-[10.5px] leading-tight">
                            {r.matter}
                          </span>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight">
                            {r.forum} · {r.parties}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Limitation & Status */}
                    <td className="py-1 px-3 sm:px-3.5 text-slate-700 leading-snug align-middle">
                      <div className="relative flex items-center justify-between gap-1 min-w-0">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={cn(
                                "size-1.5 rounded-full shrink-0",
                                r.statusColor === "red"
                                  ? "bg-red-500 animate-pulse"
                                  : r.statusColor === "amber"
                                  ? "bg-amber-500"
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
                              {r.limitation}
                            </span>
                          </div>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate pl-3 leading-tight">
                            {r.parties}
                          </span>
                        </div>

                        {/* Animated Mouse Pointer on Currently Active Row (Cycles every 5 seconds) */}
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

                    {/* Assigned Lead & Workload */}
                    <td className="py-1 px-3 sm:px-3.5 text-slate-600 leading-snug align-middle">
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-900 block truncate text-[10px] sm:text-[10.5px] leading-tight">
                          {r.assigned}
                        </span>
                        <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight">
                          {r.workload}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Floating Details Modal: Dynamically displays the specific left-side correlated capability */}
        <AnimatePresence mode="wait">
          {isDetailsOpen && (
            <motion.div
              key={`modal-${highlightedRow ?? targetedRow}`}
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
                    {activeRow.leftBullet}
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

/* ─────────────────────────────────────────────────────────────
   Mockup 2: ADVOCATES & COUNSEL (Unified Single-View Courtroom Cockpit)
   Single unified cockpit (zero tab switching) seamlessly integrating:
   1. Centralized matter workspace with instant file retrieval (Pleadings Vault & OCR Match)
   2. Court hearing preparation checklists and cause list alerts (Cause List Alert & Checklist)
   3. Integrated legal research notes and indexed case law (Precedent Copilot & SCC Ratio)
   4. Direct team chat and verified client communication updates (Chamber Chat & Portal Dispatch)
   ───────────────────────────────────────────────────────────── */
export function AdvocateRoleCard() {
  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Main Single Unified Advocate Courtroom Cockpit Window (Zero Tab Switching) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-xl overflow-hidden text-left flex flex-col justify-between"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-1.5 bg-gradient-to-r from-slate-50 via-white to-amber-50/30 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
            </span>
            <span className="text-[#17324D] font-bold text-[11px] sm:text-xs">
              Advocate Courtroom Cockpit
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 text-[10px] sm:text-[11px] font-mono truncate">
              Delhi HC · WP(C) 1042/2026
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-100/90 text-amber-950 text-[10px] font-semibold border border-amber-300/70 shadow-xs">
              <span className="size-1.5 rounded-full bg-amber-600 animate-pulse" />
              <span>Court Hall 3 · Item #24 Tomorrow</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[9.5px] font-medium">
              <Sparkles className="size-2.5 text-[#B48652]" />
              <span>Advocate Copilot</span>
            </div>
          </div>
        </div>

        {/* ── Single Unified Cockpit: Side-by-Side Split Workspace ── */}
        <div className="flex-1 p-2 sm:p-2.5 grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-2.5 overflow-hidden">
          {/* Left Column (5 cols): Centralized Pleadings Vault & Hearing Prep Checklist */}
          <div className="md:col-span-5 flex flex-col justify-between gap-1.5 overflow-hidden">
            {/* Top Sub-card: Centralized Matter Workspace & Instant File Retrieval (Point 1) */}
            <div className="flex-1 rounded-lg bg-slate-50/90 border border-slate-200/90 p-2 sm:p-2.5 flex flex-col justify-between relative overflow-hidden">
              {/* Sweeping Laser Line */}
              <motion.div
                initial={{ top: "0%", opacity: 0 }}
                animate={{ top: ["0%", "100%", "0%"], opacity: [0, 0.85, 0.85, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B48652] to-transparent pointer-events-none z-10 shadow-[0_0_6px_#B48652]"
              />

              <div>
                <div className="flex items-center justify-between pb-1 border-b border-slate-200/80 mb-1 text-[8.5px]">
                  <div className="flex items-center gap-1 truncate font-semibold text-slate-800">
                    <FileText className="size-2.5 text-[#B48652] shrink-0" />
                    <span className="truncate">WP(C)_1042_Petition.pdf</span>
                  </div>
                  <span className="text-[7.5px] font-bold text-emerald-800 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200 shrink-0">
                    86 Pages Ready
                  </span>
                </div>

                {/* Instant OCR Search Pill */}
                <div className="p-1 rounded bg-white border border-slate-200/80 flex items-center justify-between text-[8px] mb-1">
                  <span className="text-slate-600 flex items-center gap-1 truncate font-mono">
                    <Search className="size-2 text-[#B48652] shrink-0" />
                    <span className="truncate">&quot;bank guarantee stay&quot;</span>
                  </span>
                  <span className="text-emerald-700 font-semibold shrink-0">0.38s match</span>
                </div>

                {/* Highlighted Petition Extract */}
                <div className="p-1.5 rounded bg-amber-50/80 border border-amber-200/90 text-amber-950 font-serif text-[8.5px] leading-snug">
                  <span className="font-sans font-bold text-[8px] text-amber-900 block pb-0.5">
                    Page 12 · Para 14 (Ground of Injunction)
                  </span>
                  &ldquo;...establishing special equity and irretrievable injustice warranting an ad-interim injunction restraining encashment of Bank Guarantee No. BG-2024-8902...&rdquo;
                </div>
              </div>

              <div className="pt-1 border-t border-slate-200/80 flex items-center justify-between text-[7.5px] text-slate-500">
                <span>CNR: DL-HC-2026-9042</span>
                <span className="font-medium text-[#17324D]">1-Click File Retrieval</span>
              </div>
            </div>

            {/* Bottom Sub-card: Court Hearing Preparation Checklists & Cause List Alerts (Point 2) */}
            <div className="rounded-lg bg-white border border-slate-200/90 p-2 sm:p-2.5 space-y-1 shadow-2xs">
              <div className="flex items-center justify-between text-[8.5px] font-bold text-slate-800 pb-0.5 border-b border-slate-100">
                <span className="flex items-center gap-1">
                  <Bell className="size-2.5 text-amber-600" />
                  <span>Hearing Readiness Checklist</span>
                </span>
                <span className="text-[7.5px] text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded font-semibold border border-emerald-200">
                  Court Hall 3 · 100% Ready
                </span>
              </div>

              <div className="space-y-1 text-[8px] text-slate-700">
                <div className="flex items-center gap-1.5">
                  <div className="size-3 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="size-2 stroke-[3]" />
                  </div>
                  <span className="truncate line-through decoration-slate-400">
                    Compilation delivered to Court Master (09:15 AM)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="size-3 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="size-2 stroke-[3]" />
                  </div>
                  <span className="truncate line-through decoration-slate-400">
                    Caveat register search cleared (Caveat No. 118)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="size-3 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="size-2 stroke-[3]" />
                  </div>
                  <span className="truncate line-through decoration-slate-400">
                    Senior Counsel brief bookmarked with SCC citations
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Legal Research Notes & Verified Client Communications */}
          <div className="md:col-span-7 flex flex-col justify-between gap-1.5 overflow-hidden">
            {/* Top Sub-card: Integrated Legal Research Notes and Indexed Case Law (Point 3) */}
            <div className="flex-1 rounded-lg bg-white border border-slate-200/90 p-2 sm:p-2.5 flex flex-col justify-between shadow-2xs relative">
              <div>
                <div className="flex items-center justify-between pb-1 border-b border-slate-100 text-[8.5px]">
                  <div className="flex items-center gap-1 text-slate-700 font-semibold truncate">
                    <Sparkles className="size-2.5 text-[#B48652] shrink-0" />
                    <span>Ask Zobay Legal &gt; Precedent Synthesis</span>
                  </div>
                  <span className="text-[7.5px] font-bold text-indigo-700 bg-indigo-50 px-1 py-0.2 rounded border border-indigo-200 shrink-0">
                    (2024) 4 SCC 112
                  </span>
                </div>

                <div className="mt-1 p-1.5 rounded bg-slate-50 border border-slate-200/80 text-[8px] text-slate-700 font-medium leading-snug">
                  Query: &quot;Exceptions to invocation of unconditional bank guarantee&quot;
                </div>

                {/* Precedent Ratio Decidendi */}
                <div className="mt-1 p-1.5 rounded bg-amber-50/70 border border-amber-200/80 text-amber-950 text-[8.5px] font-serif leading-snug">
                  <div className="font-sans font-bold text-[8px] text-amber-900 pb-0.5">
                    Supreme Court of India · Constitution Bench Ratio
                  </div>
                  &ldquo;Ratio Decidendi: Injunction against invocation of unconditional bank guarantee is permissible strictly upon established fraud of egregious nature or where irretrievable harm/injustice would ensue.&rdquo;
                </div>

                {/* Animated Cross-Reference Beam */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="origin-left h-[1.5px] bg-gradient-to-r from-indigo-500 via-[#B48652] to-emerald-500 mt-1.5"
                />
              </div>

              <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[8px]">
                <span className="text-slate-500 truncate">Cross-referenced to petition Ground 14</span>
                <span className="font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 shrink-0">
                  ✓ Copied to Oral Arguments Brief
                </span>
              </div>
            </div>

            {/* Bottom Sub-card: Direct Team Chat & Verified Client Communication Updates (Point 4) */}
            <div className="rounded-lg bg-emerald-50/50 border border-emerald-200/80 p-2 sm:p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[8.5px] font-bold text-emerald-950 pb-0.5 border-b border-emerald-200/70">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="size-2.5 text-emerald-700" />
                  <span>Authenticated Client Portal &amp; Chamber Chat</span>
                </span>
                <span className="text-[7.5px] font-normal text-emerald-800">
                  Zero WhatsApp Leakage
                </span>
              </div>

              {/* Chat Thread */}
              <div className="space-y-1 text-[8px]">
                <div className="p-1 rounded bg-white border border-slate-200/80 flex items-center justify-between shadow-2xs">
                  <div className="min-w-0 flex-1 truncate">
                    <span className="font-bold text-slate-800">Adv. Vikramaditya (Lead Counsel): </span>
                    <span className="text-slate-600 truncate">
                      &ldquo;Interim stay granted on Ground 14. Dispatch certified order extract to client portal.&rdquo;
                    </span>
                  </div>
                  <span className="text-[7px] text-slate-400 pl-1 shrink-0">10:44 AM</span>
                </div>

                {/* Verified Client Dispatch Notification */}
                <div className="p-1 rounded bg-emerald-100/80 border border-emerald-300 text-emerald-950 flex items-center justify-between">
                  <div className="flex items-center gap-1 min-w-0">
                    <CheckCircle2 className="size-2.5 text-emerald-700 shrink-0" />
                    <span className="truncate font-medium">
                      Status dispatched: &ldquo;Interim Stay Granted. Certified order queued for download.&rdquo;
                    </span>
                  </div>
                  <span className="text-[7.5px] font-bold text-blue-700 flex items-center gap-0.5 shrink-0 pl-1">
                    <CheckCheck className="size-2.5 text-blue-600" />
                    Read 10:46 AM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cockpit Status Bar */}
        <div className="px-3.5 py-1.5 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between text-[9px] text-slate-600 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="font-semibold text-slate-900 truncate">
              Advocate Workstation Active:
            </span>
            <span className="text-slate-600 truncate hidden sm:inline">
              Pleadings Vault · Cause List Alert · SCC Precedent Ratio · Client Portal Sync
            </span>
          </div>

          <span className="text-slate-400 text-[8.5px] shrink-0 font-mono">
            All 4 capabilities synchronized in single view
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 3: ASSOCIATES & INTERNS (Task Execution & Bilingual OCR)
   Unique Signature Animation: Continuous Bilingual OCR Laser Translation Wave
   & Interactive Partner Approval Stamp [★ APPROVED BY PARTNER].
   Cycles through: Scanning Hindi Order → Extracting Deadlines → Partner Sign-Off.
   ───────────────────────────────────────────────────────────── */
export function AssociateRoleCard() {
  const [ocrPhase, setOcrPhase] = useState<"scanning" | "extracted" | "approved">("scanning");
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    let t1: NodeJS.Timeout;
    let t2: NodeJS.Timeout;

    const runOcrCycle = () => {
      setOcrPhase("scanning");

      t1 = setTimeout(() => {
        setOcrPhase("extracted");

        t2 = setTimeout(() => {
          setOcrPhase("approved");
        }, 1600);
      }, 1600);
    };

    runOcrCycle();
    const interval = setInterval(runOcrCycle, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  return (
    <div className={SHARED_CARD_CONTAINER}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
      >
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5 bg-white text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#17324D] text-xs sm:text-[13px]">
              Associate Drafting &amp; Bilingual OCR
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-[10px] text-slate-500 font-medium">Task: Mon-94/2026</span>
          </div>

          <div className="flex items-center gap-1.5 text-[9.5px]">
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              {ocrPhase === "approved" ? "Partner Approved" : ocrPhase === "extracted" ? "OCR Verified" : "Live Scanning..."}
            </span>
            <button
              type="button"
              onClick={handleExport}
              className="px-2.5 py-1 rounded bg-[#17324D] text-white font-medium flex items-center gap-1 shadow-xs hover:bg-[#10263B] transition-colors cursor-pointer"
            >
              <Download className="size-2.5 text-[#B48652]" />
              <span>{isExporting ? "Exported!" : "Export Word Draft"}</span>
            </button>
          </div>
        </div>

        {/* Side-by-Side Dual View: Left Scanned Hindi Order, Right Structured English Extraction */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-2.5 sm:p-3 gap-2.5 overflow-hidden">
          {/* Left: Original Scanned Petition / Order with Animated Laser Scanner */}
          <div className="space-y-1 relative flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500 mb-1">
                <span>Scanned State Court Order</span>
                <span className="text-[8.5px] font-mono text-[#B48652]">Bilingual Hindi Engine</span>
              </div>

              {/* Scanned Document Frame with Sweeping Laser */}
              <div className="p-2 sm:p-2.5 rounded-lg bg-stone-50 border border-stone-200 font-serif text-[9px] text-stone-800 space-y-1 shadow-inner relative overflow-hidden">
                {/* Dynamic Laser Beam */}
                <motion.div
                  key={`ocr-laser-${ocrPhase}`}
                  initial={{ top: "-10%", opacity: 0 }}
                  animate={{
                    top: ocrPhase === "scanning" ? ["0%", "100%"] : "100%",
                    opacity: ocrPhase === "scanning" ? [0, 0.85, 0.85, 0] : 0,
                  }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                  className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#B48652] to-transparent pointer-events-none z-10 shadow-[0_0_8px_#B48652]"
                />

                <div className="text-center font-bold border-b border-stone-300 pb-0.5 text-[8.5px] text-stone-700 tracking-wider">
                  उच्च न्यायालय खंडपीठ — प्रकीर्ण याचिका सं. 94/2026
                </div>
                <div className="text-[8.5px] text-stone-600 space-y-0.5">
                  <div>वादी : मेसर्स मोनार्क एविएशन लिमिटेड</div>
                  <div>प्रतिवादी : स्पाइसजेट लिमिटेड एवं अन्य</div>
                  <div>आदेश दिनांक : 24 नवंबर 2026</div>
                </div>
                <p className="text-[8.5px] leading-relaxed italic text-stone-700 pt-0.5">
                  ...उभय पक्षों को सुना गया। प्रतिवादी को निर्देशित किया जाता है कि वह 14 दिनों के भीतर विस्तृत प्रत्युत्तर शपथ पत्र प्रस्तुत करे। आगामी सुनवाई दिनांक 08 दिसंबर 2026 को नियत की जाती है...
                </p>
              </div>
            </div>

            <div className="text-[8.5px] text-slate-400 flex items-center justify-between pt-1">
              <span>CNR: HC-UP-2026-0094</span>
              <span className="text-emerald-700 font-semibold">100% OCR Match</span>
            </div>
          </div>

          {/* Right: Structured English Legal Extraction Table with Partner Approval Stamp */}
          <div className="space-y-1 relative flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500 mb-1">
                <span>Structured Legal Action Summary</span>
                <span className="text-emerald-700 font-semibold text-[8.5px]">Auto-Populated</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[9px] text-slate-700 space-y-1.5 font-sans relative">
                <div className="border border-slate-200 rounded-lg overflow-hidden text-[8.5px] bg-white">
                  <table className="w-full divide-y divide-slate-200">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-50 w-1/3">Forum</td>
                        <td className="px-2 py-0.5 text-slate-800 font-medium">High Court Division Bench</td>
                      </tr>
                      <tr>
                        <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-50">Registry Action</td>
                        <td className="px-2 py-0.5 text-slate-800 font-medium">Reply Affidavit due in 14 days</td>
                      </tr>
                      <tr>
                        <td className="px-2 py-0.5 font-semibold text-slate-500 bg-slate-50">Next Listing</td>
                        <td className="px-2 py-0.5 text-red-600 font-bold">08 Dec 2026</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-[8.5px] leading-relaxed text-slate-600">
                  Defect-sheet cleared: Court fee receipt verified, vakalatnama notarized, and limitation certificate generated.
                </p>

                {/* Animated Partner Digital Seal Stamp */}
                <AnimatePresence>
                  {ocrPhase === "approved" && (
                    <motion.div
                      initial={{ scale: 2, opacity: 0, rotate: -8 }}
                      animate={{ scale: 1, opacity: 1, rotate: -3 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 22 }}
                      className="absolute inset-x-2 bottom-2 bg-emerald-600/95 text-white p-2 rounded-lg border-2 border-emerald-400 shadow-xl flex items-center justify-between z-20 backdrop-blur-xs"
                    >
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="size-4 text-emerald-200 shrink-0" />
                        <div>
                          <span className="font-bold text-[9px] uppercase tracking-wider block leading-tight">
                            PARTNER SIGN-OFF APPROVED
                          </span>
                          <span className="text-[7.5px] text-emerald-100 block leading-tight">
                            Adv. Vikramaditya (Partner) · Ready for Registry
                          </span>
                        </div>
                      </div>
                      <Check className="size-4 text-white stroke-[3] shrink-0" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="text-[8.5px] text-slate-500 flex items-center justify-between pt-1">
              <span>Clear procedural deadlines</span>
              <span className="font-semibold text-[#17324D]">Zero Registry Rejections</span>
            </div>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="px-3.5 py-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-500 bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span>Assigned Supervisor: Adv. Vikramaditya (Partner)</span>
          </div>
          <span className="text-emerald-700 font-semibold">Precedent Indexing &amp; Review Workflow</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 4: CLIENTS & LITIGANTS (Dedicated Branded Client Portal)
   Unique Signature Animation: Real-Time Matter Milestone Progression
   & Interactive Download Ring with Verified Notification Dispatch.
   ───────────────────────────────────────────────────────────── */
export function ClientRoleCard() {
  const [activeMilestone, setActiveMilestone] = useState(2); // Step 3: Interim Protection Granted
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMilestone((prev) => (prev + 1) % 4);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    setDownloadProgress(0);
    const t = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null || prev >= 100) {
          clearInterval(t);
          setTimeout(() => setDownloadProgress(null), 1500);
          return 100;
        }
        return prev + 35;
      });
    }, 150);
  };

  const milestones = [
    { label: "Petition Filed", date: "20 Nov", status: "complete" },
    { label: "Caveat Cleared", date: "24 Nov", status: "complete" },
    { label: "Interim Stay Hearing", date: "Today", status: "active" },
    { label: "Final Order Upload", date: "02 Dec", status: "pending" },
  ];

  return (
    <div className={SHARED_CARD_CONTAINER}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between p-3.5 sm:p-4"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-xs font-bold">
              <ShieldCheck className="size-3.5 text-[#B48652]" />
            </div>
            <div>
              <span className="font-semibold text-slate-900 text-xs block">
                Client Portal · Sterling Global Logistics Ltd.
              </span>
              <span className="text-[10px] text-slate-500 block">
                Zobay Chamber &amp; Partners · Authenticated Client View
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9.5px] font-semibold border border-emerald-200">
            Authenticated Access
          </span>
        </div>

        {/* 3 Live Metric Pills */}
        <div className="grid grid-cols-3 gap-2 text-xs shrink-0">
          <div className="p-2 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[8.5px] text-slate-500 block uppercase tracking-wider">Active Matters</span>
            <span className="font-serif text-xs sm:text-sm font-bold text-slate-900 block">3 Court Files</span>
          </div>

          <div className="p-2 rounded-lg border border-amber-200 bg-amber-50/60">
            <span className="text-[8.5px] text-amber-800 block uppercase tracking-wider font-semibold">Next Court Date</span>
            <span className="font-serif text-xs sm:text-sm font-bold text-[#B48652] block">Friday, 29 Nov</span>
          </div>

          <div className="p-2 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[8.5px] text-slate-500 block uppercase tracking-wider">Forum / Bench</span>
            <span className="font-serif text-xs sm:text-sm font-bold text-slate-900 block">Bombay HC · Hall 14</span>
          </div>
        </div>

        {/* Dynamic Case Milestones Stepper Tracker */}
        <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/80 space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-[9.5px]">
            <span className="font-semibold text-slate-900">
              Comm. Suit 402/2026 — Sterling Logistics v. Port Trust
            </span>
            <span className="text-[8.5px] font-semibold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
              Stay Granted
            </span>
          </div>

          {/* Stepper bar */}
          <div className="grid grid-cols-4 gap-1.5 pt-0.5">
            {milestones.map((m, idx) => {
              const isCurrent = activeMilestone === idx;
              const isPast = idx < activeMilestone;
              return (
                <div key={m.label} className="text-center relative">
                  <div
                    className={cn(
                      "h-1.5 rounded-full mb-1 transition-all",
                      isCurrent
                        ? "bg-[#B48652] shadow-xs"
                        : isPast
                        ? "bg-[#17324D]"
                        : "bg-slate-200"
                    )}
                  />
                  <span className={cn(
                    "block text-[8px] sm:text-[8.5px] leading-tight truncate",
                    isCurrent ? "font-bold text-slate-900" : "text-slate-500"
                  )}>
                    {m.label}
                  </span>
                  <span className="block text-[7.5px] text-slate-400">{m.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Downloadable Documents with Interactive Progress Ring */}
        <div className="space-y-1 shrink-0">
          <span className="text-[9.5px] font-semibold text-slate-700 block">
            Certified Documents Available for Download
          </span>
          <div className="grid grid-cols-2 gap-2 text-[9.5px]">
            <div
              onClick={handleDownload}
              className="p-2 rounded border border-slate-200 bg-white hover:border-[#17324D] transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-1.5 truncate">
                <FileText className="size-3 text-[#17324D] shrink-0" />
                <span className="truncate font-medium text-slate-800">Interim_Stay_Order.pdf</span>
              </div>
              <div className="shrink-0 flex items-center gap-1">
                {downloadProgress !== null ? (
                  <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 px-1 rounded">
                    {downloadProgress}%
                  </span>
                ) : (
                  <Download className="size-3 text-[#17324D]" />
                )}
              </div>
            </div>

            <div className="p-2 rounded border border-slate-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-1.5 truncate">
                <FileText className="size-3 text-[#17324D] shrink-0" />
                <span className="truncate font-medium text-slate-800">Petition_Affidavit.pdf</span>
              </div>
              <Download className="size-3 text-slate-400 shrink-0" />
            </div>
          </div>
        </div>

        {/* Counsel Message Ping */}
        <div className="p-2 rounded-lg bg-emerald-50/80 border border-emerald-200 text-[9.5px] text-emerald-950 flex items-start gap-1.5 shrink-0">
          <CheckCircle2 className="size-3.5 text-emerald-700 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <span className="font-semibold text-emerald-900">Advocate Rajeshwar Sharma (Lead Counsel): </span>
            <span className="leading-snug">&ldquo;Interim relief secured this morning in Bombay HC Hall 14. Certified stay copy uploaded directly to your portal.&rdquo;</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
