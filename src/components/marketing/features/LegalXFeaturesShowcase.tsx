"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Calendar,
  FileText,
  Radio,
  Shield,
  MessageSquare,
  Search,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  Users,
  Download,
  Eye,
  AlertCircle,
  FileCheck,
  Send,
  Paperclip,
  CheckCheck,
  X,
  Sparkles,
  ArrowRight,
  Filter,
  Layers,
  Lock,
  Upload,
  Maximize2,
  HelpCircle,
  RefreshCw,
  Video,
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  VideoOff,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────────────────────────
   SHARED CONTAINER FOR THE RIGHT-SIDE INTERACTIVE DASHBOARD
   Soft blue-grey frame matching the reference image & solutions cards
   ───────────────────────────────────────────────────────────── */
export const DASHBOARD_CONTAINER =
  "relative w-full h-[520px] sm:h-[550px] lg:h-[580px] rounded-2xl bg-[#B8D3E5] p-3 sm:p-4.5 select-none shadow-sm overflow-hidden flex items-center justify-center";

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 01: CLIENT & CASE MANAGEMENT
   ═════════════════════════════════════════════════════════════ */
export function CaseManagementDashboard() {
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [targetedRowIndex, setTargetedRowIndex] = useState<number>(0);
  const [highlightedRowIndex, setHighlightedRowIndex] = useState<number | null>(null);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 190, y: 155 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  interface CaseRecord {
    id: string;
    client: string;
    caseNum: string;
    court: string;
    advocate: string;
    status: string;
    priority: string;
    priorityColor: string;
    stage: string;
    counsel: string;
    nextDate: string;
    filings: string;
    milestones: string;
    proceduralNote: string;
    recentOrder: string;
    nextAction: string;
  }

  const cases: CaseRecord[] = [
    {
      id: "C-101",
      client: "Aarav Infrastructure Ltd.",
      caseNum: "WP(C) 1042/2026",
      court: "Karnataka High Court",
      advocate: "Adv. Priya Sharma",
      status: "Active Litigation",
      priority: "Critical",
      priorityColor: "bg-rose-50 text-rose-700 border-rose-200",
      stage: "Admission & Stay Hearing",
      counsel: "Senior Counsel Briefed",
      nextDate: "30 Oct 2026 · Hall 4",
      filings: "14 Documents Filed",
      milestones: "3 of 5 Milestones Complete",
      proceduralNote:
        "Ad-interim stay on bank guarantee invocation granted till next listing date. Counter-affidavit and objection compilation synchronized under certified CNR record.",
      recentOrder: "Interim Stay Order transcript uploaded by High Court Registry (Certified Copy bound)",
      nextAction: "File consolidated convenience compilation with Section 9 stay precedents by 4:00 PM",
    },
    {
      id: "C-102",
      client: "Vindhya Energy Corporation",
      caseNum: "Arb. Pet. 88/2026",
      court: "Arbitral Tribunal",
      advocate: "Adv. Rajeshwar Sharma",
      status: "Evidence Stage",
      priority: "High",
      priorityColor: "bg-amber-50 text-amber-700 border-amber-200",
      stage: "Witness Cross-Examination",
      counsel: "Adv. Rajeshwar Sharma (Lead)",
      nextDate: "28 Nov 2026 · Tribunal A",
      filings: "08 Exhibits Indexed",
      milestones: "2 of 4 Milestones Complete",
      proceduralNote:
        "Section 24 technical expert cross-examination underway. Pleadings, Section 31 dispute ledger, and 8 evidentiary exhibits bound in chamber workspace.",
      recentOrder: "Procedural Order #12: Technical cross-examination timetable confirmed for 28 Nov",
      nextAction: "Brief Senior Advocate on engineering defect ledger and prepare witness cross notes",
    },
    {
      id: "C-103",
      client: "Deccan Retail Enterprises",
      caseNum: "CS(COMM) 512/2026",
      court: "Delhi High Court",
      advocate: "Adv. Vikramaditya Roy",
      status: "Pleadings Complete",
      priority: "Normal",
      priorityColor: "bg-blue-50 text-blue-700 border-blue-200",
      stage: "Case Management Hearing",
      counsel: "Commercial Division Lead",
      nextDate: "02 Dec 2026 · Hall 3",
      filings: "22 Documents Filed",
      milestones: "4 of 5 Milestones Complete",
      proceduralNote:
        "Commercial Division pleadings closed. Joint schedule of documents and statement of admission/denial finalized for pre-trial case management.",
      recentOrder: "Order 11 discovery inspection report taken on record; trial timeline scheduled",
      nextAction: "Submit joint list of admitted documents to Court Master before pre-trial hearing",
    },
    {
      id: "C-104",
      client: "Monarch Aviation Services",
      caseNum: "Comp. App. 94/2026",
      court: "NCLT Principal Bench",
      advocate: "Adv. Kabir Sen",
      status: "Notice Issued",
      priority: "High",
      priorityColor: "bg-amber-50 text-amber-700 border-amber-200",
      stage: "Section 9 Reply Window",
      counsel: "Adv. Kabir Sen (Lead)",
      nextDate: "05 Dec 2026 · Bench 2",
      filings: "06 Documents Filed",
      milestones: "1 of 4 Milestones Complete",
      proceduralNote:
        "Notice returnable on 05 Dec 2026. Pre-existing operational dispute documentation and reconciliation certificates annexed for corporate debtor defence.",
      recentOrder: "Notice directed to operational creditor; corporate debtor granted 2 weeks to reply",
      nextAction: "File sworn reply affidavit proving pre-existing dispute under Section 8(2)(a)",
    },
    {
      id: "C-105",
      client: "Sahyadri Commercial Assets",
      caseNum: "SLP(C) 18492/2026",
      court: "Supreme Court of India",
      advocate: "Sr. Adv. Rajeshwar Sharma",
      status: "Admitted",
      priority: "Critical",
      priorityColor: "bg-rose-50 text-rose-700 border-rose-200",
      stage: "Final Disposal Arguments",
      counsel: "CJI Court Compilation Bound",
      nextDate: "08 Dec 2026 · Court 1",
      filings: "18 Documents Filed",
      milestones: "4 of 5 Milestones Complete",
      proceduralNote:
        "Special Leave Petition tagged with lead constitutional question. Convenience compilation with Supreme Court Cases (SCC) citations bound for oral advocacy.",
      recentOrder: "Notice issued on stay application; record of proceedings tagged with lead appeal",
      nextAction: "Bind 3 sets of indexed precedent books with SCC headnotes for Chief Justice bench",
    },
    {
      id: "C-106",
      client: "Kaveri Consumer Goods Ltd.",
      caseNum: "FA 244/2026",
      court: "Bombay High Court",
      advocate: "Adv. Meenakshi Sundaram",
      status: "Admitted",
      priority: "Normal",
      priorityColor: "bg-blue-50 text-blue-700 border-blue-200",
      stage: "Paper Book Preparation",
      counsel: "Commercial Appellate Division",
      nextDate: "12 Dec 2026 · Hall 6",
      filings: "16 Documents Filed",
      milestones: "3 of 5 Milestones Complete",
      proceduralNote:
        "First appeal admitted against single bench commercial order. Compilation of lower court documentary exhibits underway for paper book binding.",
      recentOrder: "Appellate bench directed compilation of certified trial court evidence papers",
      nextAction: "Inspect registry paper book proofs and verify certified copies of exhibit ledger",
    },
    {
      id: "C-107",
      client: "Navaratna Engineering & EPC",
      caseNum: "OMP (COMM) 189/2026",
      court: "Delhi High Court",
      advocate: "Adv. Ananya Roy",
      status: "Active Litigation",
      priority: "High",
      priorityColor: "bg-amber-50 text-amber-700 border-amber-200",
      stage: "Section 34 Challenge",
      counsel: "Infrastructure Arbitration Lead",
      nextDate: "16 Dec 2026 · Hall 8",
      filings: "28 Documents Filed",
      milestones: "2 of 4 Milestones Complete",
      proceduralNote:
        "Petition challenging arbitral award on grounds of patent illegality. Complete arbitral record and tribunal transcripts indexed under High Court filing.",
      recentOrder: "Notice issued to respondent; statutory deposit of arbitral sum verified",
      nextAction: "Draft concise list of dates with cross-references to arbitrator record pages",
    },
  ];

  // Helper function to calculate exact pixel center of a row relative to the container
  const getRowCoordinates = (index: number) => {
    const rowEl = rowRefs.current[index];
    const containerEl = containerRef.current;
    if (rowEl && containerEl) {
      const rowRect = rowEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(rowRect.left - containerRect.left + rowRect.width * 0.32),
        y: Math.round(rowRect.top - containerRect.top + rowRect.height / 2),
      };
    }
    return { x: 190, y: 155 + index * 36 };
  };

  // Helper function to calculate exact pixel center of the close button
  const getCloseBtnCoordinates = () => {
    const btnEl = closeBtnRef.current;
    const containerEl = containerRef.current;
    if (btnEl && containerEl) {
      const btnRect = btnEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(btnRect.left - containerRect.left + btnRect.width / 2),
        y: Math.round(btnRect.top - containerRect.top + btnRect.height / 2),
      };
    }
    if (containerEl) {
      return { x: containerEl.clientWidth - 28, y: 72 };
    }
    return { x: 480, y: 72 };
  };

  // Continuous animation cycle: Glides directly onto row, clicks to open dossier,
  // THEN HIDES cursor while viewing, then REAPPEARS at Close (X) button, clicks to close, and repeats for next row!
  useEffect(() => {
    if (isPaused) return;

    let moveTimer: NodeJS.Timeout;
    let clickTimer: NodeJS.Timeout;
    let openTimer: NodeJS.Timeout;
    let moveToCloseTimer: NodeJS.Timeout;
    let clickCloseTimer: NodeJS.Timeout;
    let closeDrawerTimer: NodeJS.Timeout;

    const runStep = (rowIndex: number) => {
      // 1. Move cursor directly to the center of the target row
      setTargetedRowIndex(rowIndex);
      setSelectedCaseId(null);
      setHighlightedRowIndex(null);
      setCursorVisible(true);

      const targetCoords = getRowCoordinates(rowIndex);
      setCursorCoords(targetCoords);

      // 2. Once cursor arrives at row (650ms), click the row!
      clickTimer = setTimeout(() => {
        setIsClicking(true);
        setHighlightedRowIndex(rowIndex);

        // 3. Open dossier with exact data of that clicked row
        openTimer = setTimeout(() => {
          setIsClicking(false);
          setSelectedCaseId(cases[rowIndex].id);

          // 4. Leave dossier open so viewer reads with cursor naturally resting in card
          // After 2.8s reading time, cursor smoothly glides directly to the Close (X) button
          moveToCloseTimer = setTimeout(() => {
            const closeCoords = getCloseBtnCoordinates();

            // Smooth glide directly onto the X button
            setCursorCoords(closeCoords);

            // 5. Once cursor arrives at Close (X) button (550ms), click it!
            clickCloseTimer = setTimeout(() => {
              setIsClicking(true);

              // 6. Close the dossier drawer!
              closeDrawerTimer = setTimeout(() => {
                setIsClicking(false);
                setSelectedCaseId(null);
                setHighlightedRowIndex(null);

                // 7. Move to next row in sequence (0 -> 1 -> ... -> length - 1 -> 0)
                const nextRow = (rowIndex + 1) % cases.length;
                moveTimer = setTimeout(() => {
                  runStep(nextRow);
                }, 400);
              }, 250);
            }, 550);
          }, 2800);
        }, 260);
      }, 650);
    };

    // Initial run starting at Row 0
    const initialDelay = setTimeout(() => {
      runStep(0);
    }, 400);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(moveTimer);
      clearTimeout(clickTimer);
      clearTimeout(openTimer);
      clearTimeout(moveToCloseTimer);
      clearTimeout(clickCloseTimer);
      clearTimeout(closeDrawerTimer);
    };
  }, [isPaused, cases.length]);

  const handleManualRowClick = (caseItem: CaseRecord, index: number) => {
    setIsPaused(true);
    setTargetedRowIndex(index);
    setHighlightedRowIndex(index);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setSelectedCaseId(caseItem.id);
    }, 150);

    // Auto-resume cycle after 8s of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 8000);
  };

  const activeCase = cases.find((c) => c.id === selectedCaseId);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-slate-100 px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white shrink-0 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1 sm:gap-1.5 text-slate-500 font-medium text-[10.5px] sm:text-xs min-w-0">
          <Briefcase className="size-3 sm:size-3.5 text-[#B48652] shrink-0" />
          <span className="text-[#17324D] font-bold whitespace-nowrap sm:hidden">Case Workspace</span>
          <span className="text-[#17324D] font-bold truncate hidden sm:inline">Client &amp; Case Management Workspace</span>
          <ChevronRight className="size-3 text-slate-400 hidden sm:block shrink-0" />
          <span className="text-slate-400 text-[11px] hidden sm:inline shrink-0">Case Records</span>
        </div>
        <span className="text-[9px] sm:text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 sm:px-2 py-0.5 rounded font-mono font-medium shrink-0 whitespace-nowrap">
          Live Directory
        </span>
      </div>

      {/* 4 Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
        {[
          { label: "Total Clients", val: "142", sub: "+8 this month" },
          { label: "Active Cases", val: "86", sub: "Court linked" },
          { label: "Pending Cases", val: "24", sub: "Registry scrutiny" },
          { label: "Closed Cases", val: "32", sub: "Archived" },
        ].map((m, i) => (
          <div key={i} className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 block">{m.label}</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base sm:text-lg font-serif font-bold text-[#17324D]">{m.val}</span>
              <span className="text-[9px] text-slate-500 hidden sm:inline">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Case Table with Interactive Mouse Cursor Animation */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <div className="px-3 sm:px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 text-[9px] sm:text-[9.5px] text-slate-500 font-semibold flex items-center justify-between gap-2 shrink-0">
          <span className="whitespace-nowrap">RECENT CASE RECORDS ({cases.length})</span>
          <span className="text-[#B48652] flex items-center gap-1 font-mono min-w-0">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="truncate">Auto-previewing</span>
          </span>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-hidden relative">
          <table className="w-full table-fixed text-left text-[10px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[9px] font-semibold text-slate-400 uppercase tracking-wider h-6">
                <th className="py-1 px-2.5 sm:px-3 w-[72%] sm:w-[34%]">CLIENT &amp; CASE NO.</th>
                <th className="py-1 px-2.5 w-[22%] hidden sm:table-cell">COURT FORUM</th>
                <th className="py-1 px-2.5 w-[22%] hidden sm:table-cell">ASSIGNED ADVOCATE</th>
                <th className="py-1 px-2 w-[11%] hidden sm:table-cell">STATUS</th>
                <th className="py-1 px-2.5 sm:px-3 w-[28%] sm:w-[11%] text-right">PRIORITY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 relative">
              {cases.map((c, index) => {
                const isSelected = highlightedRowIndex === index;
                return (
                  <tr
                    key={c.id}
                    ref={(el) => {
                      rowRefs.current[index] = el;
                    }}
                    onClick={() => handleManualRowClick(c, index)}
                    className={cn(
                      "transition-colors duration-250 cursor-pointer select-none group",
                      isSelected
                        ? "bg-amber-100/90 font-medium shadow-xs"
                        : "hover:bg-amber-50/70"
                    )}
                  >
                    <td className="py-1.5 px-2.5 sm:px-3">
                      <span className="font-semibold text-slate-900 block group-hover:text-[#17324D] leading-tight truncate">
                        {c.client}
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                        <span className="text-[9px] text-slate-500 font-mono truncate">{c.caseNum}</span>
                        <span className="sm:hidden text-[8.5px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 font-medium whitespace-nowrap shrink-0">
                          {c.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-600 text-[9.5px] truncate whitespace-nowrap hidden sm:table-cell">{c.court}</td>
                    <td className="py-1.5 px-2.5 text-slate-700 font-medium text-[9.5px] truncate whitespace-nowrap hidden sm:table-cell">{c.advocate}</td>
                    <td className="py-1.5 px-2 hidden sm:table-cell">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium whitespace-nowrap inline-block max-w-full truncate align-middle">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-1.5 px-2.5 sm:px-3 text-right">
                      <span className={cn("text-[8.5px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase whitespace-nowrap inline-block", c.priorityColor)}>
                        {c.priority}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Bottom Status Footer */}
        <div className="border-t border-slate-100 px-3 sm:px-3.5 py-1.5 bg-slate-50/60 shrink-0 flex items-center justify-between gap-2 text-[9.5px] sm:text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5 min-w-0">
            <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">{cases.length} active litigation records</span>
          </span>
          <span className="text-[#B48652] font-mono text-[9px] sm:text-[9.5px] shrink-0 whitespace-nowrap">Docket Sync</span>
        </div>
      </div>

      {/* Floating Animated Virtual Mouse Pointer */}
      {cursorVisible && (
        <motion.div
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute top-0 left-0 pointer-events-none z-50 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          style={{ transform: "translate(-2px, -2px)" }}
        >
          {isClicking && (
            <motion.span
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400"
            />
          )}
          <motion.div
            animate={{ scale: isClicking ? 0.8 : 1 }}
            transition={{ duration: 0.12 }}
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
        </motion.div>
      )}

      {/* Interactive Detail Modal Drawer with NO empty white space */}
      <AnimatePresence>
        {activeCase && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="absolute inset-x-2.5 sm:inset-x-3 bottom-3 top-12 sm:top-14 bg-white rounded-xl border border-slate-200/95 shadow-2xl p-2.5 sm:p-3.5 text-left z-40 flex flex-col justify-between gap-1.5 sm:gap-2 overflow-y-auto"
          >
            {/* Dossier Header */}
            <div>
              <div className="flex items-start sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-[10.5px] sm:text-xs font-bold text-[#17324D] uppercase tracking-wider font-mono sm:truncate">
                    Case Dossier · {activeCase.caseNum}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/80 font-mono shrink-0">
                    Privileged
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={() => {
                    setSelectedCaseId(null);
                    setHighlightedRowIndex(null);
                  }}
                  className="size-7 shrink-0 rounded-md flex items-center justify-center hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200/70"
                  title="Close dossier"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Title & Forum */}
              <div className="pt-2">
                <h4 className="font-serif text-base font-normal text-slate-900 leading-tight">
                  {activeCase.client}
                </h4>
                <p className="text-[10.5px] text-slate-500 font-mono mt-0.5">
                  Forum: {activeCase.court} · Case ID: {activeCase.id}
                </p>
              </div>

              {/* 4 Information Parameter Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-1.5 sm:gap-2 text-xs pt-1.5 sm:pt-2.5">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Lead Advocate</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block sm:truncate">{activeCase.advocate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Current Stage</span>
                  <span className="font-semibold text-blue-700 text-[10.5px] block sm:truncate">{activeCase.stage}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Next Court Date</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block sm:truncate">{activeCase.nextDate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Filings Bound</span>
                  <span className="font-semibold text-emerald-700 text-[10.5px] block sm:truncate">{activeCase.filings}</span>
                </div>
              </div>

              {/* Procedural Milestone Note */}
              <div className="p-2 sm:p-2.5 mt-1.5 sm:mt-2 rounded-lg bg-[#FAF8F5] border border-amber-200/70 text-[9.5px] sm:text-[10.5px] text-slate-700 leading-snug sm:leading-relaxed">
                <strong className="text-slate-900 block mb-0.5 text-[9.5px] sm:text-[10px] uppercase font-semibold text-[#B48652]">
                  Procedural Milestone Note:
                </strong>
                {activeCase.proceduralNote}
              </div>

              {/* Two Detail Boxes: Recent Orders & Next Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 pt-1.5 sm:pt-2 text-[10px] sm:text-[10.5px]">
                <div className="p-1.5 sm:p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-500">
                    <span>Recent Judicial Order</span>
                    <span className="text-emerald-700 font-semibold">Verified</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[9.5px] sm:text-[10px]">
                    {activeCase.recentOrder}
                  </p>
                </div>

                <div className="p-1.5 sm:p-2.5 rounded-lg bg-blue-50/50 border border-blue-200/70 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-blue-900">
                    <span>Assigned Action Item</span>
                    <span className="text-blue-700 font-semibold">Urgent</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[9.5px] sm:text-[10px]">
                    {activeCase.nextAction}
                  </p>
                </div>
              </div>

              {/* Matter Taxonomy & Privilege Strip (Completely eliminates any white space) */}
              <div className="p-2 mt-2 rounded-lg bg-slate-50/90 border border-slate-200/80 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 text-[10px] text-slate-600">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                  <span className="font-semibold text-slate-800 shrink-0">Case Taxonomy:</span>
                  <span className="text-slate-500 font-mono sm:truncate">Commercial &gt; Infrastructure &gt; Section 9 Injunction</span>
                </div>
                <span className="shrink-0 font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70 text-[9px] font-mono">
                  Ethical Wall Active
                </span>
              </div>
            </div>

            {/* Dossier Footer */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shrink-0 mt-1">
              <span className="text-[11px] text-slate-500 font-mono truncate">
                Assigned Counsel: {activeCase.counsel}
              </span>
              <button
                onClick={() => {
                  setSelectedCaseId(null);
                  setHighlightedRowIndex(null);
                }}
                className="w-full sm:w-auto whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-md bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold cursor-pointer shadow-2xs transition-colors"
              >
                Back to Case List
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 02: HEARING UPDATES
   ═════════════════════════════════════════════════════════════ */
function HearingUpdatesDashboard() {
  const [selectedHearingId, setSelectedHearingId] = useState<string | null>(null);
  const [targetedRowIndex, setTargetedRowIndex] = useState<number>(0);
  const [highlightedRowIndex, setHighlightedRowIndex] = useState<number | null>(null);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 190, y: 155 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  interface HearingRecord {
    id: string;
    caseNum: string;
    parties: string;
    court: string;
    hall: string;
    time: string;
    advocate: string;
    status: string;
    statusColor: string;
    stage: string;
    filings: string;
    milestones: string;
    note: string;
    benchOrder: string;
    nextAction: string;
  }

  const hearings: HearingRecord[] = [
    {
      id: "H-01",
      caseNum: "MP(C) 1042/2026",
      parties: "Aarav Infrastructure Ltd.",
      court: "Karnataka High Court",
      hall: "Hall 4 · Commercial Bench",
      time: "30 Oct 2026",
      advocate: "Adv. Priya Sharma",
      status: "Active Litigation",
      statusColor: "bg-blue-50 text-blue-800 border-blue-200",
      stage: "Admission & Stay Hearing",
      filings: "14 Documents Filed",
      milestones: "3 of 5 Milestones Complete",
      note: "Ad-interim stay on bank guarantee invocation granted till next listing date. Counter-affidavit and objection compilation synchronized under certified CNR record.",
      benchOrder: "Interim Stay Order transcript uploaded by High Court Registry (Certified Copy bound)",
      nextAction: "File consolidated convenience compilation with Section 9 stay precedents by 4:00 PM",
    },
    {
      id: "H-02",
      caseNum: "Arb. Pet. 88/2026",
      parties: "Vindhya Energy Corporation",
      court: "Arbitral Tribunal",
      hall: "Tribunal A · Justice Rao",
      time: "28 Nov 2026",
      advocate: "Adv. Rajeshwar Sharma",
      status: "Evidence Stage",
      statusColor: "bg-amber-50 text-amber-800 border-amber-200",
      stage: "Witness Cross-Examination",
      filings: "08 Exhibits Indexed",
      milestones: "2 of 4 Milestones Complete",
      note: "Section 34 technical expert cross-examination underway. Pleadings, Section 31 dispute ledger, and 8 evidentiary exhibits bound in chamber workspace.",
      benchOrder: "Procedural Order #12: Technical cross-examination timetable confirmed for 28 Nov",
      nextAction: "Brief Senior Advocate on engineering defect ledger and prepare witness cross notes",
    },
    {
      id: "H-03",
      caseNum: "CS(COMM) 512/2026",
      parties: "Deccan Retail Enterprises",
      court: "Delhi High Court",
      hall: "Court Hall 3 · Commercial Division",
      time: "02 Dec 2026",
      advocate: "Adv. Vikramaditya Roy",
      status: "Pleadings Complete",
      statusColor: "bg-slate-100 text-slate-800 border-slate-300",
      stage: "Final Arguments on Relief",
      filings: "22 Documents Filed",
      milestones: "4 of 5 Milestones Complete",
      note: "Notice of motion issued and advance rejoinder served. Commercial division bench scheduled for final oral arguments on patent infringement.",
      benchOrder: "Formal notice issued; interim protection maintained pending disposal of arguments",
      nextAction: "Tender 3 sets of indexed precedent books with High Court commercial rulings",
    },
    {
      id: "H-04",
      caseNum: "CP(IB) 119/2026",
      parties: "Monarch Aviation Services",
      court: "NCLT Principal Bench",
      hall: "Court Hall 2 · Hon'ble Member (J)",
      time: "05 Dec 2026",
      advocate: "Adv. Kabir Sen",
      status: "Notice Issued",
      statusColor: "bg-amber-50 text-amber-800 border-amber-200",
      stage: "Section 9 Scrutiny Window",
      filings: "06 Documents Filed",
      milestones: "1 of 4 Milestones Complete",
      note: "Pre-existing operational dispute documentation and reconciliation certificates annexed for corporate debtor defence against insolvency admission.",
      benchOrder: "Notice returnable in 10 days; corporate debtor granted time to place reply on record",
      nextAction: "File sworn reply affidavit proving pre-existing dispute under Section 8(2)(a)",
    },
    {
      id: "H-05",
      caseNum: "SLP(C) 18421/2026",
      parties: "Sahyadri Commercial Assets",
      court: "Supreme Court of India",
      hall: "Court Hall 1 · Hon'ble Chief Justice",
      time: "08 Dec 2026",
      advocate: "Sr. Adv. Rajeshwar Sharma",
      status: "Admitted",
      statusColor: "bg-blue-50 text-blue-800 border-blue-200",
      stage: "Constitutional Bench Disposal",
      filings: "18 Documents Filed",
      milestones: "4 of 5 Milestones Complete",
      note: "Special Leave Petition tagged with lead constitutional question. Convenience compilation with Supreme Court Cases (SCC) citations bound for oral advocacy.",
      benchOrder: "Notice issued on stay application; record of proceedings tagged with lead appeal",
      nextAction: "Bind 3 sets of indexed precedent books with SCC headnotes for Chief Justice bench",
    },
    {
      id: "H-06",
      caseNum: "FA 244/2026",
      parties: "Kaveri Consumer Goods Ltd.",
      court: "Bombay High Court",
      hall: "Court Hall 6 · Appellate Division",
      time: "12 Dec 2026",
      advocate: "Adv. Meenakshi Sundaram",
      status: "Admitted",
      statusColor: "bg-slate-100 text-slate-800 border-slate-300",
      stage: "Paper Book Examination",
      filings: "16 Documents Filed",
      milestones: "3 of 5 Milestones Complete",
      note: "First appeal admitted against single bench commercial order. Compilation of lower court documentary exhibits underway for paper book binding.",
      benchOrder: "Appellate division directed preparation of certified trial court evidence record",
      nextAction: "Inspect registry paper book proofs and verify certified copies of exhibit ledger",
    },
    {
      id: "H-07",
      caseNum: "OMP(I) 642/2026",
      parties: "Navaratna Engineering & EPC",
      court: "Delhi High Court",
      hall: "Court Hall 8 · Arbitration Bench",
      time: "16 Dec 2026",
      advocate: "Adv. Ananya Roy",
      status: "Active Litigation",
      statusColor: "bg-blue-50 text-blue-800 border-blue-200",
      stage: "Section 9 Injunction Relief",
      filings: "28 Documents Filed",
      milestones: "2 of 4 Milestones Complete",
      note: "Petition challenging arbitral award on grounds of patent illegality. Complete arbitral record and tribunal transcripts indexed under High Court filing.",
      benchOrder: "Notice issued to respondent; statutory deposit of arbitral sum verified by Registry",
      nextAction: "Draft concise list of dates with cross-references to arbitrator record pages",
    },
  ];

  // Helper function to calculate exact pixel center of a hearing row relative to container
  const getRowCoordinates = (index: number) => {
    const rowEl = rowRefs.current[index];
    const containerEl = containerRef.current;
    if (rowEl && containerEl) {
      const rowRect = rowEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(rowRect.left - containerRect.left + rowRect.width * 0.32),
        y: Math.round(rowRect.top - containerRect.top + rowRect.height / 2),
      };
    }
    return { x: 190, y: 155 + index * 36 };
  };

  // Helper function to calculate exact pixel center of the close button
  const getCloseBtnCoordinates = () => {
    const btnEl = closeBtnRef.current;
    const containerEl = containerRef.current;
    if (btnEl && containerEl) {
      const btnRect = btnEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(btnRect.left - containerRect.left + btnRect.width / 2),
        y: Math.round(btnRect.top - containerRect.top + btnRect.height / 2),
      };
    }
    if (containerEl) {
      return { x: containerEl.clientWidth - 28, y: 72 };
    }
    return { x: 480, y: 72 };
  };

  // Continuous animation cycle: Glides directly onto row, clicks to open dossier,
  // rests on the card so viewer can read, then glides to Close (X) button, clicks to close, and repeats for next row!
  useEffect(() => {
    if (isPaused) return;

    let moveTimer: NodeJS.Timeout;
    let clickTimer: NodeJS.Timeout;
    let openTimer: NodeJS.Timeout;
    let moveToCloseTimer: NodeJS.Timeout;
    let clickCloseTimer: NodeJS.Timeout;
    let closeDrawerTimer: NodeJS.Timeout;

    const runStep = (rowIndex: number) => {
      // 1. Move cursor directly to center of the target row
      setTargetedRowIndex(rowIndex);
      setSelectedHearingId(null);
      setHighlightedRowIndex(null);
      setCursorVisible(true);

      const targetCoords = getRowCoordinates(rowIndex);
      setCursorCoords(targetCoords);

      // 2. Once cursor arrives at row (650ms), click the row!
      clickTimer = setTimeout(() => {
        setIsClicking(true);
        setHighlightedRowIndex(rowIndex);

        // 3. Open dossier with exact data of that clicked row
        openTimer = setTimeout(() => {
          setIsClicking(false);
          setSelectedHearingId(hearings[rowIndex].id);

          // 4. Cursor rests on the dossier so viewer reads (matching video!)
          // After 2.8s reading time, cursor smoothly glides directly to Close (X) button
          moveToCloseTimer = setTimeout(() => {
            const closeCoords = getCloseBtnCoordinates();

            // Smooth glide directly onto the X button
            setCursorCoords(closeCoords);

            // 5. Once cursor arrives at Close (X) button (550ms), click it!
            clickCloseTimer = setTimeout(() => {
              setIsClicking(true);

              // 6. Close the dossier drawer!
              closeDrawerTimer = setTimeout(() => {
                setIsClicking(false);
                setSelectedHearingId(null);
                setHighlightedRowIndex(null);

                // 7. Move to next row in sequence (0 -> 1 -> 2 -> ... -> 6 -> 0)
                const nextRow = (rowIndex + 1) % hearings.length;
                moveTimer = setTimeout(() => {
                  runStep(nextRow);
                }, 400);
              }, 250);
            }, 550);
          }, 2800);
        }, 260);
      }, 650);
    };

    // Initial run starting at Row 0
    const initialDelay = setTimeout(() => {
      runStep(0);
    }, 450);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(moveTimer);
      clearTimeout(clickTimer);
      clearTimeout(openTimer);
      clearTimeout(moveToCloseTimer);
      clearTimeout(clickCloseTimer);
      clearTimeout(closeDrawerTimer);
    };
  }, [isPaused, hearings.length]);

  const handleManualRowClick = (hearingItem: HearingRecord, index: number) => {
    setIsPaused(true);
    setTargetedRowIndex(index);
    setHighlightedRowIndex(index);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setSelectedHearingId(hearingItem.id);
    }, 150);

    // Auto-resume cycle after 8s of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 8000);
  };

  const activeHearing = hearings.find((h) => h.id === selectedHearingId);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs min-w-0">
          <Calendar className="size-3.5 text-[#B48652] shrink-0" />
          <span className="text-[#17324D] font-bold truncate">Judicial Hearing Schedule &amp; Cause Lists</span>
          <ChevronRight className="size-3 text-slate-400 hidden sm:block shrink-0" />
          <span className="text-slate-400 text-[11px] hidden sm:inline shrink-0">Court Appearances</span>
        </div>
        <span className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-medium shrink-0">
          Daily Board Synced
        </span>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
        {[
          { label: "Upcoming Hearings", val: "18", sub: "Next 14 days" },
          { label: "Hearings Today", val: "04", sub: "In 3 courts" },
          { label: "Completed", val: "42", sub: "Orders drafted" },
          { label: "Rescheduled", val: "03", sub: "Pass-over logged" },
        ].map((m, i) => (
          <div key={i} className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 block">{m.label}</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base sm:text-lg font-serif font-bold text-[#17324D]">{m.val}</span>
              <span className="text-[9px] text-slate-500 hidden sm:inline">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Date Strip & Hearing Table */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <div className="px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 text-[9.5px] text-slate-500 font-semibold flex items-center justify-between shrink-0">
          <span>COURT CAUSE LIST SCHEDULE ({hearings.length})</span>
          <span className="text-[#B48652] flex items-center gap-1 font-mono">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Auto-previewing all {hearings.length} court hearings
          </span>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-hidden relative">
          <table className="w-full table-fixed text-left text-[10px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[9px] font-semibold text-slate-400 uppercase tracking-wider h-6">
                <th className="py-1 px-3 w-[44%] sm:w-[36%]">CASE &amp; COURT BENCH</th>
                <th className="py-1 px-2.5 w-[28%] sm:w-[23%]">DATE &amp; TIME</th>
                <th className="py-1 px-2.5 w-[21%] hidden sm:table-cell">ASSIGNED ADVOCATE</th>
                <th className="py-1 px-3 w-[28%] sm:w-[20%] text-right">HEARING STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 relative">
              {hearings.map((h, index) => {
                const isSelected = highlightedRowIndex === index;
                return (
                  <tr
                    key={h.id}
                    ref={(el) => {
                      rowRefs.current[index] = el;
                    }}
                    onClick={() => handleManualRowClick(h, index)}
                    className={cn(
                      "transition-colors duration-250 cursor-pointer select-none group",
                      isSelected
                        ? "bg-amber-100/90 font-medium shadow-xs"
                        : "hover:bg-amber-50/70"
                    )}
                  >
                    <td className="py-1.5 px-3">
                      <span className="font-semibold text-slate-900 block group-hover:text-[#17324D] leading-tight truncate">
                        {h.parties}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono block truncate">
                        {h.caseNum} · {h.hall}
                      </span>
                    </td>
                    <td className="py-1.5 px-2.5 whitespace-nowrap">
                      <span className="font-semibold text-slate-800 text-[9.5px] block truncate whitespace-nowrap">{h.time}</span>
                      <span className="text-[9px] text-slate-400 font-mono block truncate whitespace-nowrap">{h.court}</span>
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-700 font-medium text-[9.5px] truncate whitespace-nowrap hidden sm:table-cell">{h.advocate}</td>
                    <td className="py-1.5 px-3 text-right whitespace-nowrap">
                      <span className={cn("text-[8.5px] font-bold px-2 py-0.5 rounded border uppercase font-mono whitespace-nowrap inline-block", h.statusColor)}>
                        {h.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Bottom Status Footer */}
        <div className="border-t border-slate-100 px-3.5 py-1.5 bg-slate-50/60 shrink-0 flex items-center justify-between text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Showing {hearings.length} court appearances scheduled
          </span>
          <span className="text-[#B48652] font-mono text-[9.5px]">Daily Cause List Live Synced</span>
        </div>
      </div>

      {/* Floating Animated Virtual Mouse Pointer */}
      {cursorVisible && (
        <motion.div
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute top-0 left-0 pointer-events-none z-50 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          style={{ transform: "translate(-2px, -2px)" }}
        >
          {isClicking && (
            <motion.span
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400"
            />
          )}

          {/* SVG Mouse Cursor */}
          <svg
            className="w-5 h-5 text-slate-900 filter drop-shadow"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="white"
            strokeWidth="1.5"
          >
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z" />
          </svg>
        </motion.div>
      )}

      {/* Interactive Detail Modal Drawer with Zero White Space & Exact Video Aesthetic */}
      <AnimatePresence>
        {activeHearing && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="absolute inset-x-2.5 sm:inset-x-3 bottom-3 top-12 sm:top-14 bg-white rounded-xl border border-slate-200/95 shadow-2xl p-2.5 sm:p-3.5 text-left z-40 flex flex-col justify-between gap-1.5 sm:gap-2 overflow-y-auto"
          >
            <div>
              {/* Header */}
              <div className="flex items-start sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-[10.5px] sm:text-xs font-bold text-[#17324D] uppercase tracking-wider font-mono sm:truncate">
                    Case Dossier · {activeHearing.caseNum}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/80 font-mono shrink-0">
                    Privileged
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={() => {
                    setSelectedHearingId(null);
                    setHighlightedRowIndex(null);
                  }}
                  className="size-7 shrink-0 rounded-md flex items-center justify-center hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200/70"
                  title="Close dossier"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Title & Forum */}
              <div className="pt-2">
                <h4 className="font-serif text-base font-normal text-slate-900 leading-tight">
                  {activeHearing.parties}
                </h4>
                <p className="text-[10.5px] text-slate-500 font-mono mt-0.5">
                  Forum: {activeHearing.court} · Case ID: {activeHearing.id}
                </p>
              </div>

              {/* 4 Information Parameter Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-1.5 sm:gap-2 text-xs pt-1.5 sm:pt-2.5">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Lead Advocate</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block sm:truncate">{activeHearing.advocate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Current Stage</span>
                  <span className="font-semibold text-blue-700 text-[10.5px] block sm:truncate">{activeHearing.stage}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Next Court Date</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block sm:truncate">{activeHearing.time} · {activeHearing.hall}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Filings Bound</span>
                  <span className="font-semibold text-emerald-700 text-[10.5px] block sm:truncate">{activeHearing.filings}</span>
                </div>
              </div>

              {/* Procedural Milestone Note */}
              <div className="p-2 sm:p-2.5 mt-1.5 sm:mt-2 rounded-lg bg-[#FAF8F5] border border-amber-200/70 text-[9.5px] sm:text-[10.5px] text-slate-700 leading-snug sm:leading-relaxed">
                <strong className="text-slate-900 block mb-0.5 text-[9.5px] sm:text-[10px] uppercase font-semibold text-[#B48652]">
                  Procedural Milestone Note:
                </strong>
                {activeHearing.note}
              </div>

              {/* Two Detail Boxes: Recent Judicial Order & Assigned Action Item */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 pt-1.5 sm:pt-2 text-[10px] sm:text-[10.5px]">
                <div className="p-1.5 sm:p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-500">
                    <span>Recent Judicial Order</span>
                    <span className="text-emerald-700 font-semibold">Verified</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[9.5px] sm:text-[10px]">
                    {activeHearing.benchOrder}
                  </p>
                </div>

                <div className="p-1.5 sm:p-2.5 rounded-lg bg-blue-50/50 border border-blue-200/70 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-blue-900">
                    <span>Assigned Action Item</span>
                    <span className="text-blue-700 font-semibold">Urgent</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[9.5px] sm:text-[10px]">
                    {activeHearing.nextAction}
                  </p>
                </div>
              </div>

              {/* Matter Taxonomy & Privilege Strip */}
              <div className="p-2 mt-2 rounded-lg bg-slate-50/90 border border-slate-200/80 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 text-[10px] text-slate-600">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                  <span className="font-semibold text-slate-800 shrink-0">Case Taxonomy:</span>
                  <span className="text-slate-500 font-mono sm:truncate">Judicial Hearings &gt; Daily Cause List Sync &gt; Bench Docket</span>
                </div>
                <span className="shrink-0 font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70 text-[9px] font-mono">
                  Daily Board Synced
                </span>
              </div>
            </div>

            {/* Dossier Footer */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shrink-0 mt-1">
              <span className="text-[11px] text-slate-500 font-mono truncate">
                Assigned Advocate: {activeHearing.advocate}
              </span>
              <button
                onClick={() => {
                  setSelectedHearingId(null);
                  setHighlightedRowIndex(null);
                }}
                className="w-full sm:w-auto whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-md bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold cursor-pointer shadow-2xs transition-colors"
              >
                Back to Case List
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 03: DOCUMENT OCR & MANAGEMENT
   Upload handwritten/scanned paper document (Kannada) ->
   Click translate -> Side-by-side Dual View (Original on Left, Translated on Right)
   ═════════════════════════════════════════════════════════════ */
export function DocumentOcrDashboard() {
  const [viewMode, setViewMode] = useState<"upload" | "processing" | "result">("upload");
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 260, y: 280 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const translateBtnRef = useRef<HTMLButtonElement | null>(null);
  const resetBtnRef = useRef<HTMLButtonElement | null>(null);

  // Helper to get coordinates of the Translate button
  const getTranslateBtnCoords = () => {
    const btnEl = translateBtnRef.current;
    const containerEl = containerRef.current;
    if (btnEl && containerEl) {
      const btnRect = btnEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(btnRect.left - containerRect.left + btnRect.width / 2),
        y: Math.round(btnRect.top - containerRect.top + btnRect.height / 2),
      };
    }
    return { x: 260, y: 350 };
  };

  // Helper to get coordinates of the Reset / Translate Another button
  const getResetBtnCoords = () => {
    const btnEl = resetBtnRef.current;
    const containerEl = containerRef.current;
    if (btnEl && containerEl) {
      const btnRect = btnEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(btnRect.left - containerRect.left + btnRect.width / 2),
        y: Math.round(btnRect.top - containerRect.top + btnRect.height / 2),
      };
    }
    return { x: 440, y: 460 };
  };

  // Continuous animation cycle:
  // Starts on Upload view -> Glides directly to "Translate & Extract" -> Clicks (ripple) ->
  // Brief neural scanning state -> Reveals Side-by-Side Dual View (Kannada Original Left, English Translated Right) ->
  // Rests for 4.8s reading time -> Glides to "Translate Another Document" -> Clicks -> Returns to Upload!
  useEffect(() => {
    if (isPaused) return;

    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;
    let timer3: NodeJS.Timeout;
    let timer4: NodeJS.Timeout;
    let timer5: NodeJS.Timeout;
    let timer6: NodeJS.Timeout;

    const runCycle = () => {
      // 1. Start in Upload view
      setViewMode("upload");
      setCursorVisible(true);
      setCursorCoords({ x: 260, y: 220 });

      // 2. Glide cursor to the "Translate & Extract with Legal OCR" button
      timer1 = setTimeout(() => {
        const btnCoords = getTranslateBtnCoords();
        setCursorCoords(btnCoords);

        // 3. Click the Translate button!
        timer2 = setTimeout(() => {
          setIsClicking(true);

          // 4. Trigger scanning / processing
          timer3 = setTimeout(() => {
            setIsClicking(false);
            setViewMode("processing");

            // 5. Reveal Side-by-Side Dual View (Kannada Original on Left, Certified Translation on Right)
            timer4 = setTimeout(() => {
              setViewMode("result");
              setCursorCoords({ x: 380, y: 250 });

              // 6. Viewer reads both original and translated text for 4.8 seconds
              // Then cursor glides to "Translate Another Document" button
              timer5 = setTimeout(() => {
                const resetCoords = getResetBtnCoords();
                setCursorCoords(resetCoords);

                // 7. Click Reset button to return to upload screen
                timer6 = setTimeout(() => {
                  setIsClicking(true);
                  setTimeout(() => {
                    setIsClicking(false);
                    runCycle();
                  }, 250);
                }, 550);
              }, 4800);
            }, 750);
          }, 250);
        }, 650);
      }, 550);
    };

    const initialDelay = setTimeout(() => {
      runCycle();
    }, 450);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
    };
  }, [isPaused]);

  const handleManualTranslate = () => {
    setIsPaused(true);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setViewMode("processing");
      setTimeout(() => {
        setViewMode("result");
      }, 650);
    }, 200);

    // Auto-resume after 10s of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 10000);
  };

  const handleManualReset = () => {
    setIsPaused(true);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setViewMode("upload");
    }, 200);

    // Auto-resume after 10s of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 10000);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-slate-100 px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white shrink-0 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-[11px] sm:text-xs min-w-0">
          <FileText className="size-3.5 text-[#B48652] shrink-0" />
          <span className="text-[#17324D] font-bold truncate sm:hidden">Document OCR &amp; Translation</span>
          <span className="text-[#17324D] font-bold truncate hidden sm:inline">Document OCR &amp; Vernacular Translation Workspace</span>
          <ChevronRight className="size-3 text-slate-400 hidden sm:block shrink-0" />
          <span className="text-slate-400 text-[11px] hidden sm:inline shrink-0">Bilingual Kannada (ಕನ್ನಡ) → English (EN)</span>
        </div>
        <span className="text-[9px] sm:text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 sm:px-2 py-0.5 rounded font-mono font-medium shrink-0 whitespace-nowrap">
          99.8% Synced
        </span>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 p-2 sm:p-2.5 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
        {[
          { label: "Total Processed", val: "1,280", sub: "Indexed" },
          { label: "Vernacular Accuracy", val: "99.8%", sub: "Verified" },
          { label: "Kannada Dialects", val: "14 Mapped", sub: "State-wide" },
          { label: "Court Certified", val: "100%", sub: "BNSS Compliant" },
        ].map((m, i) => (
          <div key={i} className="p-1.5 sm:p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[8.5px] sm:text-[9px] uppercase font-bold text-slate-400 block truncate">{m.label}</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-sm sm:text-lg font-serif font-bold text-[#17324D]">{m.val}</span>
              <span className="text-[9px] text-slate-500 hidden sm:inline">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Interactive Stage: Upload View vs Processing vs Side-by-Side Dual View */}
      <div className="flex-1 min-h-0 overflow-y-auto sm:overflow-hidden relative p-2.5 sm:p-3 flex flex-col justify-between">
        {viewMode === "upload" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="min-h-full border-2 border-dashed border-[#B48652]/40 rounded-xl bg-[#FAF9F5]/70 p-2.5 sm:p-5 flex flex-col items-center justify-between gap-2 sm:gap-3 text-center select-none"
          >
            <div className="space-y-1">
              <div className="size-7 sm:size-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-[#B48652]">
                <Upload className="size-4 sm:size-5" />
              </div>
              <h4 className="font-serif text-xs sm:text-base font-bold text-slate-900 pt-0.5 sm:pt-1 leading-tight">
                Upload Handwritten or Scanned Legal Record
              </h4>
              <p className="text-[10.5px] sm:text-[11px] text-slate-500 max-w-sm mx-auto leading-snug line-clamp-2 sm:line-clamp-none">
                Supports scanned paper deeds, land mahazar records, handwritten depositions, and vernacular Kannada court exhibits.
              </p>
            </div>

            {/* Uploaded File Card (Sample Kannada Document) */}
            <div className="w-full max-w-md p-2 sm:p-3 rounded-lg bg-white border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-left">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
                <div className="size-7 sm:size-8 rounded bg-amber-100/70 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
                  <FileText className="size-3.5 sm:size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-semibold text-[11px] sm:text-xs text-slate-900 block truncate">
                    Karnataka_Land_Revenue_Mahajar_1984.jpg
                  </span>
                  <span className="text-[9px] sm:text-[9.5px] text-slate-500 font-mono block truncate">
                    1984 Spot Inspection Mahazar · Kannada Script (ಕನ್ನಡ) · 2.4 MB
                  </span>
                </div>
              </div>
              <span className="text-[8.5px] sm:text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0 font-medium whitespace-nowrap self-start sm:self-center">
                Kannada Detected
              </span>
            </div>

            {/* Translate Call to Action Button */}
            <div className="pt-0.5 sm:pt-2 w-full sm:w-auto flex flex-col items-center">
              <button
                ref={translateBtnRef}
                onClick={handleManualTranslate}
                className="w-full sm:w-auto px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#17324D] hover:bg-[#102438] text-white text-[10.5px] sm:text-xs font-semibold cursor-pointer shadow-md transition-all flex items-center justify-center gap-1.5 sm:gap-2 group max-w-full"
              >
                <Sparkles className="size-3.5 text-[#B48652] shrink-0" />
                <span className="leading-snug text-center sm:truncate">Translate &amp; Extract with Legal OCR (ಕನ್ನಡ → English)</span>
                <ArrowRight className="size-3.5 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <span className="hidden sm:block text-[9.5px] text-slate-400 font-mono mt-1.5">
                Press to generate certified English legal translation
              </span>
            </div>
          </motion.div>
        )}

        {viewMode === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[220px] sm:h-full rounded-xl bg-white border border-slate-200 p-4 sm:p-6 flex flex-col items-center justify-center space-y-3 text-center"
          >
            <div className="relative size-12 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
              <RefreshCw className="size-6 animate-spin text-[#B48652]" />
            </div>
            <div className="space-y-1">
              <h5 className="font-serif text-sm font-bold text-slate-900">
                Neural Vernacular OCR Scanning in Progress...
              </h5>
              <p className="text-[11px] text-slate-500 font-mono">
                Segmenting handwritten Kannada characters · Extracting boundary coordinates · Generating certified English transcript
              </p>
            </div>
            <div className="w-full max-w-[224px] h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ width: "10%" }}
                animate={{ width: "95%" }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="h-full bg-[#17324D] rounded-full"
              />
            </div>
          </motion.div>
        )}

        {viewMode === "result" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-full sm:h-full flex flex-col justify-between sm:overflow-hidden space-y-2"
          >
            {/* Top Sub-Bar with Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-1.5 border-b border-slate-100 text-xs shrink-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="font-bold text-[#17324D] font-mono text-[10.5px] sm:text-[11px] truncate">
                  Bilingual Pair: Karnataka_Land_Revenue_Mahajar_1984
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  className="px-2 py-0.5 rounded bg-[#17324D] text-white text-[9px] font-semibold flex items-center gap-1 shadow-2xs"
                >
                  <Download className="size-2.5" /> Word File
                </button>
                <button
                  type="button"
                  className="px-2 py-0.5 rounded border border-slate-200 text-slate-700 text-[9px] font-medium hover:bg-slate-50"
                >
                  Certified PDF
                </button>
                <button
                  ref={resetBtnRef}
                  onClick={handleManualReset}
                  className="px-2 py-0.5 rounded bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-[9px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RefreshCw className="size-2.5" /> Translate Another (ಹೊಸದು)
                </button>
              </div>
            </div>

            {/* Side-by-Side Dual View: Left = Original Kannada Scanned Paper, Right = Certified Translation */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 sm:flex-1 sm:overflow-hidden gap-3 sm:gap-2.5">
              {/* Left Column: Original Scanned Paper in Kannada (ಕನ್ನಡ ಮೂಲ ದಾಖಲೆ) */}
              <div className="space-y-1 flex flex-col justify-between sm:overflow-hidden pr-0 md:pr-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] font-semibold text-slate-500 pb-0.5">
                  <span className="flex items-center gap-1 text-slate-700 font-bold">
                    <span className="size-1.5 rounded-full bg-amber-500 shrink-0" />
                    Original Scanned Paper (ಕನ್ನಡ ಮೂಲ ದಾಖಲೆ)
                  </span>
                  <span className="font-mono text-[8.5px] px-1.5 py-0.2 rounded bg-amber-50 text-amber-900 border border-amber-200 shrink-0">
                    1984 Revenue Deed
                  </span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-lg bg-[#FAF6EF] border border-[#E8DEC8] font-serif text-[9px] text-stone-800 space-y-1 shadow-inner flex-1 flex flex-col justify-between sm:overflow-hidden">
                  <div>
                    <div className="text-center font-bold border-b border-[#E8DEC8] pb-0.5 text-[9px] text-stone-900 tracking-wide font-sans">
                      ಕರ್ನಾಟಕ ಸರ್ಕಾರ · ಕಂದಾಯ ಇಲಾಖೆ (ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ)
                    </div>
                    <div className="text-center font-bold text-[8.5px] text-amber-950 pt-0.5">
                      ಸ್ಥಳ ಮಹಜರು ಪತ್ರ: ಸರ್ವೇ ನಂ. 104/2 ರ ಜಮೀನು
                    </div>
                    <div className="text-[8px] text-stone-700 space-y-0.5 pt-1 font-sans">
                      <div><strong>ಪೂರ್ವಕ್ಕೆ :</strong> ರಾಮಪ್ಪ ಬಿನ್ ಮಲ್ಲಪ್ಪ ಅವರ ಜಮೀನು (ಸರ್ವೇ ನಂ. 104/1)</div>
                      <div><strong>ಪಶ್ಚಿಮಕ್ಕೆ :</strong> ಮುಖ್ಯ ಕಂದಾಯ ರಸ್ತೆ (ಪಕ್ಕಾ ಡಾಂಬರು ರಸ್ತೆ)</div>
                      <div><strong>ಉತ್ತರಕ್ಕೆ :</strong> ಸಾರ್ವಜನಿಕ ಹಳ್ಳ ಮತ್ತು ನೀರಾವರಿ ಕಾಲುವೆ</div>
                      <div><strong>ದಕ್ಷಿಣಕ್ಕೆ :</strong> ಮುನಿಯಪ್ಪ ಅವರ ಪಾಲಿನ ಕೃಷಿ ಜಮೀನು</div>
                    </div>
                    <p className="text-[8px] leading-relaxed italic text-stone-800 pt-1 border-t border-[#E8DEC8] mt-1">
                      ...ದಿನಾಂಕ 14-03-1984 ರಂದು ತಹಶೀಲ್ದಾರ್ ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ ಅವರ ಆದೇಶದಂತೆ ಸರ್ವೇ ನಂ. 104/2 ರ 2 ಎಕರೆ 14 ಗುಂಟೆ ಜಮೀನಿನ ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಲಾಯಿತು. ಸದರಿ ಸ್ವತ್ತು ಅರ್ಜಿದಾರರ ಶಾಂತಿಯುತ ಸ್ವಾಧೀನಾನುಭವದಲ್ಲಿದ್ದು, ಯಾವುದೇ ವಿವಾದ ಇರುವುದಿಲ್ಲವೆಂದು ಪಂಚರ ಸಮ್ಮುಖದಲ್ಲಿ ಈ ಮಹಜರನ್ನು ಬರೆದುಕೊಡಲಾಗಿದೆ...
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[7.5px] text-stone-500 pt-0.5 border-t border-[#E8DEC8] font-mono">
                    <span>ಮುದ್ರೆ: ತಾಲೂಕು ದಂಡಾಧಿಕಾರಿ ಕಛೇರಿ</span>
                    <span>ಗ್ರಾಮ ಲೆಕ್ಕಿಗರ ಸಹಿ (ರುಜು)</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Certified English Translation */}
              <div className="space-y-1 flex flex-col justify-between sm:overflow-hidden pt-2 md:pt-0 pl-0 md:pl-1">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] font-semibold text-slate-500 pb-0.5">
                  <span className="flex items-center gap-1 text-slate-700 font-bold">
                    <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                    Certified English Legal Translation
                  </span>
                  <span className="font-mono text-[8.5px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 shrink-0">
                    99.8% Certified Match
                  </span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 text-[9px] text-slate-700 space-y-1 font-sans flex-1 flex flex-col justify-between shadow-2xs sm:overflow-hidden">
                  <div>
                    {/* Boundaries Table in English */}
                    <div className="border border-slate-200 rounded overflow-hidden text-[8px]">
                      <table className="w-full divide-y divide-slate-100">
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-50 w-1/3">In the East</td>
                            <td className="px-1.5 py-0.5 text-slate-800">Land of Ramappa s/o Mallappa (Sy No. 104/1)</td>
                          </tr>
                          <tr>
                            <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-50">In the West</td>
                            <td className="px-1.5 py-0.5 text-slate-800">Main Revenue Road (Asphalt Metal Road)</td>
                          </tr>
                          <tr>
                            <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-50">In the North</td>
                            <td className="px-1.5 py-0.5 text-slate-800">Public Stream &amp; Irrigation Canal (Halla)</td>
                          </tr>
                          <tr>
                            <td className="px-1.5 py-0.5 font-semibold text-slate-500 bg-slate-50">In the South</td>
                            <td className="px-1.5 py-0.5 text-slate-800">Agricultural Land Portion of Muniyappa</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Certified English Excerpt */}
                    <p className="text-[8px] leading-relaxed text-slate-700 pt-1">
                      <strong>Official Deposition:</strong> On 14-03-1984, pursuant to orders of Tahsildar Bengaluru Rural, spot inspection was conducted for Survey No. 104/2 admeasuring 2 Acres 14 Guntas. The subject property is in continuous, peaceful, and lawful possession of the petitioner without any dispute, executed before panchas.
                    </p>
                  </div>

                  {/* Extracted Entities Strip */}
                  <div className="text-[7.5px] text-slate-600 pt-0.5 border-t border-slate-100 font-mono flex items-center justify-between">
                    <span className="truncate">Statute: S. 133 Karnataka Land Revenue Act</span>
                    <span className="text-emerald-700 font-semibold shrink-0">Section 63 BNSS Certified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer Status */}
            <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-500 shrink-0">
              <span className="font-mono text-emerald-800 font-medium">✓ Certified Bilingual Translation Ready</span>
              <span className="text-slate-400 font-mono text-[8.5px]">Digital Signature Bound</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Floating Animated Virtual Mouse Pointer */}
      {cursorVisible && (
        <motion.div
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute top-0 left-0 pointer-events-none z-50 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          style={{ transform: "translate(-2px, -2px)" }}
        >
          {isClicking && (
            <motion.span
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400"
            />
          )}

          {/* SVG Mouse Cursor */}
          <svg
            className="w-5 h-5 text-slate-900 filter drop-shadow"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="white"
            strokeWidth="1.5"
          >
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 04: LEGAL INTELLIGENCE & ECOURTS
   Enter CNR number in the search bar -> Fetch eCourts data -> Display Case Information
   ═════════════════════════════════════════════════════════════ */
export function LegalIntelligenceDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchStatus, setSearchStatus] = useState<"empty" | "searching" | "loaded">("empty");
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 220, y: 72 });
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchBtnRef = useRef<HTMLButtonElement | null>(null);
  const viewOrderBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement | null>(null);

  interface CaseRecord {
    cnr: string;
    court: string;
    courtBadge: string;
    caseNum: string;
    caseType: string;
    bench: string;
    petitioner: string;
    respondent: string;
    stage: string;
    lastDate: string;
    nextDate: string;
    causeListItem: string;
    causeListStatus: string;
    isLiveHearing: boolean;
    latestOrder: string;
    orderDate: string;
    orderCoram: string;
    orderSignOff: string;
    statute: string;
  }

  const sampleCases: CaseRecord[] = [
    {
      cnr: "KAR-HC-2026-0042",
      court: "High Court of Karnataka",
      courtBadge: "Bengaluru Principal Bench",
      caseNum: "WP(C) 1042/2026",
      caseType: "Writ Petition (Civil)",
      bench: "Court Hall 4 · Hon'ble Justice S. Deshmukh",
      petitioner: "Aarav Infrastructure Ltd.",
      respondent: "State of Karnataka & Anr.",
      stage: "Admission & Interim Injunction",
      lastDate: "14 Oct 2026",
      nextDate: "30 Oct 2026",
      causeListItem: "Item #12 on Supplementary Board",
      causeListStatus: "Live: Case Called in Court Hall 4",
      isLiveHearing: true,
      latestOrder:
        "Ad-interim stay on bank guarantee invocation granted till next listing date. Respondent directed to file statement of objections within 2 weeks.",
      orderDate: "14-10-2026",
      orderCoram: "Hon'ble S. Deshmukh, J.",
      orderSignOff: "Digitally Signed by Registrar (Judicial) · Karnataka High Court",
      statute: "Art. 226 Constitution of India · S. 9 Arbitration Act",
    },
    {
      cnr: "DL-HC-2026-0891",
      court: "High Court of Delhi",
      courtBadge: "Commercial Division",
      caseNum: "CS(COMM) 512/2026",
      caseType: "Commercial Suit",
      bench: "Court Hall 9 · Hon'ble Justice V. K. Rao",
      petitioner: "Deccan Retail Enterprises",
      respondent: "Union of India & Anr.",
      stage: "Final Arguments",
      lastDate: "18 Nov 2026",
      nextDate: "02 Dec 2026",
      causeListItem: "Item #14 Called — Hearing in Progress",
      causeListStatus: "Live: Oral Arguments Resumed (2:15 PM)",
      isLiveHearing: true,
      latestOrder:
        "Rejoinder accepted on record. Oral arguments commenced by Senior Counsel on public policy grounds under Section 34. List continues at 2:15 PM.",
      orderDate: "18-11-2026",
      orderCoram: "Hon'ble V. K. Rao, J.",
      orderSignOff: "Digitally Signed by Deputy Registrar · Delhi High Court",
      statute: "Section 34(2)(b)(ii) Arbitration Act · Commercial Courts Act",
    },
    {
      cnr: "MH-HC-2026-0412",
      court: "High Court of Bombay",
      courtBadge: "Original Side Division",
      caseNum: "Arb. Pet. 88/2026",
      caseType: "Arbitration Petition",
      bench: "Court Hall 12 · Hon'ble Justice M. G. Phadke",
      petitioner: "Vindhya Energy Corporation",
      respondent: "EPC Infrastructure Ltd.",
      stage: "Evidence & Deposition",
      lastDate: "04 Nov 2026",
      nextDate: "28 Nov 2026",
      causeListItem: "Item #22 Pass-Over till Afternoon Session",
      causeListStatus: "Awaiting Call: Item #22 on Board",
      isLiveHearing: false,
      latestOrder:
        "Commissioner report on technical cross-examination taken on file. Direction issued to exchange witness affidavits 48 hours prior to hearing.",
      orderDate: "04-11-2026",
      orderCoram: "Hon'ble M. G. Phadke, J.",
      orderSignOff: "Digitally Signed by Prothonotary & Senior Master · Bombay HC",
      statute: "Section 27 Arbitration Act · Order 18 Rule 4 CPC",
    },
  ];

  const currentCase = sampleCases[activeCaseIndex];

  // Helper to compute element relative coordinates inside container
  const getCoords = (el: HTMLElement | null) => {
    if (!el || !containerRef.current) return null;
    const cRect = containerRef.current.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: eRect.left - cRect.left + eRect.width / 2,
      y: eRect.top - cRect.top + eRect.height / 2,
    };
  };

  // Automated Virtual Mouse Cursor Story Sequence: Continuous infinite rotation
  useEffect(() => {
    if (isPaused) return;

    let isMounted = true;
    const timeouts: NodeJS.Timeout[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (isMounted && !isPaused) fn();
      }, ms);
      timeouts.push(id);
    };

    const runCaseCycle = (idx: number) => {
      if (!isMounted || isPaused) return;

      const targetCase = sampleCases[idx];
      setActiveCaseIndex(idx);
      setSearchStatus("empty");
      setSearchQuery("");
      setIsOrderModalOpen(false);
      setCursorVisible(true);

      // 1. Cursor glides to the Search Bar input
      schedule(() => {
        const pos = getCoords(searchInputRef.current);
        if (pos) setCursorCoords(pos);
      }, 500);

      // 2. Click into the Search input
      schedule(() => {
        setIsClicking(true);
      }, 1100);

      schedule(() => {
        setIsClicking(false);
      }, 1350);

      // 3. Typewriter animation for the CNR
      const cnr = targetCase.cnr;
      const part1 = cnr.slice(0, 4);
      const part2 = cnr.slice(0, 7);
      const part3 = cnr.slice(0, 12);
      schedule(() => setSearchQuery(part1), 1600);
      schedule(() => setSearchQuery(part2), 1850);
      schedule(() => setSearchQuery(part3), 2100);
      schedule(() => setSearchQuery(cnr), 2350);

      // 4. Cursor glides to the Search button
      schedule(() => {
        const pos = getCoords(searchBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 2750);

      // 5. Click the Search button
      schedule(() => {
        setIsClicking(true);
        setSearchStatus("searching");
      }, 3350);

      schedule(() => {
        setIsClicking(false);
        // Reveal case information
        setTimeout(() => {
          if (!isMounted || isPaused) return;
          setSearchStatus("loaded");
        }, 600);
      }, 3600);

      // 6. Glide cursor to "View Certified Copy" button on the loaded case card
      schedule(() => {
        const pos = getCoords(viewOrderBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 4800);

      // 7. Click "View Certified Copy" button -> opens modal
      schedule(() => {
        setIsClicking(true);
        setIsOrderModalOpen(true);
      }, 5500);

      schedule(() => {
        setIsClicking(false);
        // Position cursor at close button in modal header
        setTimeout(() => {
          if (!isMounted || isPaused) return;
          const pos = getCoords(closeModalBtnRef.current);
          if (pos) setCursorCoords(pos);
        }, 350);
      }, 5750);

      // 8. User reads the certified order (~3.2 seconds), then cursor clicks close
      schedule(() => {
        const pos = getCoords(closeModalBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 8900);

      schedule(() => {
        setIsClicking(true);
        setIsOrderModalOpen(false);
      }, 9500);

      schedule(() => {
        setIsClicking(false);
        // 9. Move immediately to next case in infinite continuous cycle (0 -> 1 -> 2 -> 0 ...)
        const nextIdx = (idx + 1) % sampleCases.length;
        schedule(() => {
          runCaseCycle(nextIdx);
        }, 700);
      }, 9750);
    };

    // Initial trigger: starts with Case 0 (Karnataka High Court)
    const initTimer = setTimeout(() => {
      runCaseCycle(0);
    }, 400);
    timeouts.push(initTimer);

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, [isPaused]);

  // Handle manual user clicks - pauses cursor animation for 10s
  const handleUserInteraction = () => {
    setIsPaused(true);
    setCursorVisible(false);
    const resumeTimer = setTimeout(() => {
      setIsPaused(false);
      setCursorVisible(true);
    }, 10000);
    return () => clearTimeout(resumeTimer);
  };

  const handleManualSearch = (cnrToSearch: string) => {
    handleUserInteraction();
    const clean = cnrToSearch.trim().toUpperCase();
    if (!clean) return;

    const matchedIdx = sampleCases.findIndex(
      (c) => c.cnr.toUpperCase() === clean || c.caseNum.toUpperCase() === clean
    );
    if (matchedIdx !== -1) {
      setActiveCaseIndex(matchedIdx);
    }
    setSearchStatus("searching");
    setTimeout(() => {
      setSearchStatus("loaded");
    }, 500);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleUserInteraction}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header - Badges removed as requested */}
      <div className="border-b border-slate-100 px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white shrink-0 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-[11px] sm:text-xs min-w-0">
          <Radio className="size-3.5 text-emerald-600 animate-pulse shrink-0" />
          <span className="text-[#17324D] font-bold truncate sm:hidden">
            eCourts &amp; NJDG Intelligence
          </span>
          <span className="text-[#17324D] font-bold text-xs hidden sm:inline truncate">
            National eCourts &amp; Judicial Data Grid Intelligence
          </span>
          <ChevronRight className="size-3 text-slate-400 hidden sm:block shrink-0" />
          <span className="text-slate-400 text-[10.5px] hidden sm:inline shrink-0">CNR Case Lookup</span>
        </div>
        <span className="text-[9px] text-slate-500 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded font-mono shrink-0 whitespace-nowrap sm:hidden">
          CNR Lookup
        </span>
      </div>

      {/* CNR Search Bar prominently positioned at the top */}
      <div className="p-2.5 sm:p-3 bg-slate-50 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative flex items-center">
            <Search className="size-3.5 text-slate-400 absolute left-2.5" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleManualSearch(searchQuery);
              }}
              aria-label="Enter 16-Digit CNR"
              placeholder="Enter 16-Digit CNR (e.g. KAR-HC-2026-0042)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 font-mono text-xs sm:text-[12.5px] font-bold text-[#17324D] tracking-wide placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#17324D] transition-all"
            />
          </div>
          <button
            ref={searchBtnRef}
            onClick={(e) => {
              e.stopPropagation();
              handleManualSearch(searchQuery || sampleCases[activeCaseIndex].cnr);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-[#17324D] hover:bg-[#102438] text-white text-[11px] font-semibold font-mono flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all shrink-0"
          >
            <Search className="size-3" />
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Main Area: Displays Information once CNR is entered and searched */}
      <div className="flex-1 overflow-hidden flex flex-col justify-between">
        {/* STATE 1: EMPTY / AWAITING CNR NUMBER */}
        {searchStatus === "empty" && (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="p-4 sm:p-5 flex-1 flex flex-col items-center justify-center text-center space-y-3"
          >
            <div className="size-12 rounded-full bg-[#17324D]/5 border border-[#17324D]/15 flex items-center justify-center">
              <Search className="size-5 text-[#17324D]" />
            </div>
            <div className="max-w-sm space-y-1">
              <h4 className="font-serif text-sm font-bold text-[#17324D]">
                Enter CNR Number in Search Bar
              </h4>
              <p className="text-[10.5px] text-slate-500 leading-relaxed font-sans">
                Type any 16-digit CNR number above and click Search to query real-time case proceedings, cause list listings, and certified orders.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[9px] text-slate-500 font-mono pt-1">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                25 High Courts Indexed
              </span>
              <span>·</span>
              <span>3,000+ District Courts</span>
              <span>·</span>
              <span>CIS 3.2 Live Gateway</span>
            </div>
          </motion.div>
        )}

        {/* STATE 2: SEARCHING / QUERYING SPINNER */}
        {searchStatus === "searching" && (
          <motion.div
            key="searching-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-6 space-y-2.5"
          >
            <div className="size-10 rounded-full border-2 border-slate-200 border-t-[#17324D] animate-spin" />
            <div className="text-center space-y-0.5">
              <p className="font-mono text-xs font-bold text-[#17324D]">
                Querying National Judicial Data Grid...
              </p>
              <p className="text-[9.5px] text-slate-500 font-mono">
                Retrieving verified case file for {searchQuery || currentCase.cnr}
              </p>
            </div>
          </motion.div>
        )}

        {/* STATE 3: CASE INFORMATION LOADED */}
        {searchStatus === "loaded" && (
          <motion.div
            key="loaded-case-info"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: framerEase }}
            className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between overflow-hidden text-left space-y-2"
          >
            {/* Court, Case Number & Bench Coram */}
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#FAF8F5] border border-amber-900/10 shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="font-bold text-[#17324D] text-[12px] sm:text-[13px]">{currentCase.court}</span>
                  <span className="text-[9px] bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded font-medium border border-amber-200 whitespace-nowrap">
                    {currentCase.courtBadge}
                  </span>
                </div>
                <span className="text-[10px] text-blue-800 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded font-mono font-bold whitespace-nowrap">
                  {currentCase.caseNum}
                </span>
              </div>
              <p className="text-[10px] sm:text-[10.5px] text-slate-600 mt-1 flex items-center justify-between">
                <span>{currentCase.bench}</span>
                <span className="text-slate-400 text-[9px] font-mono">{currentCase.caseType}</span>
              </p>
            </div>

            {/* Parties to Suit & Live Cause List Board */}
            <div className="grid grid-cols-2 gap-2 text-xs shrink-0">
              <div className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 flex flex-col justify-between">
                <span className="text-[8.5px] uppercase font-bold text-slate-400 block tracking-wider">
                  Parties to Suit
                </span>
                <div className="mt-0.5">
                  <p className="font-semibold text-slate-800 text-[10.5px] leading-tight truncate">
                    {currentCase.petitioner}
                  </p>
                  <p className="text-[9px] text-slate-400 my-0.2">vs.</p>
                  <p className="font-semibold text-slate-800 text-[10.5px] leading-tight truncate">
                    {currentCase.respondent}
                  </p>
                </div>
              </div>

              <div className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 flex flex-col justify-between">
                <span className="text-[8.5px] uppercase font-bold text-slate-400 block tracking-wider">
                  Live Cause List Status
                </span>
                <div className="mt-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "size-2 rounded-full shrink-0",
                        currentCase.isLiveHearing ? "bg-amber-500 animate-ping" : "bg-emerald-500"
                      )}
                    />
                    <p className="font-bold text-[#17324D] text-[10.5px] truncate">{currentCase.causeListItem}</p>
                  </div>
                  <span className="text-[9px] text-emerald-800 font-mono block mt-1 font-semibold truncate">
                    {currentCase.causeListStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Hearing Dates & Procedural Stage */}
            <div className="grid grid-cols-3 gap-2 text-xs shrink-0">
              <div className="p-2 rounded bg-slate-50 border border-slate-200">
                <span className="text-[8px] uppercase font-bold text-slate-400 block">Last Listed</span>
                <span className="font-semibold text-slate-700 text-[10px] sm:text-[10.5px] font-mono block mt-0.5">
                  {currentCase.lastDate}
                </span>
              </div>
              <div className="p-2 rounded bg-emerald-50/80 border border-emerald-200">
                <span className="text-[8px] uppercase font-bold text-emerald-800 block">Next Listed</span>
                <span className="font-bold text-emerald-950 text-[10px] sm:text-[10.5px] font-mono block mt-0.5">
                  {currentCase.nextDate}
                </span>
              </div>
              <div className="p-2 rounded bg-blue-50/70 border border-blue-200">
                <span className="text-[8px] uppercase font-bold text-blue-800 block">Current Stage</span>
                <span className="font-semibold text-blue-900 text-[9.5px] sm:text-[10px] block mt-0.5 truncate">
                  {currentCase.stage}
                </span>
              </div>
            </div>

            {/* Latest Certified Operative Court Order Box */}
            <div className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 text-xs flex-1 flex flex-col justify-between shrink-0 shadow-2xs">
              <div>
                <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <FileCheck className="size-3 text-emerald-600" />
                    <strong className="text-slate-800 text-[10px] sm:text-[10.5px]">Operative Court Order</strong>
                    <span className="text-[8px] text-slate-400 font-mono">({currentCase.orderDate})</span>
                  </div>
                  <span className="text-[8.5px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 font-mono font-medium whitespace-nowrap">
                    Verified Operative
                  </span>
                </div>
                <p className="text-slate-700 text-[9.5px] sm:text-[10px] leading-relaxed font-sans pt-1.5 line-clamp-2">
                  "{currentCase.latestOrder}"
                </p>
              </div>

              <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[8.5px] text-slate-500 font-mono truncate">{currentCase.statute}</span>
                <button
                  ref={viewOrderBtnRef}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUserInteraction();
                    setIsOrderModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#17324D] hover:text-[#B48652] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-0.5 rounded cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Eye className="size-2.5" />
                  <span>View Certified Copy</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Footer Status Bar */}
      <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[9.5px] text-slate-500 shrink-0">
        <span className="font-mono text-slate-600">Daily cause lists crawled: 08:30 AM IST</span>
        <span className="text-emerald-700 font-bold font-mono">100% Automated Crawler Sync</span>
      </div>

      {/* Certified Court Order Modal Popup */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-40"
            onClick={(e) => {
              e.stopPropagation();
              handleUserInteraction();
              setIsOrderModalOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: framerEase }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-full bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-left"
            >
              {/* Modal Header */}
              <div className="px-3 sm:px-3.5 py-2.5 bg-[#17324D] text-white flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="size-6 rounded-md bg-amber-400/20 border border-amber-300/30 flex items-center justify-center shrink-0">
                    <FileText className="size-3.5 text-amber-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[11.5px] sm:text-[12px] font-bold text-white tracking-wide leading-tight">
                      Certified Court Order Extract
                    </h3>
                    <p className="text-[8.5px] text-slate-300 font-mono truncate">
                      CIS 3.2 · {currentCase.cnr}
                    </p>
                  </div>
                </div>
                <button
                  ref={closeModalBtnRef}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUserInteraction();
                    setIsOrderModalOpen(false);
                  }}
                  className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-3 sm:p-3.5 space-y-2.5 text-[10px] text-slate-700 bg-[#FAF8F5]/50 flex-1 overflow-y-auto">
                {/* Court & Coram Header */}
                <div className="text-center pb-2 border-b border-slate-200">
                  <p className="font-bold text-[#17324D] text-[11px] uppercase tracking-wide">
                    {currentCase.court}
                  </p>
                  <p className="text-[9px] text-slate-500 font-mono mt-0.5">{currentCase.caseNum}</p>
                  <p className="text-[8.5px] text-slate-600 italic mt-0.5">Before: {currentCase.orderCoram}</p>
                </div>

                {/* Parties */}
                <div className="bg-white p-2 rounded border border-slate-200 text-[9.5px]">
                  <span className="text-slate-400 uppercase text-[8px] font-bold block">Case</span>
                  <p className="font-semibold text-slate-800">
                    {currentCase.petitioner} <span className="text-slate-400 font-normal">v.</span> {currentCase.respondent}
                  </p>
                </div>

                {/* Operative Order Text */}
                <div className="bg-white p-2.5 rounded border border-amber-200/80 bg-amber-50/20 text-slate-800 space-y-1">
                  <span className="text-amber-900 font-bold text-[8.5px] uppercase tracking-wider block">
                    Operative Order Direction
                  </span>
                  <p className="text-[9.5px] leading-relaxed italic text-slate-800 font-serif">
                    "{currentCase.latestOrder}"
                  </p>
                </div>

                {/* Digital Signature & Certification */}
                <div className="p-2 rounded bg-emerald-50/70 border border-emerald-200 text-[8.5px] text-emerald-950 font-mono flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                  <div className="flex items-start sm:items-center gap-1.5 min-w-0">
                    <CheckCheck className="size-3 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
                    <span className="sm:truncate">{currentCase.orderSignOff}</span>
                  </div>
                  <span className="text-emerald-800 font-bold shrink-0">Sec. 65B Certified</span>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between shrink-0">
                <span className="text-[9px] text-slate-500 font-mono">Date of Order: {currentCase.orderDate}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      setIsOrderModalOpen(false);
                    }}
                    className="flex-1 sm:flex-none text-[9.5px] text-slate-600 hover:text-slate-900 px-2.5 py-1.5 sm:py-1 rounded border border-slate-200 bg-white font-medium cursor-pointer whitespace-nowrap"
                  >
                    Close
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      setIsOrderModalOpen(false);
                    }}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 text-[9.5px] text-white bg-[#17324D] hover:bg-[#102438] px-2.5 py-1.5 sm:py-1 rounded font-semibold cursor-pointer shadow-2xs whitespace-nowrap"
                  >
                    <Download className="size-2.5 text-amber-300 shrink-0" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Animated Virtual Mouse Pointer */}
      {cursorVisible && (
        <motion.div
          className="pointer-events-none absolute z-50 text-slate-900"
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            type: "spring",
            damping: 28,
            stiffness: 200,
            mass: 0.45,
          }}
          style={{
            transform: "translate(-3px, -2px)",
          }}
        >
          {/* Mouse pointer cursor SVG */}
          <svg
            className="w-5 h-5 drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
              fill="#111820"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>

          {/* Click Ripple Effect */}
          {isClicking && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400/50 border border-amber-300 pointer-events-none"
            />
          )}
        </motion.div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 05: ROLE-BASED ACCESS CONTROL
   Granular Chamber Permissions, Ethical Walls & Continuous Virtual Cursor Loop
   ═════════════════════════════════════════════════════════════ */
/* ═════════════════════════════════════════════════════════════
   DASHBOARD 05: ROLE-BASED ACCESS CONTROL
   Interactive ON/OFF page permissions for Senior Advocate, Junior Advocate & Intern
   ═════════════════════════════════════════════════════════════ */
type ChamberRoleKey = "Senior Advocate" | "Junior Advocate" | "Intern";

interface PageModuleConfig {
  id: "caseCreation" | "documentation" | "communication" | "ecourtsAccess";
  name: string;
  scopeNote: string;
  icon: React.ComponentType<{ className?: string }>;
}

function RoleAccessDashboard() {
  const [selectedRole, setSelectedRole] = useState<ChamberRoleKey>("Senior Advocate");
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 88, y: 48 });
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // Per-role toggleable permissions state (ON / OFF)
  const [permissionsState, setPermissionsState] = useState<
    Record<ChamberRoleKey, Record<string, boolean>>
  >({
    "Senior Advocate": {
      caseCreation: true,
      documentation: true,
      communication: true,
      ecourtsAccess: false, // Starts OFF so clicking turns it ON
    },
    "Junior Advocate": {
      caseCreation: true,
      documentation: true,
      communication: false, // Starts OFF so clicking turns it ON
      ecourtsAccess: false,
    },
    Intern: {
      caseCreation: false, // Starts OFF so clicking turns it ON
      documentation: true,
      communication: false,
      ecourtsAccess: false,
    },
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const roleTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const toggleBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const roleOrder: ChamberRoleKey[] = ["Senior Advocate", "Junior Advocate", "Intern"];

  const rolesMetadata: Record<
    ChamberRoleKey,
    {
      badge?: string;
      counselName: string;
      description: string;
      privilegeSummary: string;
    }
  > = {
    "Senior Advocate": {
      badge: "Lead Counsel & Partner",
      counselName: "Adv. Rajeshwar Sharma (Managing Partner)",
      description: "Full chamber governance to create master cases, access bilingual deeds, and communicate with clients.",
      privilegeSummary: "Granular Master Chamber Permissions",
    },
    "Junior Advocate": {
      badge: "Associate Drafting Counsel",
      counselName: "Adv. Priya Sharma (Associate Counsel)",
      description: "Assigned case drafting, research dossier extraction, and team case channel discussions.",
      privilegeSummary: "Drafting & Active Case Permissions",
    },
    Intern: {
      badge: "Chamber Legal Intern",
      counselName: "Kunal Verma (Legal Intern / Trainee)",
      description: "Assigned case research and citation analysis. Restricted from creating cases or messaging clients directly.",
      privilegeSummary: "Read-Only Documentation Vault · Ethical Wall Active",
    },
  };

  const pageModules: PageModuleConfig[] = [
    {
      id: "caseCreation",
      name: "Creating the Case",
      scopeNote: "Create new client files, register case cases & assign advocates",
      icon: Briefcase,
    },
    {
      id: "documentation",
      name: "Documentation & OCR",
      scopeNote: "Upload, extract & translate scanned Kannada/English paper deeds",
      icon: FileText,
    },
    {
      id: "communication",
      name: "Communication",
      scopeNote: "Direct WhatsApp-style client chat, team notes & cause list updates",
      icon: MessageSquare,
    },
    {
      id: "ecourtsAccess",
      name: "eCourts & Cause Lists",
      scopeNote: "Live National Judicial Data Grid (NJDG CIS 3.2) tracking & certified orders",
      icon: Radio,
    },
  ];

  const currentRoleMeta = rolesMetadata[selectedRole];
  const currentRolePermissions = permissionsState[selectedRole];

  // Helper to toggle a specific module ON/OFF for the active role
  const handleToggle = (roleKey: ChamberRoleKey, moduleId: string) => {
    setPermissionsState((prev) => ({
      ...prev,
      [roleKey]: {
        ...prev[roleKey],
        [moduleId]: !prev[roleKey][moduleId],
      },
    }));
  };

  // Helper to compute element relative coordinates inside container
  const getCoords = (el: HTMLElement | null) => {
    if (!el || !containerRef.current) return null;
    const cRect = containerRef.current.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: eRect.left - cRect.left + eRect.width / 2,
      y: eRect.top - cRect.top + eRect.height / 2,
    };
  };

  // Automated Virtual Mouse Cursor Story Sequence: Continuous infinite rotation
  // On every role tab switch: glides to tab -> clicks -> glides down to toggle -> clicks ON/OFF -> toggles back -> repeats!
  useEffect(() => {
    if (isPaused) return;

    let isMounted = true;
    const timeouts: NodeJS.Timeout[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (isMounted && !isPaused) fn();
      }, ms);
      timeouts.push(id);
    };

    const runRoleCycle = (roleIdx: number) => {
      if (!isMounted || isPaused) return;

      const targetRole = roleOrder[roleIdx];
      const targetBtn = roleTabRefs.current[roleIdx];

      // Select which module toggle to demonstrate for this role:
      // Senior Advocate -> communication (flips OFF -> ON -> OFF)
      // Junior Advocate -> documentation (flips OFF -> ON -> OFF)
      // Intern -> caseCreation (flips OFF -> ON -> OFF)
      const targetToggleId =
        targetRole === "Senior Advocate"
          ? "communication"
          : targetRole === "Junior Advocate"
          ? "documentation"
          : "caseCreation";

      // 1. Cursor glides smoothly to the target role tab
      schedule(() => {
        setCursorVisible(true);
        const pos = getCoords(targetBtn);
        if (pos) setCursorCoords(pos);
      }, 300);

      // 2. Click the role tab (ripple effect)
      schedule(() => {
        setIsClicking(true);
        setSelectedRole(targetRole);
      }, 800);

      schedule(() => {
        setIsClicking(false);
      }, 1000);

      // 3. Cursor glides directly down to the toggle switch button for this role
      schedule(() => {
        const toggleEl = toggleBtnRefs.current[targetToggleId];
        const pos = getCoords(toggleEl);
        if (pos) setCursorCoords(pos);
      }, 1600);

      // 4. Click the toggle switch button (flicks state: OFF -> ON or ON -> OFF)
      schedule(() => {
        setIsClicking(true);
        handleToggle(targetRole, targetToggleId);
      }, 2200);

      schedule(() => {
        setIsClicking(false);
      }, 2400);

      // 5. Once it changes the state, immediately advance to the next tab in continuous loop
      schedule(() => {
        const nextRoleIdx = (roleIdx + 1) % roleOrder.length;
        runRoleCycle(nextRoleIdx);
      }, 3100);
    };

    // Initial trigger starting at Senior Advocate
    const initTimer = setTimeout(() => {
      runRoleCycle(0);
    }, 400);
    timeouts.push(initTimer);

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, [isPaused]);

  // Handle manual user clicks - pauses cursor animation for 10s
  const handleUserInteraction = () => {
    setIsPaused(true);
    setCursorVisible(false);
    const resumeTimer = setTimeout(() => {
      setIsPaused(false);
      setCursorVisible(true);
    }, 10000);
    return () => clearTimeout(resumeTimer);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleUserInteraction}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs min-w-0">
          <Shield className="size-3.5 text-blue-600 shrink-0" />
          <span className="text-[#17324D] font-bold text-[11.5px] sm:text-xs truncate">
            Role-Based Access Control &amp; Ethical Walls
          </span>
          <ChevronRight className="size-3 text-slate-400 hidden sm:block shrink-0" />
          <span className="text-slate-400 text-[10.5px] hidden sm:inline shrink-0">Page Permission Toggles</span>
        </div>
      </div>

      {/* 3 Interactive Role Switcher Tabs */}
      <div className="p-2 sm:p-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 uppercase font-bold text-[8.5px] shrink-0">Select Role:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {roleOrder.map((r, i) => (
              <button
                key={r}
                ref={(el) => {
                  roleTabRefs.current[i] = el;
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleUserInteraction();
                  setSelectedRole(r);
                }}
                className={cn(
                  "px-3 py-1 rounded-md font-semibold text-[10px] sm:text-[11px] whitespace-nowrap transition-all cursor-pointer shadow-2xs",
                  selectedRole === r
                    ? "bg-[#17324D] text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <span className="hidden sm:inline-block font-mono text-[9px] text-slate-400">
          Click switches to toggle ON / OFF
        </span>
      </div>

      {/* Main Permissions Inspection Area - Fully overflow-hidden to eliminate scrollbars */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between overflow-hidden text-left space-y-2">
        {/* Selected Role Profile Banner */}
        <div className="p-2 sm:p-2.5 rounded-lg bg-[#FAF8F5] border border-amber-900/10 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#17324D] text-[12px] sm:text-[13px]">{selectedRole}</span>
          </div>
          <p className="text-[10px] sm:text-[10.5px] text-slate-600 mt-1 leading-snug">
            {currentRoleMeta.description}
          </p>
        </div>

        {/* 4 Interactive ON / OFF Page Toggles */}
        <div className="space-y-1.5 shrink-0">
          {pageModules.map((mod) => {
            const isAllowed = currentRolePermissions[mod.id] ?? false;
            const ModIcon = mod.icon;

            return (
              <div
                key={mod.id}
                className={cn(
                  "p-2 sm:p-2.5 rounded-lg border flex items-center justify-between transition-all",
                  isAllowed
                    ? "bg-white border-slate-200 shadow-2xs"
                    : "bg-slate-50/80 border-slate-200/90 opacity-90"
                )}
              >
                {/* Module Info */}
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "size-7 rounded-md flex items-center justify-center shrink-0 border transition-colors",
                      isAllowed
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-slate-100 text-slate-400 border-slate-200"
                    )}
                  >
                    <ModIcon className="size-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 text-[11px] sm:text-[12px] block">
                      {mod.name}
                    </span>
                    <p className="text-[9px] sm:text-[9.5px] text-slate-500 mt-0.5 leading-tight">
                      {mod.scopeNote}
                    </p>
                  </div>
                </div>

                {/* Interactive ON / OFF Toggle Switch */}
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={cn(
                      "font-mono text-[10px] font-bold w-7 text-right",
                      isAllowed ? "text-emerald-700" : "text-slate-400"
                    )}
                  >
                    {isAllowed ? "ON" : "OFF"}
                  </span>

                  <button
                    ref={(el) => {
                      toggleBtnRefs.current[mod.id] = el;
                    }}
                    type="button"
                    role="switch"
                    aria-checked={isAllowed}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      handleToggle(selectedRole, mod.id);
                    }}
                    className={cn(
                      "w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer relative shrink-0 focus:outline-none focus:ring-1 focus:ring-[#17324D]",
                      isAllowed ? "bg-emerald-600" : "bg-slate-300"
                    )}
                    title={`Toggle ${mod.name} ${isAllowed ? "OFF" : "ON"}`}
                  >
                    <span
                      className={cn(
                        "size-5 rounded-full bg-white shadow-sm block transform transition-transform duration-200 ease-in-out",
                        isAllowed ? "translate-x-5" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* User Management Footer Bar */}
      <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[9.5px] text-slate-500 shrink-0">
        <span className="font-mono text-slate-600">Permissions take effect immediately across all sessions</span>
        <span className="text-emerald-700 font-bold font-mono">100% Granular Privilege Control</span>
      </div>

      {/* Floating Animated Virtual Mouse Pointer (Clean - No floating badge) */}
      {cursorVisible && (
        <motion.div
          className="pointer-events-none absolute z-50 text-slate-900"
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            type: "spring",
            damping: 28,
            stiffness: 200,
            mass: 0.45,
          }}
          style={{
            transform: "translate(-3px, -2px)",
          }}
        >
          {/* Mouse pointer cursor SVG */}
          <svg
            className="w-5 h-5 drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
              fill="#111820"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>

          {/* Click Ripple Effect */}
          {isClicking && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400/50 border border-amber-300 pointer-events-none"
            />
          )}
        </motion.div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 06: COMMUNICATION
   Case-Linked Legal Messaging, E2E Encrypted Channels & Virtual Cursor Loop
   ═════════════════════════════════════════════════════════════ */
interface ChatMessageItem {
  id: number;
  sender: string;
  text: string;
  time: string;
  isSelf: boolean;
  hasAttachment?: boolean;
}

const SAMPLE_ATTACHMENTS = [
  { name: "Next_Hearing_Notice_May14.pdf", size: "420 KB" },
  { name: "Certified_Stay_Order_1042.pdf", size: "1.8 MB" },
  { name: "Written_Submission_Draft.docx", size: "680 KB" },
];

export function CommunicationDashboard() {
  const [inputMsg, setInputMsg] = useState<string>("");
  const [showAttachMenu, setShowAttachMenu] = useState<boolean>(false);
  const [activeCall, setActiveCall] = useState<{
    type: "audio" | "video";
    status: "calling" | "ringing";
  } | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isCameraOff, setIsCameraOff] = useState<boolean>(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 180, y: 260 });
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sendBtnRef = useRef<HTMLButtonElement | null>(null);
  const attachBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstAttachmentRef = useRef<HTMLButtonElement | null>(null);
  const audioCallBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoCallBtnRef = useRef<HTMLButtonElement | null>(null);
  const endCallBtnRef = useRef<HTMLButtonElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const clientContact = {
    name: "Vikramaditya Roy",
    initials: "VR",
    role: "Client · Aarav Infra Corporate Desk",
    case: "KAR-HC-2026-0042",
  };

  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 1,
      sender: "Vikramaditya Roy (Client)",
      text: "Has the High Court stay order been uploaded to our portal?",
      time: "10:15 AM",
      isSelf: false,
    },
    {
      id: 2,
      sender: "You (Advocate)",
      text: "Karnataka_HC_Stay_Order_1042.pdf (1.8 MB)",
      time: "10:16 AM",
      isSelf: true,
      hasAttachment: true,
    },
    {
      id: 3,
      sender: "Vikramaditya Roy (Client)",
      text: "Got it, thank you! When is the next hearing date?",
      time: "10:20 AM",
      isSelf: false,
    },
  ]);

  const handleSendMessage = (textToSend?: string, hasAttachment = false) => {
    const text = (textToSend ?? inputMsg).trim();
    if (!text) return;

    const newMsg: ChatMessageItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      sender: "You (Advocate)",
      text,
      time: "Just now",
      isSelf: true,
      hasAttachment,
    };

    setMessages((prev) => [...prev, newMsg].slice(-4));
    if (!hasAttachment) {
      setInputMsg("");
    }
  };

  const handleIncomingReply = (replyText: string) => {
    const replyMsg: ChatMessageItem = {
      id: Date.now() + 100,
      sender: "Vikramaditya Roy (Client)",
      text: replyText,
      time: "Just now",
      isSelf: false,
    };

    setMessages((prev) => [...prev, replyMsg].slice(-4));
  };

  const handleUserSendMessage = (manualText?: string) => {
    const text = (manualText ?? inputMsg).trim();
    if (!text) return;
    handleSendMessage(text);

    setTimeout(() => {
      handleIncomingReply("Thanks! Could you share the hearing notice PDF here?");
    }, 1200);
  };

  const handleSendAttachment = (fileName: string, fileSize: string) => {
    handleSendMessage(`${fileName} (${fileSize})`, true);
    setShowAttachMenu(false);
  };

  const startCall = (type: "audio" | "video") => {
    setShowAttachMenu(false);
    setIsMuted(false);
    setIsCameraOff(false);
    setActiveCall({ type, status: "calling" });
  };

  // Helper to compute element relative coordinates inside container
  const getCoords = (el: HTMLElement | null) => {
    if (!el || !containerRef.current) return null;
    const cRect = containerRef.current.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: Math.round(eRect.left - cRect.left + eRect.width / 2),
      y: Math.round(eRect.top - cRect.top + eRect.height / 2),
    };
  };

  // Automated Virtual Mouse Cursor Story Sequence: Single chat -> Message -> Attachment -> Video/Audio Call
  useEffect(() => {
    if (isPaused) return;

    let isMounted = true;
    const timeouts: NodeJS.Timeout[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (isMounted && !isPaused) fn();
      }, ms);
      timeouts.push(id);
    };

    const runPortalCycle = (cycleIdx: number) => {
      if (!isMounted || isPaused) return;

      const callType: "video" | "audio" = cycleIdx % 2 === 0 ? "video" : "audio";

      // 1. Glide cursor to the chat input bar
      schedule(() => {
        setCursorVisible(true);
        const pos = getCoords(inputRef.current);
        if (pos) setCursorCoords(pos);
      }, 450);

      // 2. Click input bar
      schedule(() => setIsClicking(true), 1000);
      schedule(() => setIsClicking(false), 1200);

      // 3. Typewriter message
      const textToType = "Next hearing is on 14 May before Court Hall 4.";
      schedule(() => setInputMsg(textToType.slice(0, 15)), 1400);
      schedule(() => setInputMsg(textToType.slice(0, 32)), 1700);
      schedule(() => setInputMsg(textToType), 2000);

      // 4. Glide to Send button and click
      schedule(() => {
        const pos = getCoords(sendBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 2450);

      schedule(() => {
        setIsClicking(true);
        handleSendMessage(textToType);
      }, 2950);
      schedule(() => setIsClicking(false), 3150);

      // 5. Client replies asking for the hearing notice PDF
      schedule(() => {
        handleIncomingReply("Thanks! Could you share the hearing notice PDF here?");
      }, 4100);

      // 6. Glide cursor to Attachment (Paperclip) button and open menu
      schedule(() => {
        const pos = getCoords(attachBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 5000);

      schedule(() => {
        setIsClicking(true);
        setShowAttachMenu(true);
      }, 5550);
      schedule(() => setIsClicking(false), 5750);

      // 7. Glide to first PDF in attachment popover and click to share
      schedule(() => {
        const pos = getCoords(firstAttachmentRef.current);
        if (pos) setCursorCoords(pos);
      }, 6250);

      schedule(() => {
        setIsClicking(true);
        handleSendAttachment(SAMPLE_ATTACHMENTS[0].name, SAMPLE_ATTACHMENTS[0].size);
      }, 6800);
      schedule(() => setIsClicking(false), 7000);

      // 8. Glide cursor to Video or Audio Call button next to attachment
      schedule(() => {
        const btn = callType === "video" ? videoCallBtnRef.current : audioCallBtnRef.current;
        const pos = getCoords(btn);
        if (pos) setCursorCoords(pos);
      }, 7700);

      schedule(() => {
        setIsClicking(true);
        startCall(callType);
      }, 8250);
      schedule(() => setIsClicking(false), 8450);

      // 9. Update call status to ringing
      schedule(() => {
        setActiveCall((prev) => (prev ? { ...prev, status: "ringing" } : null));
      }, 9400);

      // 10. Glide to End Call button and end call before next cycle
      schedule(() => {
        const pos = getCoords(endCallBtnRef.current);
        if (pos) setCursorCoords(pos);
      }, 10700);

      schedule(() => {
        setIsClicking(true);
        setActiveCall(null);
      }, 11250);
      schedule(() => setIsClicking(false), 11450);

      // 11. Next cycle
      schedule(() => {
        runPortalCycle(cycleIdx + 1);
      }, 12500);
    };

    const initTimer = setTimeout(() => {
      runPortalCycle(0);
    }, 400);
    timeouts.push(initTimer);

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, [isPaused]);

  // Handle manual user clicks - pauses cursor animation for 10s
  const handleUserInteraction = () => {
    setIsPaused(true);
    setCursorVisible(false);
    const resumeTimer = setTimeout(() => {
      setIsPaused(false);
      setCursorVisible(true);
    }, 10000);
    return () => clearTimeout(resumeTimer);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleUserInteraction}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-[#D8DDD9]/70 px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white shrink-0 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[#657078] font-medium text-[11px] sm:text-xs min-w-0">
          <MessageSquare className="size-3.5 text-[#B48652] shrink-0" />
          <span className="text-[#17324D] font-bold truncate sm:hidden">
            Client Portal Chat
          </span>
          <span className="text-[#17324D] font-bold text-xs hidden sm:inline truncate">
            Client Portal · Case Chat &amp; Document Sharing
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[9px] sm:text-[9.5px] font-medium text-[#17324D] bg-[#FAF8F5] border border-[#D8DDD9] px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
          <Lock className="size-2.5 text-[#B48652] shrink-0" />
          One Case, One Place
        </span>
      </div>

      {/* Single Unified Case Chat */}
      <div className="flex-1 flex flex-col justify-between bg-white text-left overflow-hidden relative">
        {/* Active Contact / Case Header */}
        <div className="px-2.5 sm:px-3.5 py-2 border-b border-[#D8DDD9]/70 bg-[#FAF8F5] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            <div className="relative size-8 rounded-full bg-[#17324D] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
              {clientContact.initials}
              <span className="absolute bottom-0 right-0 size-2 rounded-full bg-[#B48652] ring-2 ring-[#FAF8F5]" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-bold text-[#111820] text-xs block leading-tight truncate">
                {clientContact.name}
              </span>
              <span className="text-[9px] sm:text-[9.5px] text-[#657078] font-mono block truncate">
                {clientContact.role} · {clientContact.case}
              </span>
            </div>
          </div>
          <span className="text-[9px] font-mono text-[#17324D] bg-white px-2 py-0.5 rounded border border-[#D8DDD9] shrink-0 whitespace-nowrap">
            Online
          </span>
        </div>

        {/* Messages Flow - overflow-hidden to eliminate any scrollbars */}
        <div className="p-2.5 sm:p-3 flex-1 overflow-hidden space-y-2 sm:space-y-2.5 bg-[#FAF9F6]/60 flex flex-col justify-end relative">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[88%] sm:max-w-[85%] min-w-0 text-xs",
                msg.isSelf ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              {!msg.isSelf && (
                <span className="text-[9px] font-semibold text-slate-500 mb-0.5 pl-1">
                  {msg.sender}
                </span>
              )}
              <div
                className={cn(
                  "max-w-full min-w-0 p-2 sm:p-2.5 rounded-xl shadow-2xs leading-relaxed text-[10.5px] sm:text-[11px]",
                  msg.isSelf
                    ? "bg-[#17324D] text-white rounded-br-xs"
                    : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs"
                )}
              >
                {msg.hasAttachment ? (
                  <div
                    className={cn(
                      "flex items-center gap-1.5 p-1.5 rounded min-w-0 overflow-hidden",
                      msg.isSelf ? "bg-white/10" : "bg-slate-100"
                    )}
                  >
                    <FileText
                      className={cn(
                        "size-3.5 shrink-0",
                        msg.isSelf ? "text-[#D4A874]" : "text-[#17324D]"
                      )}
                    />
                    <span className="font-mono text-[9px] sm:text-[9.5px] underline truncate min-w-0">{msg.text}</span>
                  </div>
                ) : (
                  <span className="break-words">{msg.text}</span>
                )}
                <div
                  className={cn(
                    "flex items-center justify-end gap-1 text-[8px] mt-1 font-mono",
                    msg.isSelf ? "text-white/70" : "text-slate-400"
                  )}
                >
                  <span>{msg.time}</span>
                  {msg.isSelf && <CheckCheck className="size-2.5 text-[#D4A874]" />}
                </div>
              </div>
            </div>
          ))}

          {/* Calling Person Overlay */}
          <AnimatePresence>
            {activeCall && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: framerEase }}
                className="absolute inset-2.5 z-20 rounded-xl bg-[#17324D]/95 backdrop-blur-xs text-white flex flex-col items-center justify-between p-4 shadow-xl border border-[#B48652]/30"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#E5C396] bg-white/10 border border-[#B48652]/30 px-2.5 py-1 rounded-full">
                  {activeCall.type === "video" ? (
                    <Video className="size-3" />
                  ) : (
                    <Phone className="size-3" />
                  )}
                  <span>{activeCall.type === "video" ? "Video Call" : "Audio Call"}</span>
                </div>

                <div className="flex flex-col items-center text-center space-y-2">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute size-16 rounded-full bg-[#B48652]/25 animate-ping" />
                    <div className="relative size-14 rounded-full bg-[#102438] border-2 border-[#B48652] flex items-center justify-center text-base font-bold text-white shadow-md">
                      {clientContact.initials}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Calling {clientContact.name}...
                    </p>
                    <p className="text-[10.5px] text-[#E5C396]/90 font-mono mt-0.5">
                      {activeCall.status === "ringing" ? "Ringing · Case Portal" : "Connecting..."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      setIsMuted((prev) => !prev);
                    }}
                    className={cn(
                      "size-9 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                      isMuted ? "bg-[#B48652] text-white" : "bg-white/15 hover:bg-white/25 text-white"
                    )}
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <MicOff className="size-4" /> : <Mic className="size-4" />}
                  </button>
                  {activeCall.type === "video" && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUserInteraction();
                        setIsCameraOff((prev) => !prev);
                      }}
                      className={cn(
                        "size-9 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                        isCameraOff
                          ? "bg-[#B48652] text-white"
                          : "bg-white/15 hover:bg-white/25 text-white"
                      )}
                      title={isCameraOff ? "Turn Camera On" : "Turn Camera Off"}
                    >
                      {isCameraOff ? <VideoOff className="size-4" /> : <Video className="size-4" />}
                    </button>
                  )}
                  <button
                    ref={endCallBtnRef}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      setActiveCall(null);
                    }}
                    className="size-9 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
                    title="End Call"
                  >
                    <PhoneOff className="size-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Attachment Picker Popover */}
          <AnimatePresence>
            {showAttachMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16, ease: framerEase }}
                className="absolute bottom-2 left-2.5 z-10 w-64 rounded-xl bg-white border border-slate-200 shadow-lg p-2 space-y-1"
              >
                <div className="flex items-center justify-between px-1.5 py-0.5 border-b border-slate-100">
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                    Share Case Document
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowAttachMenu(false);
                    }}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="size-3" />
                  </button>
                </div>
                {SAMPLE_ATTACHMENTS.map((file, idx) => (
                  <button
                    key={file.name}
                    ref={idx === 0 ? firstAttachmentRef : undefined}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUserInteraction();
                      handleSendAttachment(file.name, file.size);
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <FileText className="size-3.5 text-[#17324D] shrink-0" />
                      <span className="text-[10px] font-mono text-slate-800 truncate">
                        {file.name}
                      </span>
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 shrink-0">
                      {file.size}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUserInteraction();
                    fileInputRef.current?.click();
                  }}
                  className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg hover:bg-slate-100 text-left text-[10px] font-semibold text-[#17324D] border-t border-slate-100 pt-1.5 cursor-pointer"
                >
                  <Upload className="size-3 shrink-0" />
                  <span>Upload from device...</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const kb = Math.max(1, Math.round(f.size / 1024));
                      handleSendAttachment(f.name, `${kb} KB`);
                    }
                    e.target.value = "";
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Message Input Bar with Attachment, Audio Call, Video Call & Send */}
        <div className="p-2 sm:p-2.5 border-t border-slate-100 bg-white shrink-0">
          <div className="flex items-center gap-1">
            <button
              ref={attachBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleUserInteraction();
                setShowAttachMenu((prev) => !prev);
              }}
              className={cn(
                "size-7 sm:size-8 rounded-md flex items-center justify-center transition-colors cursor-pointer shrink-0",
                showAttachMenu
                  ? "bg-[#17324D] text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-[#17324D]"
              )}
              title="Attach Document"
            >
              <Paperclip className="size-3.5" />
            </button>
            <button
              ref={audioCallBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleUserInteraction();
                startCall("audio");
              }}
              className="size-7 sm:size-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-[#FAF8F5] hover:text-[#17324D] transition-colors cursor-pointer shrink-0"
              title="Audio Call"
            >
              <Phone className="size-3.5" />
            </button>
            <button
              ref={videoCallBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleUserInteraction();
                startCall("video");
              }}
              className="size-7 sm:size-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-[#FAF8F5] hover:text-[#17324D] transition-colors cursor-pointer shrink-0"
              title="Video Call"
            >
              <Video className="size-3.5" />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleUserSendMessage();
              }}
              aria-label="Type confidential case message or dispatch note"
              placeholder="Message Vikramaditya..."
              className="flex-1 min-w-0 h-8 px-2 sm:px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-slate-200 text-[11px] text-slate-800 focus:outline-none focus:border-[#17324D]"
            />
            <button
              ref={sendBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleUserInteraction();
                handleUserSendMessage();
              }}
              className="size-8 rounded-md bg-[#17324D] hover:bg-[#102438] text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0"
              title="Send Message"
            >
              <Send className="size-3.5 sm:size-3 text-[#B48652]" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Animated Virtual Mouse Pointer (Clean - No floating badge) */}
      {cursorVisible && (
        <motion.div
          className="pointer-events-none absolute z-50 text-slate-900"
          animate={{
            x: cursorCoords.x,
            y: cursorCoords.y,
          }}
          transition={{
            type: "spring",
            damping: 28,
            stiffness: 200,
            mass: 0.45,
          }}
          style={{
            transform: "translate(-3px, -2px)",
          }}
        >
          {/* Mouse pointer cursor SVG */}
          <svg
            className="w-5 h-5 drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
              fill="#111820"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>

          {/* Click Ripple Effect */}
          {isClicking && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute -top-1 -left-1 size-5 rounded-full bg-amber-400/50 border border-amber-300 pointer-events-none"
            />
          )}
        </motion.div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════

/* ═════════════════════════════════════════════════════════════
   MAIN COMPONENT: LegalXFeaturesShowcase
   Two-column responsive showcase covering all 6 features
   ═════════════════════════════════════════════════════════════ */
export interface FeatureItem {
  id: string;
  categoryLabel: string;
  navLabel: string;
  headline: string;
  description: string;
  highlights: string[];
  useCaseNote: string;
  dashboardComponent: React.ComponentType;
}

const FEATURES: FeatureItem[] = [
  {
    id: "feature-01",
    categoryLabel: "CASES & CLIENTS",
    navLabel: "Cases & Clients",
    headline: "Every case, every client, one list.",
    description:
      "Stop hunting through diaries, Excel sheets and WhatsApp groups. Every case, its client, its advocate and its status sit together on one screen.",
    highlights: [
      "Add a client once and link all their cases to them.",
      "Assign an advocate to every case.",
      "See the stage and priority of each case at a glance.",
      "Keep notes, orders and a timeline inside the case.",
    ],
    useCaseNote: "When a client calls and you need the status of their case in seconds.",
    dashboardComponent: CaseManagementDashboard,
  },
  {
    id: "feature-02",
    categoryLabel: "HEARINGS & DEADLINES",
    navLabel: "Hearings & Deadlines",
    headline: "Never miss a hearing or a deadline.",
    description:
      "Today's hearings, next dates and earlier orders for every case, shown to the right advocate every morning.",
    highlights: [
      "Calendar of every upcoming hearing, by court and by advocate.",
      "History of earlier hearings and what happened in each.",
      "Reminders before each hearing and before every limitation date.",
      "Sync with your Google and Outlook calendars.",
    ],
    useCaseNote: "When a junior asks, “which courts are we in tomorrow?”",
    dashboardComponent: HearingUpdatesDashboard,
  },
  {
    id: "feature-03",
    categoryLabel: "PAPERS & TRANSLATION",
    navLabel: "Papers & Translation",
    headline: "Upload a scan. Read it in English.",
    description:
      "Scanned petitions, old orders and handwritten Kannada records become searchable text. AI reads the paper, translates it and files it in the right case.",
    highlights: [
      "Upload PDFs and photos straight from your phone or computer.",
      "AI reads the text, even from poor-quality photocopies.",
      "Kannada, Hindi and other regional languages translated into English.",
      "Search inside every page of every paper.",
    ],
    useCaseNote: "When a 400-page paper book arrives as a scan and the hearing is tomorrow.",
    dashboardComponent: DocumentOcrDashboard,
  },
  {
    id: "feature-04",
    categoryLabel: "LIVE COURT UPDATES",
    navLabel: "Live Court Updates",
    headline: "Know the moment your case moves.",
    description:
      "Type a CNR number and AI brings in the live status, orders and judgments from eCourts. No more refreshing court websites.",
    highlights: [
      "Search any case with its 16-digit CNR number.",
      "See live status, next date and proceedings.",
      "New orders and judgments land inside your case.",
      "Get told the moment your case is listed.",
    ],
    useCaseNote: "When the court uploads an order at 6 PM and you need it tonight.",
    dashboardComponent: LegalIntelligenceDashboard,
  },
  {
    id: "feature-05",
    categoryLabel: "CLIENT PORTAL & CHAT",
    navLabel: "Client Portal & Chat",
    headline: "Keep clients in the loop, without the phone calls.",
    description:
      "Invite your client once. They log in to the same app, see only what you choose to share, and chat with your team, with every message tied to the case.",
    highlights: [
      "Invite clients from inside the case.",
      "Clients see next dates, orders and shared files.",
      "Chat one-to-one or in groups, with read receipts.",
      "Share PDFs, photos and documents securely.",
    ],
    useCaseNote: "When clients keep calling just to ask the next date.",
    dashboardComponent: CommunicationDashboard,
  },
  {
    id: "feature-06",
    categoryLabel: "TEAM & ACCESS",
    navLabel: "Team & Access",
    headline: "Everyone sees what they should. Nothing more.",
    description:
      "Partners, advocates, juniors and interns each get their own access. Keep a sensitive case private to a few people, and see who opened what.",
    highlights: [
      "Different access for senior advocates, juniors and interns.",
      "Keep a sensitive case private inside your own firm.",
      "Add or remove people without losing any case files.",
      "Every view and download is recorded.",
    ],
    useCaseNote: "When an associate leaves and you need to switch off their access today.",
    dashboardComponent: RoleAccessDashboard,
  },
];

export function LegalXFeaturesShowcase() {
  const featureAnchors: Record<string, string[]> = {
    "feature-01": ["cases", "clients", "case-management"],
    "feature-02": ["hearings", "dates", "calendar"],
    "feature-03": ["documents", "ocr", "document-ocr"],
    "feature-04": ["ecourts", "intelligence", "live-sync"],
    "feature-05": ["communication", "messages", "chat"],
    "feature-06": ["roles", "rbac", "permissions", "operations"],
  };

  return (
    <div id="features-showcase" className="w-full">
      {FEATURES.map((feature, index) => {
        const DashboardComponent = feature.dashboardComponent;
        const isEven = index % 2 === 0;
        const anchors = featureAnchors[feature.id] || [];

        return (
          <section
            key={feature.id}
            id={feature.id}
            className={cn(
              "relative py-16 sm:py-20 lg:py-24 border-b border-[#D8DDD9] font-sans scroll-mt-16",
              isEven ? "bg-white" : "bg-[#F6F5F0]"
            )}
          >
            {/* Anchor points for external navigation */}
            {anchors.map((anchor) => (
              <span key={anchor} id={anchor} className="absolute -top-20" />
            ))}

            <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Content Column (Approx 45% / 5 cols) - Alternates side on desktop with scroll-triggered text animations */}
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.75, ease: framerEase }}
                  className={cn(
                    "lg:col-span-5 text-left order-1",
                    isEven ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <div>
                    <motion.span
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1, ease: framerEase }}
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] block mb-3"
                    >
                      {feature.categoryLabel}
                    </motion.span>

                    <motion.h2
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.18, ease: framerEase }}
                      className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal leading-[1.12] tracking-tight text-[#111820]"
                    >
                      {feature.headline}
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.26, ease: framerEase }}
                      className="mt-6 text-base sm:text-[15.5px] text-[#657078] leading-relaxed font-normal"
                    >
                      {feature.description}
                    </motion.p>
                  </div>

                  {/* Four Feature Highlights with Warm Gold Bullet Accents */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.32, ease: framerEase }}
                    className="mt-3 space-y-2.5"
                  >
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-[13.5px] text-slate-800">
                        <span className="size-2 rounded-full bg-[#B48652] shrink-0 mt-1.5" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </motion.div>

                  <p className="mt-3 text-xs italic text-[#657078]">
                    {feature.useCaseNote}
                  </p>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.38, ease: framerEase }}
                    className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
                  >
                    <a
                      href="/auth/signup"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[156px] h-11 bg-[#17324D] hover:bg-[#10263B] text-white text-sm font-medium px-5 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Start free</span>
                      <ArrowRight className="size-4 text-white shrink-0" />
                    </a>
                    <a
                      href="/about#contact"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[156px] h-11 border border-[#D8DDD9] bg-white hover:bg-[#E8EFF3] hover:border-[#111820] text-[#111820] text-sm font-medium px-5 rounded-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Book a demo</span>
                    </a>
                  </motion.div>
                </motion.div>

                {/* Dashboard Card Column (Approx 55% / 7 cols) - Alternates side on desktop */}
                <motion.div
                  initial={{ opacity: 0, y: 36, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: 0.16, ease: framerEase }}
                  className={cn(
                    "lg:col-span-7 relative group order-2",
                    isEven ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className={DASHBOARD_CONTAINER}>
                    <DashboardComponent />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
