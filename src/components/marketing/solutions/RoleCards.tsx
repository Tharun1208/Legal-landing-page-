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
      category: "1. PRACTICE OVERVIEW",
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
      category: "2. LIMITATION TRACKER",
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
      category: "3. WORKLOAD BALANCE",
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
      category: "4. RISK MONITORING",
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
      category: "5. ROLE PERMISSIONS",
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
   Mockup 2: ADVOCATES & COUNSEL (Courtroom Docket & Precedent Briefs)
   Directly mapped to the 4 capabilities on the left side:
   1. Centralized matter workspace with instant file retrieval
   2. Court hearing preparation checklists and cause list alerts
   3. Integrated legal research notes and indexed case law
   4. Direct team chat and verified client communication updates
   Cycles to the next row every 5 seconds, yellow highlight triggers on mouse click.
   ───────────────────────────────────────────────────────────── */
export function AdvocateRoleCard() {
  const [targetedRow, setTargetedRow] = useState(1); // Start on Row 2 (Hearing Prep & Cause List)
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null); // Yellow ONLY after click
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);

  const rows = [
    {
      badge: "FILES",
      category: "1. CENTRALIZED WORKSPACE",
      leftBullet: "Centralized matter workspace with instant file retrieval",
      title: "Centralized Workspace & Pleadings Repo",
      actionStatus: "Instant OCR search across 86-page compilation, annexures & vakalatnama",
      statusTag: "Indexed (86 Pages)",
      statusColor: "emerald",
      badgeColor: "bg-[#17324D]",
      stage: "All Files Ready",
      detailsTitle: "Instant Pleading & Annexure Retrieval",
      detailsSummary: "Full case record unified in one place: Petition, interim orders, defect sheet, and court-fee receipts searchable under CNR SC-DL-2026.",
      detailsQuote: "OCR index cleared: Query \"unconditional bank guarantee\" surfaced Page 12, Grounds Para 14 in 0.4 seconds.",
    },
    {
      badge: "DOCKET",
      category: "2. CAUSE LIST & CHECKLISTS",
      leftBullet: "Court hearing preparation checklists and cause list alerts",
      title: "Hearing Checklist & Cause List Alert",
      actionStatus: "Cause list Item #24 tomorrow · CJI Court Hall 3 · Briefing kit verified",
      statusTag: "Item #24 Tomorrow",
      statusColor: "amber",
      badgeColor: "bg-amber-600",
      stage: "Court Hall 3",
      detailsTitle: "Next-Day Cause List & Hearing Preparation",
      detailsSummary: "Live eCourts sync: Matter listed as Item #24 before Court Hall 3. Hearing preparation checklist marked 100% complete.",
      detailsQuote: "Senior Counsel briefed with digital tabbed compilation. Bench briefing copy delivered to Court Master.",
    },
    {
      badge: "RESEARCH",
      category: "3. RESEARCH & CASE LAW",
      leftBullet: "Integrated legal research notes and indexed case law",
      title: "Integrated Precedents & Indexed SCC Ratios",
      actionStatus: "(2024) 4 SCC 112 & (2022) 1 SCC 54 bookmarked for interim arguments",
      statusTag: "4 Citations Linked",
      statusColor: "indigo",
      badgeColor: "bg-indigo-600",
      stage: "SCC Bench Ratio",
      detailsTitle: "Supreme Court Precedent Synthesis",
      detailsSummary: "Direct ratio mapping: Landmark ruling on exceptional circumstances justifying injunction on unconditional performance guarantees.",
      detailsQuote: "Ratio linked to petition paragraph 14: Demonstrates irreparable injury and special equity threshold for interim stay.",
    },
    {
      badge: "COMMS",
      category: "4. TEAM CHAT & CLIENT UPDATES",
      leftBullet: "Direct team chat and verified client communication updates",
      title: "Direct Team Coordination & Client Updates",
      actionStatus: "Privileged team chat active · Auto-notification sent to client portal at 08:30 AM",
      statusTag: "Client Notified",
      statusColor: "emerald",
      badgeColor: "bg-emerald-700",
      stage: "Portal Synced",
      detailsTitle: "Verified Privileged Client Communication",
      detailsSummary: "Eliminate WhatsApp leakages: Real-time hearing status update pushed directly to client's authenticated portal.",
      detailsQuote: "Notice served on opposing counsel confirmed. Corporate client authorized contact notified with certified interim copy.",
    },
  ];

  // Replay animation sequence and cycle to the next row every 5 seconds (5000ms)
  useEffect(() => {
    let clickTimeout: NodeJS.Timeout;
    let openTimeout: NodeJS.Timeout;
    let closeTimeout: NodeJS.Timeout;

    const runAnimationCycle = () => {
      // 1. Advance to next row (0 -> 1 -> 2 -> 3 -> 0...)
      setHighlightedRow(null); // Clear yellow highlight while cursor moves
      setIsDetailsOpen(false);
      setIsClicking(false);
      setCursorVisible(true);
      setAnimCycle((prev) => prev + 1);

      setTargetedRow((prevTarget) => {
        const nextTarget = (prevTarget + 1) % 4;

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

    // Initial glide on mount: glides to row 1 and turns it yellow upon click
    clickTimeout = setTimeout(() => {
      setIsClicking(true);
      setHighlightedRow(1);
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
      {/* Main Window */}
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
              Advocate Chamber Cockpit
            </span>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-slate-400 text-[10px] sm:text-[11px]">WP(C) 1042/2026 · Delhi HC</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 text-[10px] font-medium border border-amber-200/80">
              <span className="size-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>Court Hall 3 · Item #24</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 text-[10px] font-medium border border-slate-200/80">
              <Sparkles className="size-2.5 text-[#B48652]" />
              <span>Ask Zobay Legal</span>
            </div>
          </div>
        </div>

        {/* 4 Capability Rows: Exactly distributed across height so all 4 rows fit 100% cleanly */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <table className="w-full h-full table-fixed text-left text-[10px] sm:text-[10.5px]">
            <thead className="shrink-0">
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[9px] sm:text-[9.5px] font-semibold text-slate-500 uppercase tracking-wider h-7">
                <th className="py-1 px-3 sm:px-3.5 w-[32%]">WORKFLOW CAPABILITY</th>
                <th className="py-1 px-3 sm:px-3.5 w-[44%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-[#17324D]" />
                    <span>ACTIVE COURT ACTION &amp; STATUS</span>
                  </div>
                </th>
                <th className="py-1 px-3 sm:px-3.5 w-[24%]">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-emerald-600" />
                    <span>STAGE / DISPATCH</span>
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
                    {/* Workflow Capability */}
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
                            {r.title}
                          </span>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight">
                            {r.leftBullet}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Active Court Action & Status */}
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
                                  : r.statusColor === "indigo"
                                  ? "bg-indigo-500"
                                  : "bg-emerald-500"
                              )}
                            />
                            <span
                              className={cn(
                                "font-medium truncate block text-[10px] sm:text-[10.5px] leading-tight",
                                isSelected ? "text-slate-900 font-semibold" : "text-slate-800"
                              )}
                            >
                              {r.actionStatus}
                            </span>
                          </div>
                          <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate pl-3 leading-tight">
                            CNR SC-DL-2026 · Delhi High Court Pleading
                          </span>
                        </div>

                        {/* Animated Mouse Pointer on Currently Active Row (Cycles every 5 seconds) */}
                        {isTargetRow && (
                          <div className="relative inline-flex items-center justify-center shrink-0">
                            {isClicking && (
                              <motion.span
                                key={`ripple-adv-${animCycle}-${i}`}
                                initial={{ scale: 0.4, opacity: 1 }}
                                animate={{ scale: 2.6, opacity: 0 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="absolute -top-1 -right-1 size-5 rounded-full border-2 border-amber-600 pointer-events-none"
                              />
                            )}

                            {cursorVisible && (
                              <motion.div
                                key={`cursor-adv-${animCycle}-${i}`}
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

                    {/* Stage / Dispatch */}
                    <td className="py-1 px-3 sm:px-3.5 text-slate-600 leading-snug align-middle">
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-900 block truncate text-[10px] sm:text-[10.5px] leading-tight">
                          {r.statusTag}
                        </span>
                        <span className="text-[8.5px] sm:text-[9px] text-slate-500 block truncate leading-tight">
                          {r.stage}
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
              key={`modal-adv-${highlightedRow ?? targetedRow}`}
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
                  <p className="p-1.5 rounded-lg border leading-relaxed font-sans shadow-xs text-[9px] bg-slate-50 border-slate-200 text-slate-800">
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
   Mockup 3: ASSOCIATES & INTERNS (Task Execution & Bilingual OCR)
   ───────────────────────────────────────────────────────────── */
export function AssociateRoleCard() {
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
          <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5 bg-white text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#17324D] text-xs sm:text-[13px]">
                Zobay Legal · Associate Drafting &amp; OCR Engine
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[9.5px]">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                3 Tasks Complete Today
              </span>
              <button
                type="button"
                className="px-2 py-0.5 rounded bg-[#17324D] text-white font-medium flex items-center gap-1 shadow-xs"
              >
                <Download className="size-2.5 text-[#B48652]" /> Export Word Draft
              </button>
            </div>
          </div>

          {/* Side-by-Side Dual View: Left Scanned Order, Right Extracted Clauses */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-2.5 sm:p-3 gap-2.5">
            {/* Left: Original Scanned Petition / Order */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500">
                <span>Scanned Court Order &amp; Objections</span>
                <span className="text-[9px] text-[#B48652]">OCR Extracted</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-stone-50 border border-stone-200 font-serif text-[9px] text-stone-800 space-y-1 shadow-inner">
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

            {/* Right: Structured English Legal Extraction Table */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px] font-semibold text-slate-500">
                <span>Extracted Legal Action Summary</span>
                <span className="text-emerald-700 font-semibold text-[9px]">Verified 100%</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[9px] text-slate-700 space-y-1.5 font-sans">
                <div className="border border-slate-200 rounded-lg overflow-hidden text-[8.5px]">
                  <table className="w-full divide-y divide-slate-200">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60 w-1/3">Forum</td>
                        <td className="px-1.5 py-0.5 text-slate-800">High Court Division Bench</td>
                      </tr>
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60">Registry Action</td>
                        <td className="px-1.5 py-0.5 text-slate-800">Reply Affidavit due in 14 days</td>
                      </tr>
                      <tr>
                        <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-100/60">Next Listing</td>
                        <td className="px-1.5 py-0.5 text-red-600 font-semibold">08 Dec 2026</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-[8.5px] leading-relaxed text-slate-600">
                  Defect-sheet cleared: Court fee receipt verified, vakalatnama notarized, and limitation certificate generated automatically.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="px-3.5 py-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-500 bg-slate-50/50">
          <span>Assigned Supervisor: Adv. Vikramaditya (Partner)</span>
          <span className="text-emerald-700 font-semibold">Ready for Partner Sign-Off</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockup 4: CLIENTS & LITIGANTS (Dedicated Branded Client Portal)
   ───────────────────────────────────────────────────────────── */
export function ClientRoleCard() {
  return (
    <div className={SHARED_CARD_CONTAINER}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: framerEase }}
        className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between p-3.5 sm:p-4"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-xs font-bold">
              <ShieldCheck className="size-3.5 text-[#B48652]" />
            </div>
            <div>
              <span className="font-semibold text-slate-900 text-xs block">
                Client Portal · Sterling Global Logistics Ltd.
              </span>
              <span className="text-[10px] text-slate-500 block">
                Zobay Chamber &amp; Partners · Authenticated Access
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
            All Listings Up to Date
          </span>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="p-2 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[9px] text-slate-500 block">Active Matters</span>
            <span className="font-serif text-sm font-bold text-slate-900 block">3 Court Files</span>
          </div>

          <div className="p-2 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[9px] text-slate-500 block">Next Court Date</span>
            <span className="font-serif text-sm font-bold text-[#B48652] block">Friday, 29 Nov</span>
          </div>

          <div className="p-2 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[9px] text-slate-500 block">Forum / Bench</span>
            <span className="font-serif text-sm font-bold text-slate-900 block">Bombay HC · Hall 14</span>
          </div>
        </div>

        {/* Active Matter Progress Card */}
        <div className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1">
          <div className="flex items-center justify-between text-[10.5px]">
            <span className="font-semibold text-slate-900">
              Comm. Suit 402/2026 — Sterling Logistics v. Port Trust
            </span>
            <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
              Stay Granted
            </span>
          </div>
          <p className="text-[9.5px] text-slate-600 leading-snug">
            Hon&apos;ble High Court granted ad-interim protection against invocation of Bank Guarantee. Certified copy applied and uploaded to your documents repository.
          </p>
        </div>

        {/* Downloadable Documents */}
        <div className="space-y-1">
          <span className="text-[10px] font-semibold text-slate-700 block">
            Certified Documents Available for Download
          </span>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="p-2 rounded border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-1.5 truncate">
                <FileText className="size-3 text-[#17324D] shrink-0" />
                <span className="truncate font-medium text-slate-800">Interim_Stay_Order.pdf</span>
              </div>
              <Download className="size-3 text-[#17324D] cursor-pointer shrink-0" />
            </div>

            <div className="p-2 rounded border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-1.5 truncate">
                <FileText className="size-3 text-[#17324D] shrink-0" />
                <span className="truncate font-medium text-slate-800">Petition_Affidavit.pdf</span>
              </div>
              <Download className="size-3 text-[#17324D] cursor-pointer shrink-0" />
            </div>
          </div>
        </div>

        {/* Counsel Message */}
        <div className="p-2 rounded-lg bg-emerald-50/80 border border-emerald-200 text-[10px] text-emerald-950 flex items-start gap-1.5">
          <CheckCircle2 className="size-3 text-emerald-700 mt-0.5 shrink-0" />
          <div>
            <span className="font-semibold text-emerald-900">Advocate Rajeshwar Sharma: </span>
            <span>&ldquo;Interim relief secured this morning. Notice being served on opposite party today.&rdquo;</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
