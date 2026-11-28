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
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────────────────────────
   SHARED CONTAINER FOR THE RIGHT-SIDE INTERACTIVE DASHBOARD
   Soft blue-grey frame matching the reference image & solutions cards
   ───────────────────────────────────────────────────────────── */
const DASHBOARD_CONTAINER =
  "relative w-full h-[520px] sm:h-[550px] lg:h-[580px] rounded-2xl bg-[#B8D3E5] p-3 sm:p-4.5 select-none shadow-sm overflow-hidden flex items-center justify-center";

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 01: CLIENT & CASE MANAGEMENT
   ═════════════════════════════════════════════════════════════ */
function CaseManagementDashboard() {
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
      client: "Tata Power Corporation",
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
      client: "Reliance Retail Enterprises",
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
      client: "Godrej Commercial Assets",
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
      client: "Hindustan Unilever Ltd.",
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
      client: "Larsen & Toubro EPC",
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
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <Briefcase className="size-3.5 text-[#B48652]" />
          <span className="text-[#17324D] font-bold">Client &amp; Case Management Workspace</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px]">Matter Records</span>
        </div>
        <span className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-medium">
          Live Directory
        </span>
      </div>

      {/* 4 Metrics Strip */}
      <div className="grid grid-cols-4 gap-2 p-3 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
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
        <div className="px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 text-[9.5px] text-slate-500 font-semibold flex items-center justify-between shrink-0">
          <span>RECENT CASE RECORDS ({cases.length})</span>
          <span className="text-[#B48652] flex items-center gap-1 font-mono">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Auto-previewing all {cases.length} matters
          </span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <table className="w-full table-fixed text-left text-[10px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[9px] font-semibold text-slate-400 uppercase tracking-wider h-6">
                <th className="py-1 px-3 w-[34%]">CLIENT &amp; CASE NO.</th>
                <th className="py-1 px-2.5 w-[22%]">COURT FORUM</th>
                <th className="py-1 px-2.5 w-[22%]">ASSIGNED ADVOCATE</th>
                <th className="py-1 px-2 w-[11%]">STATUS</th>
                <th className="py-1 px-3 w-[11%] text-right">PRIORITY</th>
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
                    <td className="py-1.5 px-3">
                      <span className="font-semibold text-slate-900 block group-hover:text-[#17324D] leading-tight truncate">
                        {c.client}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono block truncate">{c.caseNum}</span>
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-600 text-[9.5px] truncate whitespace-nowrap">{c.court}</td>
                    <td className="py-1.5 px-2.5 text-slate-700 font-medium text-[9.5px] truncate whitespace-nowrap">{c.advocate}</td>
                    <td className="py-1.5 px-2">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium whitespace-nowrap inline-block">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-1.5 px-3 text-right">
                      <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase whitespace-nowrap inline-block", c.priorityColor)}>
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
        <div className="border-t border-slate-100 px-3.5 py-1.5 bg-slate-50/60 shrink-0 flex items-center justify-between text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Showing {cases.length} active litigation records
          </span>
          <span className="text-[#B48652] font-mono text-[9.5px]">Live Judicial Docket Sync</span>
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
            className="absolute inset-x-3 bottom-3 top-14 bg-white rounded-xl border border-slate-200/95 shadow-2xl p-3.5 text-left z-40 flex flex-col justify-between overflow-hidden"
          >
            {/* Dossier Header */}
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-[#17324D] uppercase tracking-wider font-mono">
                    Case Dossier · {activeCase.caseNum}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/80 font-mono">
                    Privileged
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={() => {
                    setSelectedCaseId(null);
                    setHighlightedRowIndex(null);
                  }}
                  className="size-6 rounded-md flex items-center justify-center hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200/70"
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2.5">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Lead Advocate</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block truncate">{activeCase.advocate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Current Stage</span>
                  <span className="font-semibold text-blue-700 text-[10.5px] block truncate">{activeCase.stage}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Next Court Date</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block truncate">{activeCase.nextDate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Filings Bound</span>
                  <span className="font-semibold text-emerald-700 text-[10.5px] block truncate">{activeCase.filings}</span>
                </div>
              </div>

              {/* Procedural Milestone Note */}
              <div className="p-2.5 mt-2 rounded-lg bg-[#FAF8F5] border border-amber-200/70 text-[10.5px] text-slate-700 leading-relaxed">
                <strong className="text-slate-900 block mb-0.5 text-[10px] uppercase font-semibold text-[#B48652]">
                  Procedural Milestone Note:
                </strong>
                {activeCase.proceduralNote}
              </div>

              {/* Two Detail Boxes: Recent Orders & Next Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[10.5px]">
                <div className="p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-500">
                    <span>Recent Judicial Order</span>
                    <span className="text-emerald-700 font-semibold">Verified</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[10px]">
                    {activeCase.recentOrder}
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-200/70 space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-blue-900">
                    <span>Assigned Action Item</span>
                    <span className="text-blue-700 font-semibold">Urgent</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[10px]">
                    {activeCase.nextAction}
                  </p>
                </div>
              </div>

              {/* Matter Taxonomy & Privilege Strip (Completely eliminates any white space) */}
              <div className="p-2 mt-2 rounded-lg bg-slate-50/90 border border-slate-200/80 flex items-center justify-between text-[10px] text-slate-600">
                <div className="flex items-center gap-1.5 truncate">
                  <span className="font-semibold text-slate-800">Matter Taxonomy:</span>
                  <span className="text-slate-500 font-mono truncate">Commercial &gt; Infrastructure &gt; Section 9 Injunction</span>
                </div>
                <span className="shrink-0 font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70 text-[9px] font-mono">
                  Ethical Wall Active
                </span>
              </div>
            </div>

            {/* Dossier Footer */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs shrink-0 mt-1">
              <span className="text-[11px] text-slate-500 font-mono">
                Assigned Counsel: {activeCase.counsel}
              </span>
              <button
                onClick={() => {
                  setSelectedCaseId(null);
                  setHighlightedRowIndex(null);
                }}
                className="px-3.5 py-1.5 rounded-md bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold cursor-pointer shadow-2xs transition-colors"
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
      parties: "Tata Power Corporation",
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
      parties: "Reliance Retail Enterprises",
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
      parties: "Godrej Commercial Assets",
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
      parties: "Hindustan Unilever Ltd.",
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
      parties: "Larsen & Toubro EPC",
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
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <Calendar className="size-3.5 text-[#B48652]" />
          <span className="text-[#17324D] font-bold">Judicial Hearing Schedule &amp; Cause Lists</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px]">Court Appearances</span>
        </div>
        <span className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-medium">
          Daily Board Synced
        </span>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-4 gap-2 p-3 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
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

        <div className="flex-1 overflow-hidden relative">
          <table className="w-full table-fixed text-left text-[10px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[9px] font-semibold text-slate-400 uppercase tracking-wider h-6">
                <th className="py-1 px-3 w-[36%]">CASE &amp; COURT BENCH</th>
                <th className="py-1 px-2.5 w-[23%]">DATE &amp; TIME</th>
                <th className="py-1 px-2.5 w-[21%]">ASSIGNED ADVOCATE</th>
                <th className="py-1 px-3 w-[20%] text-right">HEARING STATUS</th>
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
                    <td className="py-1.5 px-2.5 text-slate-700 font-medium text-[9.5px] truncate whitespace-nowrap">{h.advocate}</td>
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

          {/* Golden click badge */}
          <div className="absolute -bottom-5 left-3 px-1.5 py-0.5 rounded bg-[#17324D] text-[#FAF8F5] text-[9px] font-mono whitespace-nowrap shadow-md border border-amber-300/40">
            {isClicking ? "Opening Hearing Dossier..." : "Inspecting Cause List..."}
          </div>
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
            className="absolute inset-x-3 bottom-3 top-14 bg-white rounded-xl border border-slate-200/95 shadow-2xl p-3.5 text-left z-40 flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-[#17324D] uppercase tracking-wider font-mono">
                    Case Dossier · {activeHearing.caseNum}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/80 font-mono">
                    Privileged
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={() => {
                    setSelectedHearingId(null);
                    setHighlightedRowIndex(null);
                  }}
                  className="size-6 rounded-md flex items-center justify-center hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200/70"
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2.5">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Lead Advocate</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block truncate">{activeHearing.advocate}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Current Stage</span>
                  <span className="font-semibold text-blue-700 text-[10.5px] block truncate">{activeHearing.stage}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Next Court Date</span>
                  <span className="font-semibold text-slate-800 text-[10.5px] block truncate">{activeHearing.time} · {activeHearing.hall}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 block">Filings Bound</span>
                  <span className="font-semibold text-emerald-700 text-[10.5px] block truncate">{activeHearing.filings}</span>
                </div>
              </div>

              {/* Procedural Milestone Note */}
              <div className="p-2.5 mt-2 rounded-lg bg-[#FAF8F5] border border-amber-200/70 text-[10.5px] text-slate-700 leading-relaxed">
                <strong className="text-slate-900 block mb-0.5 text-[10px] uppercase font-semibold text-[#B48652]">
                  Procedural Milestone Note:
                </strong>
                {activeHearing.note}
              </div>

              {/* Two Detail Boxes: Recent Judicial Order & Assigned Action Item */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[10.5px]">
                <div className="p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-500">
                    <span>Recent Judicial Order</span>
                    <span className="text-emerald-700 font-semibold">Verified</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[10px]">
                    {activeHearing.benchOrder}
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-200/70 space-y-1">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold text-blue-900">
                    <span>Assigned Action Item</span>
                    <span className="text-blue-700 font-semibold">Urgent</span>
                  </div>
                  <p className="text-slate-700 leading-snug text-[10px]">
                    {activeHearing.nextAction}
                  </p>
                </div>
              </div>

              {/* Matter Taxonomy & Privilege Strip */}
              <div className="p-2 mt-2 rounded-lg bg-slate-50/90 border border-slate-200/80 flex items-center justify-between text-[10px] text-slate-600">
                <div className="flex items-center gap-1.5 truncate">
                  <span className="font-semibold text-slate-800">Matter Taxonomy:</span>
                  <span className="text-slate-500 font-mono truncate">Judicial Hearings &gt; Daily Cause List Sync &gt; Bench Docket</span>
                </div>
                <span className="shrink-0 font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70 text-[9px] font-mono">
                  Daily Board Synced
                </span>
              </div>
            </div>

            {/* Dossier Footer */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs shrink-0 mt-1">
              <span className="text-[11px] text-slate-500 font-mono">
                Assigned Advocate: {activeHearing.advocate}
              </span>
              <button
                onClick={() => {
                  setSelectedHearingId(null);
                  setHighlightedRowIndex(null);
                }}
                className="px-3.5 py-1.5 rounded-md bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold cursor-pointer shadow-2xs transition-colors"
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
   ═════════════════════════════════════════════════════════════ */
function DocumentOcrDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDocId, setSelectedDocId] = useState<string>("DOC-1");
  const [targetedDocIndex, setTargetedDocIndex] = useState<number>(0);
  const [highlightedDocIndex, setHighlightedDocIndex] = useState<number | null>(0);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 120, y: 195 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const docRefs = useRef<(HTMLDivElement | null)[]>([]);

  interface DocumentRecord {
    id: string;
    name: string;
    caseNum: string;
    type: string;
    date: string;
    status: string;
    confidence: string;
    pages: string;
    size: string;
    statute: string;
    precedent: string;
    snippet: string;
    entities: string;
  }

  const documents: DocumentRecord[] = [
    {
      id: "DOC-1",
      name: "High Court Ad-Interim Stay Order.pdf",
      caseNum: "MP(C) 1042/2026",
      type: "Certified Order",
      date: "28 Oct 2026",
      status: "100% Processed",
      confidence: "99.8%",
      pages: "08 Pages",
      size: "1.8 MB",
      statute: "Section 9 Arbitration Act 1996",
      precedent: "Associate Builders v. DDA (2015) 3 SCC 49",
      snippet:
        "1. Issue notice to respondents. Operative order: Ad-interim stay granted restraining encashment of Bank Guarantee No. BG-8902 till next date of hearing. Registry to transmit certified order.",
      entities: "Bank Guarantee #BG-8902 · Karnataka High Court · Commercial Bench",
    },
    {
      id: "DOC-2",
      name: "Section 34 Arbitral Award Challenge.pdf",
      caseNum: "Arb. Pet. 88/2026",
      type: "Arbitration Plaint",
      date: "20 Nov 2026",
      status: "100% Processed",
      confidence: "99.4%",
      pages: "42 Pages",
      size: "6.2 MB",
      statute: "Section 34(2)(b)(ii) Public Policy Bar",
      precedent: "Ssangyong Engineering v. NHAI (2019) 15 SCC 131",
      snippet:
        "2. Arbitral tribunal committed patent illegality on the face of award by rewriting commercial terms of clause 14 contrary to express agreement. Limitation: 90 days statutory appeal window expires 28 Nov 2026.",
      entities: "Clause 14 Price Escalation · Sole Arbitrator Record · Exhibits CW-1 to CW-8",
    },
    {
      id: "DOC-3",
      name: "Commercial Division Plaint & Exhibits.pdf",
      caseNum: "CS(COMM) 512/2026",
      type: "Commercial Plaint",
      date: "12 Nov 2026",
      status: "100% Processed",
      confidence: "99.2%",
      pages: "64 Pages",
      size: "8.4 MB",
      statute: "Commercial Courts Act 2015 S. 12A",
      precedent: "Patil Automation v. Rakheja (2022) 10 SCC 1",
      snippet:
        "3. Mandatory pre-institution mediation exhausted under Section 12A. Urgent interim relief sought under Order 39 Rules 1 & 2 CPC against deceptive brand packaging similarity.",
      entities: "Trade Dress Mark #89102 · Delhi High Court · Non-Starter Mediation Report",
    },
    {
      id: "DOC-4",
      name: "Section 8 Demand Notice Reply.pdf",
      caseNum: "CP(IB) 119/2026",
      type: "Insolvency Affidavit",
      date: "08 Nov 2026",
      status: "100% Processed",
      confidence: "98.9%",
      pages: "18 Pages",
      size: "3.1 MB",
      statute: "Insolvency & Bankruptcy Code S. 8(2)(a)",
      precedent: "Mobilox Innovations v. Kirusa (2018) 1 SCC 353",
      snippet:
        "4. Pre-existing operational dispute documented prior to demand notice. Bank reconciliation statements and ledger correspondence demonstrate bona fide dispute under Section 8(2)(a).",
      entities: "NeSL Certificate #8892 · Operational Debt Ledger · Section 8 Notice Reply",
    },
    {
      id: "DOC-5",
      name: "Supreme Court Convenience Compilation.pdf",
      caseNum: "SLP(C) 18421/2026",
      type: "Paper Book Precedent",
      date: "02 Nov 2026",
      status: "100% Processed",
      confidence: "99.7%",
      pages: "86 Pages",
      size: "12.0 MB",
      statute: "Article 136 Constitution of India",
      precedent: "Indore Dev. Authority v. Manoharlal (2020) 8 SCC 129",
      snippet:
        "5. Substantial question of general public importance raised regarding statutory deemed lapse of land acquisition under Section 24(2) of Right to Fair Compensation Act 2013.",
      entities: "SCC Headnotes Bound · CJI Constitution Bench · Section 24(2) RFCTLARR",
    },
  ];

  const filteredDocs = documents.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.caseNum.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  // Helper to calculate pixel coordinate of document item in the left pane
  const getDocCoordinates = (index: number) => {
    const docEl = docRefs.current[index];
    const containerEl = containerRef.current;
    if (docEl && containerEl) {
      const docRect = docEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      return {
        x: Math.round(docRect.left - containerRect.left + docRect.width * 0.45),
        y: Math.round(docRect.top - containerRect.top + docRect.height / 2),
      };
    }
    return { x: 140, y: 195 + index * 48 };
  };

  // Continuous animation cycle: Glides directly onto document row, clicks to inspect,
  // updates preview pane with extracted OCR data, rests for reading, and moves to next document!
  useEffect(() => {
    if (isPaused) return;

    let moveTimer: NodeJS.Timeout;
    let clickTimer: NodeJS.Timeout;
    let waitTimer: NodeJS.Timeout;

    const runStep = (docIndex: number) => {
      setTargetedDocIndex(docIndex);
      setCursorVisible(true);

      const targetCoords = getDocCoordinates(docIndex);
      setCursorCoords(targetCoords);

      // 1. Once cursor arrives at document row (650ms), click it!
      clickTimer = setTimeout(() => {
        setIsClicking(true);
        setHighlightedDocIndex(docIndex);

        // 2. Select document to update OCR intelligence preview pane
        setTimeout(() => {
          setIsClicking(false);
          setSelectedDocId(documents[docIndex].id);

          // 3. Keep selected and visible for 2.8s reading time
          waitTimer = setTimeout(() => {
            // 4. Advance to next document in sequence (0 -> 1 -> ... -> length - 1 -> 0)
            const nextIndex = (docIndex + 1) % documents.length;
            moveTimer = setTimeout(() => {
              runStep(nextIndex);
            }, 300);
          }, 2800);
        }, 220);
      }, 650);
    };

    // Initial run starting at Document 0
    const initialDelay = setTimeout(() => {
      runStep(0);
    }, 450);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(moveTimer);
      clearTimeout(clickTimer);
      clearTimeout(waitTimer);
    };
  }, [isPaused, documents.length]);

  const handleManualDocClick = (docItem: DocumentRecord, index: number) => {
    setIsPaused(true);
    setTargetedDocIndex(index);
    setHighlightedDocIndex(index);
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      setSelectedDocId(docItem.id);
    }, 150);

    // Auto-resume cycle after 8s of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 8000);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between"
    >
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <FileText className="size-3.5 text-[#B48652]" />
          <span className="text-[#17324D] font-bold">Document OCR &amp; Precedent Intelligence</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px]">Bilingual OCR Normalization</span>
        </div>
        <span className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-medium">
          OCR Engine 99.8% Synced
        </span>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-4 gap-2 p-2.5 bg-slate-50/70 border-b border-slate-100 text-left shrink-0">
        {[
          { label: "Total Documents", val: "1,280", sub: "Indexed" },
          { label: "Successfully Processed", val: "1,244", sub: "Searchable" },
          { label: "Processing", val: "04", sub: "In queue" },
          { label: "Failed Extraction", val: "00", sub: "Zero errors" },
        ].map((m, i) => (
          <div key={i} className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[9px] uppercase font-bold text-slate-400 block truncate">{m.label}</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base sm:text-lg font-serif font-bold text-[#17324D]">{m.val}</span>
              <span className="text-[9px] text-slate-500 hidden sm:inline">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search Input Bar */}
      <div className="px-3.5 py-1.5 border-b border-slate-100 bg-white flex items-center gap-2 shrink-0">
        <div className="flex-1 relative flex items-center">
          <Search className="size-3.5 text-slate-400 absolute left-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search OCR extracted text, statutes, orders..."
            className="w-full pl-8 pr-3 py-1 rounded-md bg-[#FAF8F5] border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#17324D]"
          />
        </div>
        <span className="text-[9.5px] text-slate-500 font-mono shrink-0 whitespace-nowrap">
          {filteredDocs.length} of {documents.length} Files
        </span>
      </div>

      {/* Two Pane Layout: Document List on Left (5 cols), Extracted OCR Preview on Right (7 cols) - ZERO SCROLLBAR */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 overflow-hidden relative">
        {/* Document List (5 cols) */}
        <div className="sm:col-span-5 border-r border-slate-100 overflow-hidden divide-y divide-slate-100 bg-white flex flex-col justify-between">
          {filteredDocs.map((doc, index) => {
            const isSelected = highlightedDocIndex === index;
            return (
              <div
                key={doc.id}
                ref={(el) => {
                  docRefs.current[index] = el;
                }}
                onClick={() => handleManualDocClick(doc, index)}
                className={cn(
                  "p-2 sm:p-2.5 transition-colors cursor-pointer text-left select-none",
                  isSelected
                    ? "bg-amber-100/90 border-l-2 border-[#B48652] shadow-2xs"
                    : "hover:bg-slate-50"
                )}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 truncate pr-1 block leading-tight">
                    {doc.name}
                  </span>
                  <span className="text-[8.5px] font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 shrink-0 whitespace-nowrap inline-block">
                    {doc.confidence}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-500 mt-1 font-mono">
                  <span className="truncate">{doc.caseNum}</span>
                  <span className="truncate whitespace-nowrap text-slate-600 font-sans">{doc.type}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* OCR Preview Pane (7 cols) with Live Updated Content */}
        <div className="sm:col-span-7 p-3 bg-slate-50/50 flex flex-col justify-between overflow-hidden text-left">
          <div className="space-y-2 text-xs">
            {/* Preview Header */}
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#17324D] font-mono">
                  OCR Intelligence · {activeDoc.id}
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap">
                {activeDoc.pages} · {activeDoc.size}
              </span>
            </div>

            {/* Extracted Legal Entities Box */}
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                Extracted Legal Entities:
              </span>
              <div className="p-2 rounded bg-white border border-slate-200 space-y-1 text-[10px]">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-slate-500 font-mono text-[9px] shrink-0">Statute Provision:</span>
                  <strong className="text-slate-800 truncate text-right font-medium">{activeDoc.statute}</strong>
                </div>
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-slate-500 font-mono text-[9px] shrink-0">Cited SCC Precedent:</span>
                  <strong className="text-blue-800 truncate text-right font-medium">{activeDoc.precedent}</strong>
                </div>
              </div>
            </div>

            {/* Extracted OCR Paragraph Text with Legal Highlighter Effect */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">
                  Extracted OCR Transcript:
                </span>
                <span className="text-[8.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                  {activeDoc.confidence} Confidence
                </span>
              </div>
              <div className="p-2.5 rounded bg-white border border-amber-200/90 text-[10.5px] font-mono text-slate-800 leading-relaxed shadow-2xs">
                {activeDoc.snippet}
              </div>
            </div>

            {/* Extracted Entities Tag Strip */}
            <div className="p-1.5 rounded bg-slate-100/80 border border-slate-200/70 text-[9.5px] text-slate-600 flex items-center justify-between">
              <span className="font-semibold text-slate-700 truncate pr-1">Entities:</span>
              <span className="text-slate-500 font-mono truncate text-[9px]">{activeDoc.entities}</span>
            </div>
          </div>

          {/* Bottom Compliance & Search Status Strip */}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500 shrink-0">
            <span className="font-mono text-emerald-700 font-bold flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Full-Text Indexed
            </span>
            <span className="text-slate-400 text-[9px] font-mono">Section 63 BNSS Compliant</span>
          </div>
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

          {/* Golden click badge */}
          <div className="absolute -bottom-5 left-3 px-1.5 py-0.5 rounded bg-[#17324D] text-[#FAF8F5] text-[9px] font-mono whitespace-nowrap shadow-md border border-amber-300/40">
            {isClicking ? "Extracting Entities..." : "Inspecting OCR Record..."}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 04: LEGAL INTELLIGENCE & ECOURTS
   ═════════════════════════════════════════════════════════════ */
function LegalIntelligenceDashboard() {
  const [selectedCnrIndex, setSelectedCnrIndex] = useState(0);

  const sampleCases = [
    {
      cnr: "KAR-HC-2026-0042",
      court: "High Court of Karnataka",
      bench: "Commercial Division · Hall 4 · Justice Deshmukh",
      caseNum: "WP(C) 1042/2026",
      petitioner: "Aarav Infrastructure Ltd.",
      respondent: "State of Karnataka & Anr.",
      stage: "Admission & Interim Injunction",
      lastDate: "14 October 2026",
      nextDate: "30 October 2026",
      causeListItem: "Item #12 on Supplementary Board",
      latestOrder:
        "Ad-interim stay on bank guarantee invocation granted till next listing date. Respondent directed to file statement of objections within 2 weeks.",
    },
    {
      cnr: "DL-HC-2026-0891",
      court: "High Court of Delhi",
      bench: "Commercial Court Hall 09 · Justice V. K. Rao",
      caseNum: "CS(COMM) 512/2026",
      petitioner: "Reliance Retail Enterprises",
      respondent: "Union of India & Anr.",
      stage: "Final Arguments",
      lastDate: "18 November 2026",
      nextDate: "02 December 2026",
      causeListItem: "Item #14 Called — Hearing in Progress",
      latestOrder:
        "Rejoinder accepted on record. Oral arguments commenced by Senior Counsel on public policy grounds under Section 34. List continues at 2:15 PM.",
    },
    {
      cnr: "MH-HC-2026-0412",
      court: "High Court of Bombay",
      bench: "Original Side · Hall 12 · Justice M. G. Phadke",
      caseNum: "Arb. Pet. 88/2026",
      petitioner: "Tata Power Corporation",
      respondent: "EPC Infrastructure Ltd.",
      stage: "Evidence Deposition",
      lastDate: "04 November 2026",
      nextDate: "28 November 2026",
      causeListItem: "Item #22 Pass-Over till Afternoon Session",
      latestOrder:
        "Commissioner report on technical cross-examination taken on file. Direction issued to exchange witness affidavits 48 hours prior to hearing.",
    },
  ];

  const currentCase = sampleCases[selectedCnrIndex];

  return (
    <div className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between">
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <Radio className="size-3.5 text-emerald-600 animate-pulse" />
          <span className="text-[#17324D] font-bold">National eCourts &amp; Judicial Data Grid Intelligence</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px]">CNR Lookup</span>
        </div>
        {/* Prominent Simulated Preview Notice required by constraint */}
        <span className="text-[9.5px] text-amber-900 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded font-mono font-medium">
          Simulated Preview Data · CIS 3.2 Model
        </span>
      </div>

      {/* CNR Quick-Search Bar */}
      <div className="p-3 bg-slate-50 border-b border-slate-100 space-y-2">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative flex items-center">
            <Search className="size-3.5 text-slate-400 absolute left-2.5" />
            <input
              type="text"
              readOnly
              value={currentCase.cnr}
              className="w-full pl-8 pr-3 py-1.5 rounded-md bg-white border border-slate-200 font-mono text-xs font-bold text-[#17324D]"
            />
          </div>
          <span className="text-[10px] text-emerald-800 bg-emerald-100 font-bold px-2 py-1.5 rounded font-mono">
            CNR Validated
          </span>
        </div>

        {/* Quick Sample CNR Buttons */}
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="text-slate-400 uppercase font-bold text-[9px] shrink-0">Sample CNRs:</span>
          {sampleCases.map((sc, i) => (
            <button
              key={sc.cnr}
              onClick={() => setSelectedCnrIndex(i)}
              className={cn(
                "px-2 py-0.5 rounded font-mono transition-colors cursor-pointer",
                selectedCnrIndex === i
                  ? "bg-[#17324D] text-white font-bold"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              )}
            >
              {sc.cnr}
            </button>
          ))}
        </div>
      </div>

      {/* Main Case Intelligence Grid */}
      <div className="p-4 flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden space-y-3 text-left">
        {/* Court & Bench */}
        <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-200">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#17324D] text-[12px]">{currentCase.court}</span>
            <span className="text-[10px] text-blue-700 font-mono font-bold">{currentCase.caseNum}</span>
          </div>
          <p className="text-[10.5px] text-slate-600 mt-0.5">{currentCase.bench}</p>
        </div>

        {/* Parties & Stage */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 block">Parties to Suit</span>
            <p className="font-semibold text-slate-800 text-[11px] mt-0.5 leading-snug">
              {currentCase.petitioner} <br />
              <span className="text-slate-400 text-[10px] font-normal">vs.</span> {currentCase.respondent}
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 block">Procedural Stage</span>
            <p className="font-semibold text-blue-700 text-[11px] mt-0.5 leading-snug">{currentCase.stage}</p>
            <span className="text-[9.5px] text-emerald-700 font-mono block mt-1">
              Cause List: {currentCase.causeListItem}
            </span>
          </div>
        </div>

        {/* Last vs Next Hearing Dates */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2 rounded bg-slate-50 border border-slate-200">
            <span className="text-[9px] uppercase font-bold text-slate-400 block">Last Hearing Date</span>
            <span className="font-semibold text-slate-700 text-[11px] font-mono">{currentCase.lastDate}</span>
          </div>
          <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
            <span className="text-[9px] uppercase font-bold text-emerald-800 block">Next Hearing Date</span>
            <span className="font-bold text-emerald-900 text-[11px] font-mono">{currentCase.nextDate}</span>
          </div>
        </div>

        {/* Latest Order Information */}
        <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs space-y-1">
          <div className="flex items-center justify-between">
            <strong className="text-slate-800 text-[10.5px]">Latest Court Order Summary:</strong>
            <span className="text-[9px] text-slate-400 font-mono">Verified Operative Order</span>
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed font-sans">{currentCase.latestOrder}</p>
        </div>
      </div>

      {/* Footer Pill */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-500">
        <span className="font-mono">Cause lists verified daily at 08:30 AM</span>
        <span className="text-emerald-700 font-bold font-mono">100% Automated Crawler Sync</span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 05: ROLE-BASED ACCESS CONTROL
   ═════════════════════════════════════════════════════════════ */
function RoleAccessDashboard() {
  const [selectedRole, setSelectedRole] = useState<
    "Super Admin" | "Admin" | "Advocate" | "Associate Advocate" | "Legal Staff" | "Client"
  >("Super Admin");

  const rolesConfig: Record<
    string,
    {
      badge: string;
      description: string;
      permissions: { name: string; allowed: boolean; note: string }[];
    }
  > = {
    "Super Admin": {
      badge: "Full Firm Governance",
      description: "Managing partner with complete authority across billings, users, and audit logs.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Full master edit & archival rights" },
        { name: "Partner Billing & Fee Ledgers", allowed: true, note: "Complete partner realization visibility" },
        { name: "Draft Pleading Sign-Off", allowed: true, note: "Lock & release registry filing token" },
        { name: "Immutable Audit Trail", allowed: true, note: "Inspect all user logins & file access logs" },
      ],
    },
    Admin: {
      badge: "Chamber Operations Lead",
      description: "Senior chamber manager overseeing matter allocation, court listings, and filings.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Full matter record & filing access" },
        { name: "Partner Billing & Fee Ledgers", allowed: false, note: "Strictly hidden behind partner wall" },
        { name: "Draft Pleading Sign-Off", allowed: true, note: "Prepare filings for partner digital signature" },
        { name: "Immutable Audit Trail", allowed: true, note: "Inspect chamber document edits" },
      ],
    },
    Advocate: {
      badge: "Lead Arguing Counsel",
      description: "Senior advocate or partner running courtroom oral arguments and briefing books.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Full case workspace & research dossiers" },
        { name: "Partner Billing & Fee Ledgers", allowed: true, note: "Personal advocacy fee entitlement visible" },
        { name: "Draft Pleading Sign-Off", allowed: true, note: "Direct court filing sign-off permission" },
        { name: "Immutable Audit Trail", allowed: false, note: "Restricted to assigned matter logs" },
      ],
    },
    "Associate Advocate": {
      badge: "Drafting & Research Team",
      description: "Junior advocate or researcher handling case summaries, citations, and draft petitions.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Assigned matters only · Research access" },
        { name: "Partner Billing & Fee Ledgers", allowed: false, note: "Completely masked and isolated" },
        { name: "Draft Pleading Sign-Off", allowed: false, note: "Drafts submitted for partner review" },
        { name: "Immutable Audit Trail", allowed: false, note: "No firm-wide audit access" },
      ],
    },
    "Legal Staff": {
      badge: "Registry & Clerk Desk",
      description: "Court clerk and administrative staff managing registry diary filings and stamps.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Diary number, court fee & filing uploads" },
        { name: "Partner Billing & Fee Ledgers", allowed: false, note: "Completely masked" },
        { name: "Draft Pleading Sign-Off", allowed: false, note: "Registry physical/electronic filing upload" },
        { name: "Immutable Audit Trail", allowed: false, note: "No audit permissions" },
      ],
    },
    Client: {
      badge: "Litigant / Corporate GC",
      description: "Authenticated corporate client with read-only visibility into their active files.",
      permissions: [
        { name: "Case & Matter Records", allowed: true, note: "Only authorized matters · Ethical wall active" },
        { name: "Partner Billing & Fee Ledgers", allowed: false, note: "Only approved invoices visible" },
        { name: "Draft Pleading Sign-Off", allowed: false, note: "Unfiled drafts strictly hidden" },
        { name: "Immutable Audit Trail", allowed: false, note: "No internal audit visibility" },
      ],
    },
  };

  const users = [
    { name: "Rajeshwar Sharma", role: "Super Admin", matters: "All 86 Matters", level: "Full Master Access", status: "Active" },
    { name: "Priya Sharma", role: "Advocate", matters: "12 Matters", level: "Counsel Access", status: "Active" },
    { name: "Kunal Verma", role: "Associate Advocate", matters: "6 Matters", level: "Drafting Only", status: "Active" },
    { name: "Ramesh Clerk", role: "Legal Staff", matters: "Registry Desk", level: "Clerk Diary", status: "Active" },
  ];

  const currentRoleConfig = rolesConfig[selectedRole];

  return (
    <div className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between">
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <Shield className="size-3.5 text-blue-600" />
          <span className="text-[#17324D] font-bold">Role-Based Access Control &amp; Ethical Walls</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px]">Permission Matrix</span>
        </div>
        <span className="text-[10px] text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded font-mono font-medium">
          6 Roles Configured
        </span>
      </div>

      {/* 4 Metrics Strip */}
      <div className="grid grid-cols-4 gap-2 p-3 bg-slate-50/70 border-b border-slate-100 text-left">
        {[
          { label: "Total Users", val: "34", sub: "Firm roster" },
          { label: "Active Users", val: "32", sub: "Session valid" },
          { label: "Roles Configured", val: "06", sub: "RBAC active" },
          { label: "Restricted Matters", val: "05", sub: "Ethical wall" },
        ].map((m, i) => (
          <div key={i} className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 block truncate">{m.label}</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base sm:text-lg font-serif font-bold text-[#17324D]">{m.val}</span>
              <span className="text-[9px] text-slate-500 hidden sm:inline">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Role Switcher Tabs */}
      <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-[10px]">
        <span className="text-slate-400 uppercase font-bold text-[9px] shrink-0">Preview Role:</span>
        {(
          ["Super Admin", "Admin", "Advocate", "Associate Advocate", "Legal Staff", "Client"] as const
        ).map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRole(r)}
            className={cn(
              "px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer",
              selectedRole === r
                ? "bg-[#17324D] text-white font-bold shadow-2xs"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
            )}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Main Permissions Inspection Grid */}
      <div className="p-3.5 flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden space-y-2.5 text-left text-xs">
        <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#17324D] text-[12px]">{selectedRole}</span>
              <span className="text-[9.5px] px-2 py-0.2 rounded bg-blue-100 text-blue-800 font-medium">
                {currentRoleConfig.badge}
              </span>
            </div>
            <p className="text-[10.5px] text-slate-600 mt-0.5">{currentRoleConfig.description}</p>
          </div>
          <span className="text-[9px] font-mono text-slate-400 hidden sm:inline">Simulation Preview Only</span>
        </div>

        {/* 4 Permissions Matrix Rows */}
        <div className="space-y-1.5">
          {currentRoleConfig.permissions.map((p, i) => (
            <div
              key={i}
              className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between text-[11px]"
            >
              <div className="flex items-center gap-2">
                {p.allowed ? (
                  <Check className="size-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <X className="size-3.5 text-rose-500 shrink-0" />
                )}
                <span className="font-semibold text-slate-800">{p.name}</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">{p.note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* User Management Footer Bar */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-500">
        <span className="font-mono">User roster: 34 active chamber accounts</span>
        <span className="text-emerald-700 font-bold font-mono">100% Granular Privilege Control</span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   DASHBOARD 06: COMMUNICATION
   WhatsApp-inspired professional legal messaging interface
   ═════════════════════════════════════════════════════════════ */
function CommunicationDashboard() {
  const [activeChannelId, setActiveChannelId] = useState("CH-1");
  const [messages, setMessages] = useState([
    {
      id: 1,
      channelId: "CH-1",
      sender: "Adv. Priya Sharma (Senior Counsel)",
      text: "Good morning team, the advance cause list for Karnataka HC is released. We are listed as Item #12 before Court Hall 4.",
      time: "10:15 AM",
      isSelf: false,
      read: true,
      hasAttachment: false,
    },
    {
      id: 2,
      channelId: "CH-1",
      sender: "Adv. Priya Sharma",
      text: "Attachment: Karnataka High Court Daily Cause List 30-Oct.pdf (1.8 MB)",
      time: "10:16 AM",
      isSelf: false,
      read: true,
      hasAttachment: true,
    },
    {
      id: 3,
      channelId: "CH-1",
      sender: "You (Associate Lead)",
      text: "Received Adv. Priya. I have indexed the oral argument compilation and bookmarked the Associate Builders precedent citations.",
      time: "10:22 AM",
      isSelf: true,
      read: true,
      hasAttachment: false,
    },
    {
      id: 4,
      channelId: "CH-1",
      sender: "Adv. Priya Sharma",
      text: "Excellent. Please share the certified true copy of the stay order with the corporate client on their portal.",
      time: "10:25 AM",
      isSelf: false,
      read: true,
      hasAttachment: false,
    },
  ]);

  const [inputMsg, setInputMsg] = useState("");

  const channels = [
    {
      id: "CH-1",
      name: "Aarav v. State Litigation Team",
      unread: 0,
      lastMsg: "Shared stay order with corporate client",
      time: "10:25 AM",
      type: "Group · 4 members",
      matter: "KAR-HC-2026-0042",
    },
    {
      id: "CH-2",
      name: "Adv. Rajeshwar Sharma (Managing Partner)",
      unread: 1,
      lastMsg: "Review Section 37 appeal limitation draft",
      time: "09:40 AM",
      type: "Direct Counsel",
      matter: "Arb. Pet. 88/2026",
    },
    {
      id: "CH-3",
      name: "Aarav Infra Corporate GC Desk",
      unread: 0,
      lastMsg: "Certified court order dispatch confirmed",
      time: "Yesterday",
      type: "Client Portal Chat",
      matter: "Corporate Litigant",
    },
    {
      id: "CH-4",
      name: "Chamber Registry Clerk Desk",
      unread: 0,
      lastMsg: "Court fee e-challan receipt uploaded",
      time: "Yesterday",
      type: "Registry Clerk",
      matter: "Patiala House",
    },
  ];

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    const newMsg = {
      id: Date.now(),
      channelId: activeChannelId,
      sender: "You (Associate Lead)",
      text: inputMsg,
      time: "Just now",
      isSelf: true,
      read: true,
      hasAttachment: false,
    };
    setMessages([...messages, newMsg]);
    setInputMsg("");
  };

  const currentChannel = channels.find((c) => c.id === activeChannelId) || channels[0];
  const channelMessages = messages.filter((m) => m.channelId === activeChannelId);

  return (
    <div className="relative w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col justify-between">
      {/* Top Header */}
      <div className="border-b border-slate-100 px-3.5 py-2.5 bg-white shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-xs">
          <MessageSquare className="size-3.5 text-emerald-600" />
          <span className="text-[#17324D] font-bold">Case-Linked Legal Messaging &amp; Document Sharing</span>
          <ChevronRight className="size-3 text-slate-400" />
          <span className="text-slate-400 text-[11px] font-mono">Privilege Protected</span>
        </div>
        <span className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-medium flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Secure Chamber Chat
        </span>
      </div>

      {/* Two-Pane WhatsApp Style: Channel List on Left, Active Chat on Right */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
        {/* Channel Sidebar (4.5 cols) */}
        <div className="sm:col-span-4 border-r border-slate-100 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden divide-y divide-slate-100 bg-slate-50/40">
          <div className="p-2 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
            Case Conversations ({channels.length})
          </div>
          {channels.map((ch) => {
            const isSelected = ch.id === activeChannelId;
            return (
              <div
                key={ch.id}
                onClick={() => setActiveChannelId(ch.id)}
                className={cn(
                  "p-2.5 transition-colors cursor-pointer text-left select-none",
                  isSelected ? "bg-white border-l-2 border-[#17324D] shadow-2xs" : "hover:bg-slate-100/60"
                )}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 truncate pr-1 block leading-tight">{ch.name}</span>
                  <span className="text-[9px] font-mono text-slate-400 shrink-0">{ch.time}</span>
                </div>
                <p className="text-[10px] text-slate-500 truncate mt-0.5">{ch.lastMsg}</p>
                <span className="text-[8.5px] font-mono text-slate-400 block mt-1">{ch.type}</span>
              </div>
            );
          })}
        </div>

        {/* Chat Message Window (7.5 cols) */}
        <div className="sm:col-span-8 flex flex-col justify-between bg-white text-left overflow-hidden">
          {/* Active Chat Header */}
          <div className="px-3.5 py-2 border-b border-slate-100 bg-[#FAF8F5] flex items-center justify-between shrink-0">
            <div>
              <span className="font-bold text-slate-900 text-xs block leading-tight">{currentChannel.name}</span>
              <span className="text-[9.5px] text-slate-500 font-mono">Bound to CNR: {currentChannel.matter}</span>
            </div>
            <span className="text-[9.5px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-medium">
              E2E Encrypted
            </span>
          </div>

          {/* Messages Flow */}
          <div className="p-3 flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden space-y-2.5 bg-slate-50/30">
            {channelMessages.map((msg) => (
              <div
                key={msg.id}
                className={cn("flex flex-col max-w-[85%] text-xs", msg.isSelf ? "ml-auto items-end" : "mr-auto items-start")}
              >
                {!msg.isSelf && (
                  <span className="text-[9.5px] font-semibold text-slate-500 mb-0.5 pl-1">{msg.sender}</span>
                )}
                <div
                  className={cn(
                    "p-2.5 rounded-xl shadow-2xs leading-relaxed text-[11px]",
                    msg.isSelf
                      ? "bg-[#17324D] text-white rounded-br-xs"
                      : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs"
                  )}
                >
                  {msg.hasAttachment ? (
                    <div className="flex items-center gap-2 p-1 bg-black/10 rounded">
                      <FileText className="size-4 shrink-0 text-[#B48652]" />
                      <span className="font-mono text-[10px] underline">{msg.text}</span>
                    </div>
                  ) : (
                    <span>{msg.text}</span>
                  )}
                  <div
                    className={cn(
                      "flex items-center justify-end gap-1 text-[8.5px] mt-1 font-mono",
                      msg.isSelf ? "text-white/70" : "text-slate-400"
                    )}
                  >
                    <span>{msg.time}</span>
                    {msg.isSelf && <CheckCheck className="size-3 text-cyan-300" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Response Pills & Input Bar */}
          <div className="p-2.5 border-t border-slate-100 bg-white space-y-2 shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto text-[9.5px]">
              <span className="text-slate-400 uppercase font-bold text-[8.5px] shrink-0">Quick Reply:</span>
              {[
                "Received and verified",
                "Filing completed with Registry",
                "Shared with corporate client",
              ].map((qr, i) => (
                <button
                  key={i}
                  onClick={() => setInputMsg(qr)}
                  className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap cursor-pointer transition-colors"
                >
                  {qr}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="size-7 rounded-md flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Attach Document"
              >
                <Paperclip className="size-3.5" />
              </button>
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type confidential case message or dispatch note..."
                className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#17324D]"
              />
              <button
                type="button"
                onClick={handleSendMessage}
                className="size-7 rounded-md bg-[#17324D] hover:bg-[#102438] text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                title="Send Message"
              >
                <Send className="size-3 text-[#B48652]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
  dashboardComponent: React.ComponentType;
}

const FEATURES: FeatureItem[] = [
  {
    id: "feature-01",
    categoryLabel: "CLIENT & CASE MANAGEMENT",
    navLabel: "Client & Case Management",
    headline: "Manage every client and case in one workspace.",
    description:
      "Centralize client information, matter records, case creation, advocate assignments, case stages and priorities in one organized workspace.",
    highlights: [
      "Client registration and profile management.",
      "Case creation and matter tracking.",
      "Advocate assignment and case ownership.",
      "Case status, priority and milestone tracking.",
    ],
    dashboardComponent: CaseManagementDashboard,
  },
  {
    id: "feature-02",
    categoryLabel: "HEARING UPDATES",
    navLabel: "Hearing Updates",
    headline: "Never miss a hearing or critical court date.",
    description:
      "Track hearing schedules, previous proceedings, upcoming court dates, hearing outcomes and important procedural updates.",
    highlights: [
      "Upcoming hearing calendar.",
      "Previous hearing history.",
      "Next hearing date tracking.",
      "Hearing reminders and court order updates.",
    ],
    dashboardComponent: HearingUpdatesDashboard,
  },
  {
    id: "feature-03",
    categoryLabel: "DOCUMENT OCR & MANAGEMENT",
    navLabel: "Document OCR & Management",
    headline: "Turn legal documents into searchable information.",
    description:
      "Upload legal documents, extract their contents using OCR, organize records and make important case information searchable.",
    highlights: [
      "PDF and image document uploads.",
      "OCR text extraction.",
      "Document classification and indexing.",
      "Searchable document records and extraction status.",
    ],
    dashboardComponent: DocumentOcrDashboard,
  },
  {
    id: "feature-04",
    categoryLabel: "LEGAL INTELLIGENCE & ECOURTS",
    navLabel: "Legal Intelligence & eCourts",
    headline: "Stay informed with live court intelligence.",
    description:
      "Access case-related legal intelligence, court updates and eCourts information through a centralized interface.",
    highlights: [
      "CNR-based case search.",
      "Live case status and proceedings.",
      "Court orders and judgments.",
      "Cause lists and hearing updates.",
    ],
    dashboardComponent: LegalIntelligenceDashboard,
  },
  {
    id: "feature-05",
    categoryLabel: "ROLE-BASED ACCESS CONTROL",
    navLabel: "Role-Based Access Control",
    headline: "The right information for the right person.",
    description:
      "Control access to sensitive legal information through role-based permissions, matter-level restrictions and secure user management.",
    highlights: [
      "Role-based permissions.",
      "Advocate and staff access management.",
      "Restricted matter confidentiality.",
      "Secure document and case access.",
    ],
    dashboardComponent: RoleAccessDashboard,
  },
  {
    id: "feature-06",
    categoryLabel: "COMMUNICATION",
    navLabel: "Communication",
    headline: "Keep every legal conversation connected.",
    description:
      "Connect advocates, associates, staff and clients through centralized case-linked communication and secure document sharing.",
    highlights: [
      "Real-time messaging.",
      "Single and group conversations.",
      "Message read receipts.",
      "PDF, image and document sharing.",
    ],
    dashboardComponent: CommunicationDashboard,
  },
];

export function LegalXFeaturesShowcase() {
  const featureAnchors: Record<string, string[]> = {
    "feature-01": ["matters", "clients", "case-management"],
    "feature-02": ["hearings", "dates", "calendar"],
    "feature-03": ["documents", "ocr", "document-ocr"],
    "feature-04": ["ecourts", "intelligence", "live-sync"],
    "feature-05": ["roles", "rbac", "permissions", "operations"],
    "feature-06": ["communication", "messages", "chat"],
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
                    "lg:col-span-5 space-y-6 text-left order-1",
                    isEven ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <div className="space-y-3">
                    <motion.span
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1, ease: framerEase }}
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] block"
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
                      className="text-base sm:text-[15.5px] text-[#657078] leading-relaxed font-normal"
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
                    className="space-y-3 pt-2"
                  >
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-[13.5px] text-slate-800">
                        <span className="size-2 rounded-full bg-[#B48652] shrink-0 mt-1.5" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.38, ease: framerEase }}
                    className="pt-3 flex flex-wrap items-center gap-3"
                  >
                    <a
                      href="/login?mode=signup"
                      className="inline-flex items-center gap-2 bg-[#17324D] hover:bg-[#102438] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg shadow-2xs transition-all cursor-pointer"
                    >
                      <span>Start Free Trial</span>
                      <ArrowRight className="size-3.5 text-white" />
                    </a>
                    <a
                      href="/company#contact"
                      className="inline-flex items-center gap-2 border border-[#D8DDD9] hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-all cursor-pointer"
                    >
                      <span>Contact Us</span>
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
