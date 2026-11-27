"use client";

import React from "react";
import {
  Scale,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  ShieldCheck,
  Calendar,
  Sparkles,
  ArrowRight,
  User,
  Check,
} from "lucide-react";
import { cn } from "@/utils/cn";

/* -------------------------------------------------------------------------- */
/* 1. Managing Partner Role Card: Executive Oversight & Limitation Control    */
/* -------------------------------------------------------------------------- */
export function PartnerRoleCard() {
  return (
    <div className="w-full rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-6 shadow-sm font-sans text-xs select-none space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-7 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-sm font-bold">
            S
          </div>
          <div>
            <div className="font-medium text-[#111820] text-sm">
              Singhania &amp; Partners Chamber
            </div>
            <div className="text-[11px] text-[#657078]">
              Executive Partner Operations · All Practice Areas
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2F7D59]/10 text-[#2F7D59] text-[11px] font-semibold">
          <span className="size-1.5 rounded-full bg-[#2F7D59] animate-pulse" />
          <span>Real-time Sync</span>
        </div>
      </div>

      {/* KPI Stats Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] uppercase tracking-wider text-[#657078] block">
            Active Matters
          </span>
          <span className="font-serif text-xl font-normal text-[#111820] block mt-0.5">
            142
          </span>
          <span className="text-[10px] text-[#2F7D59] font-medium">+12 this month</span>
        </div>

        <div className="rounded border border-amber-200 bg-amber-50/60 p-2.5">
          <span className="text-[10px] uppercase tracking-wider text-amber-800 block flex items-center gap-1">
            <AlertTriangle className="size-2.5 text-amber-700" />
            Limitations
          </span>
          <span className="font-serif text-xl font-normal text-amber-900 block mt-0.5">
            04 Urgent
          </span>
          <span className="text-[10px] text-amber-700 font-medium">Under 48h deadline</span>
        </div>

        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] uppercase tracking-wider text-[#657078] block">
            Hearings This Week
          </span>
          <span className="font-serif text-xl font-normal text-[#111820] block mt-0.5">
            38
          </span>
          <span className="text-[10px] text-[#657078]">14 HC · 18 Dist · 6 Arb</span>
        </div>

        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] uppercase tracking-wider text-[#657078] block">
            Associate Load
          </span>
          <span className="font-serif text-xl font-normal text-[#111820] block mt-0.5">
            88%
          </span>
          <span className="text-[10px] text-[#2F7D59] font-medium">Optimal balance</span>
        </div>
      </div>

      {/* Live Priority Matters Watchlist */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#111820]">
          <span>Priority Matter Watchlist (Escalated to Partner)</span>
          <span className="text-[10px] text-[#B48652] uppercase tracking-wider font-semibold">
            Auto-Escalation
          </span>
        </div>

        <div className="divide-y divide-[#D8DDD9] rounded border border-[#D8DDD9] bg-white overflow-hidden text-[11px]">
          <div className="p-2.5 flex items-center justify-between hover:bg-[#F6F5F0]/60 transition-colors">
            <div className="space-y-0.5 pr-2">
              <span className="font-medium text-[#111820] block">
                WP(C) 1042/2026 — Reliance Retail v. Union of India
              </span>
              <span className="text-[#657078] text-[10px] block">
                High Court of Delhi · Division Bench I · Lead: Adv. Vikramaditya
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-semibold shrink-0">
              Limitation: 4 Days Left
            </span>
          </div>

          <div className="p-2.5 flex items-center justify-between hover:bg-[#F6F5F0]/60 transition-colors">
            <div className="space-y-0.5 pr-2">
              <span className="font-medium text-[#111820] block">
                Arb. Pet. 88/2026 — Tata Power v. EPC Infrastructure
              </span>
              <span className="text-[#657078] text-[10px] block">
                Arbitral Tribunal (Justice Rao Retd.) · Evidence Cross-Examination
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#17324D]/10 text-[#17324D] text-[10px] font-medium shrink-0">
              Hearing: Tomorrow
            </span>
          </div>

          <div className="p-2.5 flex items-center justify-between hover:bg-[#F6F5F0]/60 transition-colors">
            <div className="space-y-0.5 pr-2">
              <span className="font-medium text-[#111820] block">
                CS(COMM) 512/2026 — DLF Commercial v. State Bank
              </span>
              <span className="text-[#657078] text-[10px] block">
                Commercial Court 3 · Injunction Application Listed Item #12
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-medium shrink-0">
              Cause List Synced
            </span>
          </div>
        </div>
      </div>

      {/* Footer Tag */}
      <div className="flex items-center justify-between pt-2 border-t border-[#D8DDD9] text-[10px] text-[#657078]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-[#B48652]" />
          Restricted Partner Access Mode · Full Audit Logging Active
        </span>
        <span className="text-[#17324D] font-medium cursor-pointer hover:underline">
          View Chamber Analytics →
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Advocates & Counsel Role Card: Courtroom Docket & Listing Center         */
/* -------------------------------------------------------------------------- */
export function AdvocateRoleCard() {
  return (
    <div className="w-full rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-6 shadow-sm font-sans text-xs select-none space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-7 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-sm font-bold">
            <Scale className="size-4 text-[#B48652]" />
          </div>
          <div>
            <div className="font-medium text-[#111820] text-sm">
              Adv. Rajeshwar Sharma · Lead Counsel
            </div>
            <div className="text-[11px] text-[#657078]">
              Daily Courtroom Cause Board &amp; Hearing Dockets
            </div>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded bg-[#B48652]/15 text-[#B48652] text-[11px] font-semibold">
          Supreme Court &amp; High Court
        </span>
      </div>

      {/* Active Matter in Focus */}
      <div className="rounded border border-[#17324D]/20 bg-[#17324D]/[0.02] p-3 space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B48652]">
              In Court Hall Today · Item No. 24
            </span>
            <div className="font-serif text-base font-normal text-[#111820] mt-0.5">
              SLP (Civil) No. 18492/2026 — Horizon Infra v. State of Maharashtra
            </div>
            <div className="text-[10px] text-[#657078]">
              CNR: <span className="font-mono font-medium text-[#111820]">SC-DL-2026-0018492</span> · Auto-Synced via National eCourts API
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#2F7D59] text-white text-[10px] font-semibold shrink-0">
            Listed: Regular Board
          </span>
        </div>

        {/* Bench & Stage */}
        <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#D8DDD9] text-[11px]">
          <div>
            <span className="text-[10px] text-[#657078] block">Bench</span>
            <span className="font-medium text-[#111820]">Court Hall 3 · Hon&apos;ble CJI &amp; Bench</span>
          </div>
          <div>
            <span className="text-[10px] text-[#657078] block">Opposing Senior Counsel</span>
            <span className="font-medium text-[#111820]">Sr. Adv. K. Venugopal</span>
          </div>
        </div>
      </div>

      {/* Digital Briefs & Precedent Annotations */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-[#111820] block">
          Digital Compilation &amp; Precedent Briefs
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded border border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-[#17324D]" />
              <div>
                <span className="font-medium text-[#111820] block leading-tight">Rejoinder Compilation</span>
                <span className="text-[10px] text-[#657078]">Paginated PDF · Annexures A-J</span>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#2F7D59]">Verified</span>
          </div>

          <div className="p-2.5 rounded border border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#B48652]" />
              <div>
                <span className="font-medium text-[#111820] block leading-tight">Precedents Extracted</span>
                <span className="text-[10px] text-[#657078]">(2024) 4 SCC 112 ratio linked</span>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#17324D]">2 Ratios</span>
          </div>
        </div>
      </div>

      {/* Hearing Checklist */}
      <div className="rounded border border-[#D8DDD9] bg-white p-2.5 space-y-1.5 text-[11px]">
        <div className="flex items-center gap-2 text-emerald-800 font-medium">
          <Check className="size-3.5 text-emerald-600" />
          <span>Daily Cause List position verified (Item #24 · Calling soon)</span>
        </div>
        <div className="flex items-center gap-2 text-[#111820]">
          <Check className="size-3.5 text-emerald-600" />
          <span>Client General Counsel notified via automated SMS &amp; Portal at 08:30 AM</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Associates & Interns Role Card: Execution Queue & Draft Review          */
/* -------------------------------------------------------------------------- */
export function AssociateRoleCard() {
  return (
    <div className="w-full rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-6 shadow-sm font-sans text-xs select-none space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-7 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-sm font-bold">
            <User className="size-4 text-[#B48652]" />
          </div>
          <div>
            <div className="font-medium text-[#111820] text-sm">
              Adv. Meera Joshi · Associate Desk
            </div>
            <div className="text-[11px] text-[#657078]">
              Execution Queue · Drafting, Research &amp; Registry Verification
            </div>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded bg-[#17324D]/10 text-[#17324D] text-[11px] font-semibold">
          4 Assigned Tasks Today
        </span>
      </div>

      {/* Prioritized Task Pipeline */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#111820]">
          <span>Assigned Work Queue (Scoped Permissions)</span>
          <span className="text-[10px] text-[#657078]">Partner Supervised</span>
        </div>

        <div className="space-y-2 text-[11px]">
          {/* Task 1 */}
          <div className="p-3 rounded border border-amber-200 bg-amber-50/50 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-amber-500" />
                <span className="font-semibold text-[#111820]">Draft Written Statement &amp; Affidavit</span>
                <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">DUE 3:00 PM</span>
              </div>
              <p className="text-[10px] text-[#657078] pl-4">
                Matter: Arb. 412/2026 (Infra EPC Dispute) · Assigned by: Partner Vikramaditya
              </p>
            </div>
            <span className="px-2 py-0.5 rounded bg-white border border-amber-300 text-amber-800 text-[10px] font-medium shrink-0">
              In Review
            </span>
          </div>

          {/* Task 2 */}
          <div className="p-3 rounded border border-[#D8DDD9] bg-[#F6F5F0] flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500" />
                <span className="font-semibold text-[#111820]">Bilingual Scanned PDF OCR &amp; Clause Extraction</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">COMPLETED</span>
              </div>
              <p className="text-[10px] text-[#657078] pl-4">
                Matter: NCLT Mumbai Co. Pet. 94/2026 · Extracted 14 statutory clauses · 4.2h saved
              </p>
            </div>
            <span className="text-emerald-700 text-[10px] font-semibold shrink-0">
              Verified
            </span>
          </div>

          {/* Task 3 */}
          <div className="p-3 rounded border border-[#D8DDD9] bg-white flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-slate-400" />
                <span className="font-semibold text-[#111820]">Court Registry Filing Defect-Sheet Verification</span>
              </div>
              <p className="text-[10px] text-[#657078] pl-4">
                Commercial Suit 108/2026 · Check court-fee receipt and vakalatnama notarization
              </p>
            </div>
            <span className="text-[10px] text-[#657078] shrink-0 font-medium">
              Pending Registry Call
            </span>
          </div>
        </div>
      </div>

      {/* Guardrail Note */}
      <div className="p-2.5 rounded bg-[#F6F5F0] border border-[#D8DDD9] flex items-center justify-between text-[10px] text-[#657078]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-3 text-[#B48652]" />
          Scoped Role Access: Firm-level financials &amp; billing rates restricted
        </span>
        <span className="text-[#17324D] font-medium">Supervisor: Vikramaditya</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Clients & Litigants Role Card: Dedicated Branded Client Portal          */
/* -------------------------------------------------------------------------- */
export function ClientRoleCard() {
  return (
    <div className="w-full rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-6 shadow-sm font-sans text-xs select-none space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-7 rounded bg-[#17324D] text-white flex items-center justify-center font-serif text-sm font-bold">
            <ShieldCheck className="size-4 text-[#B48652]" />
          </div>
          <div>
            <div className="font-medium text-[#111820] text-sm">
              Client Portal · Sterling Global Logistics Ltd.
            </div>
            <div className="text-[11px] text-[#657078]">
              Represented by Zobay Chamber &amp; Partners
            </div>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
          Authenticated Portal
        </span>
      </div>

      {/* Client Overview Tiles */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] text-[#657078] block">Active Court Matters</span>
          <span className="font-serif text-lg font-normal text-[#111820] block mt-0.5">3 Cases</span>
          <span className="text-[10px] text-[#2F7D59]">All listings current</span>
        </div>

        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] text-[#657078] block">Next Court Hearing</span>
          <span className="font-serif text-lg font-normal text-[#111820] block mt-0.5">Friday</span>
          <span className="text-[10px] text-[#B48652] font-semibold">29 Nov · In 2 Days</span>
        </div>

        <div className="rounded border border-[#D8DDD9] bg-[#F6F5F0] p-2.5">
          <span className="text-[10px] text-[#657078] block">Court Forum</span>
          <span className="font-serif text-lg font-normal text-[#111820] block mt-0.5">Bombay HC</span>
          <span className="text-[10px] text-[#657078]">Court Hall 14</span>
        </div>
      </div>

      {/* Case Progress Feed */}
      <div className="rounded border border-[#D8DDD9] bg-white p-3 space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-medium text-[#111820] text-xs block">
              Comm. Suit 402/2026 — Sterling Logistics v. Port Trust
            </span>
            <span className="text-[10px] text-[#2F7D59] font-medium block mt-0.5">
              ✓ Interim stay granted against invocation of Bank Guarantee
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#17324D]/10 text-[#17324D] text-[10px] font-semibold shrink-0">
            Order Uploaded
          </span>
        </div>
        <p className="text-[11px] text-[#657078] leading-relaxed">
          The Hon&apos;ble High Court was pleased to issue notice and grant ad-interim protection. Certified copy applied by chamber clerk and uploaded to your documents repository below.
        </p>
      </div>

      {/* Secure Document Downloads */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-[#111820] block">
          Authorized Documents Available for Download
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded border border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-[#17324D]" />
              <div>
                <span className="font-medium text-[#111820] block leading-tight">Interim_Stay_Order.pdf</span>
                <span className="text-[10px] text-[#657078]">1.4 MB · Court Certified</span>
              </div>
            </div>
            <Download className="size-3.5 text-[#17324D] cursor-pointer" />
          </div>

          <div className="p-2.5 rounded border border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-[#17324D]" />
              <div>
                <span className="font-medium text-[#111820] block leading-tight">Petition_Affidavit.pdf</span>
                <span className="text-[10px] text-[#657078]">4.8 MB · Registered</span>
              </div>
            </div>
            <Download className="size-3.5 text-[#17324D] cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Privileged Counsel Update */}
      <div className="p-2.5 rounded bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-950 flex items-start gap-2">
        <CheckCircle2 className="size-3.5 text-emerald-700 mt-0.5 shrink-0" />
        <div>
          <span className="font-semibold text-emerald-900">Counsel Message from Adv. Rajeshwar Sharma: </span>
          <span>&ldquo;We secured interim relief this morning. Formal compliance notice will be served on opposite counsel by 4:00 PM.&rdquo;</span>
        </div>
      </div>
    </div>
  );
}
