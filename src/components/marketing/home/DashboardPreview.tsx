"use client";

import React, { useState } from "react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import {
  Scale,
  Calendar,
  Clock,
  FileText,
  Shield,
  Layers,
  CheckCircle2,
  Users,
  Search,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

const WORKFLOW_TABS = [
  {
    id: "litigation",
    label: "Litigation & Court Practice",
    badge: "Trial Practice",
    headline: "Centralized matter intelligence from listing to final judgment.",
    details: "Track high court cause lists, automated eCourts CNR sync, advocate appearance rosters, and court orders without scattered diary entries.",
    metrics: [
      { label: "Active Dockets", val: "148 Matters" },
      { label: "High Court Sync", val: "100% Automated" },
      { label: "Limitation Risks", val: "0 Overdue" },
    ],
  },
  {
    id: "corporate",
    label: "Corporate & Advisory Chambers",
    badge: "Privileged Vault",
    headline: "Confidential advisory transaction rooms with granular access control.",
    details: "Host contract templates, regulatory compliance filings, board resolutions, and due diligence dossiers with military-grade tenant isolation.",
    metrics: [
      { label: "Transaction Rooms", val: "34 Active" },
      { label: "Document Revisions", val: "Audited & Versioned" },
      { label: "Client Transparency", val: "Verified Access" },
    ],
  },
  {
    id: "financials",
    label: "Billing & Client Disbursements",
    badge: "GST Accounting",
    headline: "Integrated legal billing, trust accounts, and fee realization.",
    details: "Log case-specific court disbursements, advocate appearance fees, stamp duty expenses, and produce automated GST tax invoices with client ledger reconciliations.",
    metrics: [
      { label: "Invoice Clearance", val: "14 Days Avg" },
      { label: "Disbursement Trail", val: "Audited" },
      { label: "Payment Gateway", val: "Prepaid & UPI" },
    ],
  },
];

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState(0);
  const current = WORKFLOW_TABS[activeTab];

  return (
    <section className="border-b border-[#DFE2DE] bg-[#FFFFFF] py-24 lg:py-32">
      <Container className="space-y-16">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C7379]">
            The Legal Operating System
          </div>
          <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.0] tracking-[-0.04em] text-[#10151B]">
            Everything your firm needs, connected in one view.
          </h2>
          <p className="text-[17px] text-[#454D54] max-w-xl mx-auto">
            Switch effortlessly between litigation trial management, corporate advisory rooms, and firm financial realization.
          </p>
        </div>

        {/* Tab Buttons (Legora Style Pills) */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {WORKFLOW_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                activeTab === idx
                  ? "bg-[#163E63] text-white shadow-sm"
                  : "bg-[#F7F7F4] text-[#454D54] border border-[#DFE2DE] hover:border-[#10151B] hover:text-[#10151B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Showcase Container */}
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#DFE2DE] bg-[#F7F7F4] p-8 lg:p-12 shadow-xl shadow-[#10151B]/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Description */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#E2EDF5] text-[#163E63]">
                {current.badge}
              </span>
              <h3 className="font-serif text-[28px] sm:text-[34px] font-medium leading-[1.1] text-[#10151B]">
                {current.headline}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#454D54]">
                {current.details}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#DFE2DE]">
                {current.metrics.map((m, i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-[11px] text-[#6C7379] uppercase font-bold">{m.label}</div>
                    <div className="text-sm font-bold text-[#163E63]">{m.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Visual Card */}
            <div className="lg:col-span-6 bg-white border border-[#DFE2DE] rounded-xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#DFE2DE] pb-3 text-xs">
                <span className="font-bold text-[#10151B] flex items-center gap-2">
                  <Scale className="h-4 w-4 text-[#163E63]" />
                  Chamber Practice Monitor
                </span>
                <span className="text-emerald-700 font-semibold">● Active Session</span>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded bg-[#F7F7F4] border border-[#DFE2DE] text-xs space-y-1">
                  <div className="flex justify-between font-bold text-[#10151B]">
                    <span>Commercial Suit #89/2026</span>
                    <span className="text-[#163E63]">High Court Hall 14</span>
                  </div>
                  <p className="text-[#6C7379]">Listed for Cross-Examination · Senior Counsel briefed</p>
                </div>

                <div className="p-3 rounded bg-[#F7F7F4] border border-[#DFE2DE] text-xs space-y-1">
                  <div className="flex justify-between font-bold text-[#10151B]">
                    <span>Contract Advisory: Series B Round</span>
                    <span className="text-emerald-700">Privileged Room</span>
                  </div>
                  <p className="text-[#6C7379]">Shareholders Agreement finalized · 14 exhibits attached</p>
                </div>

                <div className="p-3 rounded bg-[#F7F7F4] border border-[#DFE2DE] text-xs space-y-1">
                  <div className="flex justify-between font-bold text-[#10151B]">
                    <span>Limitation Tracker</span>
                    <span className="text-rose-600 font-semibold">48 Hours Remaining</span>
                  </div>
                  <p className="text-[#6C7379]">Writ Petition Appeal window expiring under Art. 226</p>
                </div>
              </div>

              <div className="pt-2 text-center">
                <span className="text-xs text-[#6C7379] italic">
                  Live data projection from your firm database
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
