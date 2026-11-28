"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  CheckCircle2,
  Calendar,
  Clock,
  Shield,
  ShieldCheck,
  RefreshCw,
  Eye,
  AlertTriangle,
  Scale,
  Users,
  ChevronRight,
  ExternalLink,
  Lock,
  Sparkles,
  ArrowRight,
  Download,
  Building,
  Radio,
  FileCheck,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

const SHARED_CARD_CONTAINER =
  "relative w-full min-h-[460px] lg:h-[490px] rounded-2xl bg-[#F0EBE1] border border-[#DDD5C7] p-3 sm:p-5 select-none shadow-sm overflow-hidden flex flex-col justify-between";

/* ─────────────────────────────────────────────────────────────
   DEMO 1: MATTER WORKSPACE & CASE LIFECYCLE
   ───────────────────────────────────────────────────────────── */
export function MatterDemoCard() {
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "hearings" | "documents" | "team">("overview");
  const [tasks, setTasks] = useState([
    { id: 1, text: "File Counter-Affidavit in Registry", done: true, due: "Completed yesterday" },
    { id: 2, text: "Serve certified copy to Senior Counsel", done: true, due: "Completed today" },
    { id: 3, text: "Prepare oral argument compilation book", done: false, due: "Due tomorrow, 4:00 PM" },
    { id: 4, text: "Client briefing call on interim injunction", done: false, due: "Due 30 Nov, 11:00 AM" },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Top Chamber Window Bar */}
      <div className="bg-white rounded-xl border border-[#D5CDBD] p-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-serif font-bold text-slate-900">
              Aarav Infrastructure Ltd. v. State of Karnataka &amp; Anr.
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-mono font-semibold">
            CNR: KAR-HC-2026-0042
          </span>
        </div>

        {/* Matter Sub-tabs */}
        <div className="flex items-center gap-2 pt-2 text-[11px] font-medium overflow-x-auto">
          {[
            { id: "overview", label: "Overview" },
            { id: "hearings", label: "Hearings (3)" },
            { id: "documents", label: "Documents (14)" },
            { id: "team", label: "Team (4)" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={cn(
                "px-2.5 py-1 rounded-md transition-all cursor-pointer",
                activeSubTab === tab.id
                  ? "bg-[#17324D] text-white font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="my-2.5 flex-1 bg-white rounded-xl border border-[#D5CDBD] p-4 shadow-2xs overflow-y-auto max-h-[300px]">
        <AnimatePresence mode="wait">
          {activeSubTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-3.5 text-left"
            >
              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-100">
                  <span className="text-[10px] text-slate-500 block">Forum</span>
                  <span className="font-semibold text-slate-800 text-[11px]">High Court of Karnataka</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-100">
                  <span className="text-[10px] text-slate-500 block">Stage</span>
                  <span className="font-semibold text-blue-700 text-[11px]">Admission / Injunction</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-100">
                  <span className="text-[10px] text-slate-500 block">Lead Counsel</span>
                  <span className="font-semibold text-slate-800 text-[11px]">Adv. Priya Sharma</span>
                </div>
              </div>

              {/* Interactive Checklist */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-slate-800">
                    Procedural Milestones ({completedCount}/{tasks.length})
                  </span>
                  <span className="text-[10px] text-[#B48652] font-semibold">Click to toggle</span>
                </div>
                <div className="space-y-1.5">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex items-center justify-between p-2 rounded-lg border text-xs cursor-pointer transition-all",
                        task.done
                          ? "bg-emerald-50/60 border-emerald-200 text-slate-700"
                          : "bg-white border-slate-200 text-slate-800 hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className={cn(
                            "size-4 shrink-0 transition-colors",
                            task.done ? "text-emerald-600 fill-emerald-100" : "text-slate-300"
                          )}
                        />
                        <span className={cn(task.done && "line-through text-slate-500")}>{task.text}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{task.due}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === "hearings" && (
            <motion.div
              key="hearings"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-2 text-left text-xs"
            >
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-900">Next Court Listing · Item #12</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-200 text-blue-800 text-[10px] font-bold">Upcoming</span>
                </div>
                <p className="text-[11px] text-blue-800 mt-1">Court Hall 4 · Hon&apos;ble Justice Deshmukh · 30 Oct 2026</p>
                <p className="text-[10px] text-blue-600 mt-0.5">Purpose: Senior Counsel arguments on interim injunction stay</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-semibold text-slate-700 block">Previous Listing (14 Oct 2026)</span>
                <p className="text-[11px] text-slate-600">Respondent granted 2 weeks to file counter-affidavit. Ad interim stay extended.</p>
              </div>
            </motion.div>
          )}

          {activeSubTab === "documents" && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-2 text-left text-xs"
            >
              {[
                { name: "Writ Petition (Civil) Main Index.pdf", size: "4.2 MB", tag: "Pleadings", date: "12 Oct" },
                { name: "Certified Order Copy — Ad Interim Stay.pdf", size: "1.1 MB", tag: "Court Order", date: "14 Oct" },
                { name: "Vakalatnama & Advocate Welfare Stamp.pdf", size: "840 KB", tag: "Filing", date: "09 Oct" },
              ].map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2">
                    <FileText className="size-4 text-[#B48652]" />
                    <span className="font-medium text-slate-800">{doc.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{doc.size}</span>
                </div>
              ))}
            </motion.div>
          )}

          {activeSubTab === "team" && (
            <motion.div
              key="team"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-2 text-left text-xs"
            >
              {[
                { name: "Adv. Priya Sharma", role: "Lead Arguing Counsel", access: "Full Master Access" },
                { name: "Kunal Verma", role: "Senior Associate (Briefing)", access: "Drafting & Filing" },
                { name: "Sanya Mehta", role: "Junior Research Associate", access: "Research & Index" },
                { name: "Ramesh Clerk", role: "High Court Registry Clerk", access: "Registry Diary" },
              ].map((member, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-semibold text-slate-800 block">{member.name}</span>
                    <span className="text-[10px] text-slate-500">{member.role}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-200/80 text-[10px] text-slate-700 font-medium">{member.access}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Status Pill */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/80 border border-[#D5CDBD] text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="size-2 rounded-full bg-emerald-500" />
          Live chamber workspace synchronized
        </span>
        <span className="text-[10px] text-[#17324D] font-bold">1 Matter · 4 Advocates · Zero Lost Context</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DEMO 2: ECOURTS LIVE SYNC & CNR BINDING
   ───────────────────────────────────────────────────────────── */
export function EcourtsDemoCard() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedCnr, setSelectedCnr] = useState("DL-HC-2026-0891");
  const [lastSyncTime, setLastSyncTime] = useState("2 mins ago");

  const cnrList = [
    { cnr: "DL-HC-2026-0891", court: "High Court of Delhi", item: "Item #14", status: "Bench Hearing Active", color: "emerald" },
    { cnr: "MH-HC-2026-0412", court: "Bombay High Court", item: "Item #28", status: "Pass-Over Requested", color: "amber" },
    { cnr: "KA-HC-2026-0042", court: "High Court of Karnataka", item: "Item #06", status: "Stay Order Uploaded", color: "blue" },
  ];

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSyncTime("Just now");
    }, 1200);
  };

  const activeCnrData = cnrList.find((c) => c.cnr === selectedCnr) || cnrList[0];

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-[#D5CDBD] p-3 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Radio className="size-3.5 text-emerald-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              National eCourts CIS 3.2 Live Integration
            </span>
          </div>
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#17324D] hover:bg-[#102438] text-white text-[11px] font-semibold transition-all cursor-pointer shadow-2xs"
          >
            <RefreshCw className={cn("size-3", isSyncing && "animate-spin")} />
            <span>{isSyncing ? "Syncing..." : "Sync Now"}</span>
          </button>
        </div>

        {/* Quick CNR Switcher */}
        <div className="pt-2 flex items-center gap-2 overflow-x-auto text-[11px]">
          <span className="text-slate-400 text-[10px] uppercase font-bold shrink-0">Bound CNRs:</span>
          {cnrList.map((c) => (
            <button
              key={c.cnr}
              onClick={() => setSelectedCnr(c.cnr)}
              className={cn(
                "px-2.5 py-0.5 rounded-md font-mono text-[10.5px] transition-all cursor-pointer",
                selectedCnr === c.cnr
                  ? "bg-[#B48652] text-white font-bold"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {c.cnr}
            </button>
          ))}
        </div>
      </div>

      {/* Main Cause List Simulation */}
      <div className="my-2.5 flex-1 bg-white rounded-xl border border-[#D5CDBD] p-4 shadow-2xs text-left">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-3">
          <div>
            <h4 className="text-xs font-bold text-slate-900">{activeCnrData.court}</h4>
            <p className="text-[10px] text-slate-500 font-mono">CNR: {activeCnrData.cnr} · Synced: {lastSyncTime}</p>
          </div>
          <span
            className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
              activeCnrData.color === "emerald" && "bg-emerald-50 text-emerald-800 border border-emerald-200",
              activeCnrData.color === "amber" && "bg-amber-50 text-amber-800 border border-amber-200",
              activeCnrData.color === "blue" && "bg-blue-50 text-blue-800 border border-blue-200"
            )}
          >
            {activeCnrData.status}
          </span>
        </div>

        {/* Real-time Cause List Item Board */}
        <div className="space-y-2 text-xs">
          <div className="p-3 rounded-lg bg-[#FAF8F5] border border-slate-200/80">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#17324D]">Court Hall 09 · Hon&apos;ble Justice V. K. Rao</span>
              <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                {activeCnrData.item} In Progress
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-1.5">
              Cause List Type: Daily Supplementary List · Stage: Final Arguments
            </p>
            <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
              <span>Next Expected Item: #15 (in ~12 mins)</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                SMS / WhatsApp Alert Dispatched to Arguing Counsel
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 flex items-center justify-between">
            <span>Automated Daily Cause List Crawler</span>
            <span className="text-slate-500 font-mono text-[10px]">Scans at 08:30 AM &amp; Real-time during bench hours</span>
          </div>
        </div>
      </div>

      {/* Footer Pill */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/80 border border-[#D5CDBD] text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="size-3.5 text-blue-600" />
          Direct District &amp; High Court Registry Sync
        </span>
        <span className="text-[10px] text-slate-500 font-mono">0 Missed Hearings · 100% Automated</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DEMO 3: BILINGUAL DOCUMENT OCR & SEARCH INTELLIGENCE
   ───────────────────────────────────────────────────────────── */
export function DocumentsDemoCard() {
  const [searchQuery, setSearchQuery] = useState("Section 34");
  const [extractedView, setExtractedView] = useState<"entities" | "text">("entities");

  const entities = [
    { type: "Governing Statute", value: "Arbitration & Conciliation Act 1996, Sec. 34 & 37", badge: "Statute" },
    { type: "Limitation Window", value: "90 Days + 30 Days Proviso (Statutory Bar Active)", badge: "Deadline" },
    { type: "Cited Precedent", value: "Associate Builders v. DDA (2015) 3 SCC 49", badge: "SCC Precedent" },
    { type: "Court Fee E-Challan", value: "GRAS Challan #MH-2026-89012 (Verified ₹1,25,000)", badge: "Compliance" },
  ];

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Header with Search */}
      <div className="bg-white rounded-xl border border-[#D5CDBD] p-3 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="size-3.5 text-[#B48652]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Indian Legal OCR &amp; Precedent Intelligence
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setExtractedView("entities")}
              className={cn(
                "px-2 py-0.5 rounded cursor-pointer transition-all",
                extractedView === "entities" ? "bg-[#17324D] text-white font-semibold" : "text-slate-600 hover:bg-slate-100"
              )}
            >
              Extracted Entities
            </button>
            <button
              onClick={() => setExtractedView("text")}
              className={cn(
                "px-2 py-0.5 rounded cursor-pointer transition-all",
                extractedView === "text" ? "bg-[#17324D] text-white font-semibold" : "text-slate-600 hover:bg-slate-100"
              )}
            >
              OCR Raw Text
            </button>
          </div>
        </div>

        {/* Search simulation */}
        <div className="pt-2 flex items-center gap-2">
          <div className="flex-1 relative flex items-center">
            <Search className="size-3.5 text-slate-400 absolute left-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sections, judgments, party names..."
              className="w-full pl-8 pr-3 py-1 rounded-md bg-[#FAF8F5] border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#17324D]"
            />
          </div>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded font-mono">
            3 Matches
          </span>
        </div>
      </div>

      {/* Main OCR Content View */}
      <div className="my-2.5 flex-1 bg-white rounded-xl border border-[#D5CDBD] p-4 shadow-2xs text-left overflow-y-auto max-h-[300px]">
        {extractedView === "entities" ? (
          <div className="space-y-2 text-xs">
            <div className="text-[11px] font-semibold text-slate-500 pb-1 border-b border-slate-100 flex items-center justify-between">
              <span>Scanned Court Order: High Court of Delhi · Arb. O.M.P. 104/2026</span>
              <span className="text-emerald-600 font-mono text-[10px]">Bilingual OCR 99.4% Confidence</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {entities.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">{item.type}</span>
                    <span className="px-1.5 py-0.2 rounded bg-slate-200 text-[9.5px] font-mono text-slate-700">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-[11.5px] font-semibold text-slate-800 leading-snug">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900 mt-2">
              <strong>Procedural Limitation Alert:</strong> Section 34 challenge must be lodged within 90 days of award receipt. 32 days elapsed.
            </div>
          </div>
        ) : (
          <div className="font-mono text-[11px] text-slate-700 space-y-1.5 leading-relaxed bg-[#FAF8F5] p-3 rounded-lg border border-slate-200">
            <p className="text-slate-400 text-[10px] pb-1 border-b border-slate-200">// EXTRACTED OCR ORDER TEXT</p>
            <p>1. The present petition under <mark className="bg-amber-200 px-1 rounded">Section 34</mark> of the Arbitration and Conciliation Act, 1996 impugns the Arbitral Award dated 14.09.2026...</p>
            <p>2. Learned Senior Counsel appearing for the Petitioner contends that the tribunal committed patent illegality within the ratio of <mark className="bg-amber-200 px-1 rounded">Associate Builders</mark>...</p>
            <p>3. Issue notice to the Respondent. List before Court Hall 3 on 02.12.2026.</p>
          </div>
        )}
      </div>

      {/* Footer Pill */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/80 border border-[#D5CDBD] text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5 font-medium">
          <FileCheck className="size-3.5 text-emerald-600" />
          Full-text search across scanned bilingual court orders
        </span>
        <span className="text-[10px] text-[#17324D] font-bold">Never re-type a case file again</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DEMO 4: JUDICIAL CALENDAR & LIMITATION MATRIX
   ───────────────────────────────────────────────────────────── */
export function HearingsDemoCard() {
  const [filterPeriod, setFilterPeriod] = useState<"all" | "today" | "limitations">("all");

  const calendarItems = [
    {
      id: 1,
      date: "Today, 10:30 AM",
      matter: "Reliance Retail v. UOI",
      court: "Delhi High Court · Hall 3",
      type: "Oral Arguments",
      isLimitation: false,
      status: "Listed #08",
    },
    {
      id: 2,
      date: "Tomorrow, 04:00 PM",
      matter: "Tata Power Arbitration",
      court: "Arbitral Tribunal",
      type: "Witness Statement",
      isLimitation: false,
      status: "Filing Ready",
    },
    {
      id: 3,
      date: "02 Dec 2026",
      matter: "Metro Rail Consortium",
      court: "Supreme Court · Bench 1",
      type: "Section 37 Appeal Deadline",
      isLimitation: true,
      status: "4 Days Left",
    },
    {
      id: 4,
      date: "05 Dec 2026",
      matter: "Godrej Commercial Division",
      court: "Bombay HC · Hall 12",
      type: "Interim Stay Extension",
      isLimitation: true,
      status: "7 Days Left",
    },
  ];

  const filteredItems = calendarItems.filter((item) => {
    if (filterPeriod === "today") return item.date.includes("Today");
    if (filterPeriod === "limitations") return item.isLimitation;
    return true;
  });

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Header */}
      <div className="bg-white rounded-xl border border-[#D5CDBD] p-3 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="size-3.5 text-[#B48652]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Judicial Cause List &amp; Limitation Matrix
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">November — December 2026</span>
        </div>

        {/* Filter Pills */}
        <div className="pt-2 flex items-center gap-2 text-[11px]">
          {[
            { id: "all", label: "All Hearings" },
            { id: "today", label: "Today in Court" },
            { id: "limitations", label: "Critical Limitations (2)" },
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setFilterPeriod(pill.id as any)}
              className={cn(
                "px-2.5 py-1 rounded-md transition-all cursor-pointer",
                filterPeriod === pill.id
                  ? "bg-[#17324D] text-white font-semibold"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Calendar List */}
      <div className="my-2.5 flex-1 bg-white rounded-xl border border-[#D5CDBD] p-3.5 shadow-2xs text-left overflow-y-auto max-h-[300px] space-y-2">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={cn(
              "p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all",
              item.isLimitation
                ? "bg-rose-50/70 border-rose-200 hover:border-rose-400"
                : "bg-[#FAF8F5] border-slate-200 hover:border-slate-400"
            )}
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">{item.matter}</span>
                {item.isLimitation && (
                  <span className="px-1.5 py-0.2 rounded bg-rose-600 text-white text-[9px] font-bold uppercase">
                    Limitation Alert
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-600">
                {item.court} · <span className="text-slate-500">{item.type}</span>
              </p>
            </div>

            <div className="text-right shrink-0">
              <span className="font-mono text-[10.5px] font-bold text-slate-800 block">{item.date}</span>
              <span
                className={cn(
                  "text-[10px] font-semibold",
                  item.isLimitation ? "text-rose-700" : "text-blue-700"
                )}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Pill */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/80 border border-[#D5CDBD] text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5 font-medium">
          <Clock className="size-3.5 text-rose-600" />
          Automated limitation alerts calculated against Court Vacation Rules
        </span>
        <span className="text-[10px] text-slate-500 font-mono">Zero Registry Defaults</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DEMO 5: CLIENT PORTAL & PRIVILEGED ETHICAL WALL
   ───────────────────────────────────────────────────────────── */
export function ClientPortalDemoCard() {
  const [viewMode, setViewMode] = useState<"client" | "chamber">("client");

  return (
    <div className={SHARED_CARD_CONTAINER}>
      {/* Header with Switcher */}
      <div className="bg-white rounded-xl border border-[#D5CDBD] p-3 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-3.5 text-blue-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Attorney-Client Privilege Wall Architecture
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Toggle view below</span>
        </div>

        {/* View Switcher Bar */}
        <div className="pt-2 grid grid-cols-2 gap-2 text-xs font-semibold">
          <button
            onClick={() => setViewMode("client")}
            className={cn(
              "py-1.5 px-3 rounded-lg text-center transition-all cursor-pointer flex items-center justify-center gap-1.5",
              viewMode === "client"
                ? "bg-emerald-700 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            <Eye className="size-3.5" />
            <span>Client View (Protected)</span>
          </button>
          <button
            onClick={() => setViewMode("chamber")}
            className={cn(
              "py-1.5 px-3 rounded-lg text-center transition-all cursor-pointer flex items-center justify-center gap-1.5",
              viewMode === "chamber"
                ? "bg-[#17324D] text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            <Lock className="size-3.5" />
            <span>Chamber View (Internal)</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="my-2.5 flex-1 bg-white rounded-xl border border-[#D5CDBD] p-4 shadow-2xs text-left overflow-y-auto max-h-[300px]">
        {viewMode === "client" ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold block">Aarav Infrastructure Corporate Litigant Portal</span>
                <span className="text-[10px] text-emerald-700">Privileged access verified · Read-only document custody</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-200 text-emerald-800 text-[10px] font-bold">
                Ethical Wall Active
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10.5px] uppercase font-bold text-slate-400">Authorized Client Documents:</span>
              <div className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-800 font-medium">Certified High Court Order — Ad Interim Stay (14 Oct).pdf</span>
                <button className="text-[10px] text-[#17324D] font-bold hover:underline">Download</button>
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-800 font-medium">Hearing Status Dispatch Memo — 30 Oct Listing.pdf</span>
                <button className="text-[10px] text-[#17324D] font-bold hover:underline">Download</button>
              </div>
            </div>

            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
              <span className="font-semibold text-slate-800 block">Next Hearing Notice:</span>
              Court Hall 4 · High Court of Karnataka · 30 Oct 2026. Arguing Senior Counsel: Adv. Priya Sharma.
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-900 flex items-center justify-between">
              <div>
                <span className="font-bold block">Internal Chamber Strategy &amp; Billing (Confidential)</span>
                <span className="text-[10px] text-amber-700">Strictly hidden from client portal view</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-900 text-[10px] font-bold">
                Partner &amp; Associate Only
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10.5px] uppercase font-bold text-slate-400">Restricted Internal Files:</span>
              <div className="p-2 rounded bg-rose-50/60 border border-rose-200 flex items-center justify-between">
                <span className="text-rose-900 font-medium">Draft Rejoinder v3 (Unfiled Partner Edits).docx</span>
                <span className="text-[10px] text-rose-700 font-mono">Hidden from Client</span>
              </div>
              <div className="p-2 rounded bg-rose-50/60 border border-rose-200 flex items-center justify-between">
                <span className="text-rose-900 font-medium">Senior Counsel Fee Ledger &amp; Chamber Disbursements.xlsx</span>
                <span className="text-[10px] text-rose-700 font-mono">Billing Isolated</span>
              </div>
              <div className="p-2 rounded bg-rose-50/60 border border-rose-200 flex items-center justify-between">
                <span className="text-rose-900 font-medium">Adverse Party Cross-Examination Strategy Notes.pdf</span>
                <span className="text-[10px] text-rose-700 font-mono">Privileged</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Pill */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/80 border border-[#D5CDBD] text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5 font-medium">
          <Shield className="size-3.5 text-emerald-600" />
          Strict ethical walls guarantee zero accidental internal draft leaks
        </span>
        <span className="text-[10px] text-[#17324D] font-bold">Client peace of mind</span>
      </div>
    </div>
  );
}
