"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Radio,
  FileText,
  Calendar,
  Lock,
  Eye,
  RefreshCw,
  Search,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import {
  MatterDemoCard,
  EcourtsDemoCard,
  DocumentsDemoCard,
  HearingsDemoCard,
  ClientPortalDemoCard,
} from "@/components/marketing/platform/PlatformDemoCards";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface PlatformModule {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  bulletPoints: string[];
  demoComponent: React.ComponentType;
  ctaText: string;
}

const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "matter",
    tabLabel: "01. MATTER WORKSPACE",
    badge: "Platform Module 01 / Connected Case Lifecycle",
    title: "One living matter connects your whole chamber.",
    description:
      "Eliminate scattered context across WhatsApp groups, email chains, and clerk notes. Zobay Legal anchors all pleadings, orders, procedural milestones, and advocate assignments to a single certified CNR case file.",
    bulletPoints: [
      "Unified dispute record with hierarchical tags & CNR binding",
      "Interactive procedural milestones: filings, rejoinders & stays",
      "Role-scoped tasks for lead counsel, associates, and registry clerks",
      "Full chronological audit trail of every document revision",
    ],
    demoComponent: MatterDemoCard,
    ctaText: "Explore Matter Architecture",
  },
  {
    id: "ecourts",
    tabLabel: "02. ECOURTS LIVE SYNC",
    badge: "Platform Module 02 / National Judicial Data Grid & CIS 3.2",
    title: "Automated cause list tracking with real-time courtroom alerts.",
    description:
      "Stop manual cause-list checking across dozens of court tabs each morning. Our automated crawler binds case CNRs directly to High Court and District Court cause lists, tracking live bench item calls and pass-overs.",
    bulletPoints: [
      "Automated 8:30 AM supplementary cause list ingestion",
      "Live courtroom bench alerts: Item in progress, called, or passed over",
      "Instant WhatsApp and SMS dispatch to arguing counsel",
      "Automated certified interim and final order PDF downloads",
    ],
    demoComponent: EcourtsDemoCard,
    ctaText: "See Live eCourts Sync",
  },
  {
    id: "documents",
    tabLabel: "03. DOCUMENT OCR & AI",
    badge: "Platform Module 03 / Bilingual Document Intelligence",
    title: "Turn scanned court orders into searchable case intelligence.",
    description:
      "Extract statutory provisions, limitation periods, and cited precedents from low-resolution Indian court PDFs, watermarked orders, and vernacular trial court records without manual data entry.",
    bulletPoints: [
      "99.4% accurate bilingual OCR across scanned court petitions",
      "Automated precedent ratio & citation tagging (SCC / AIR)",
      "Instant statutory limitation calculation against Court Vacation Rules",
      "Full-text search across thousands of case files in milliseconds",
    ],
    demoComponent: DocumentsDemoCard,
    ctaText: "Test OCR & Precedents",
  },
  {
    id: "hearings",
    tabLabel: "04. HEARINGS & CALENDAR",
    badge: "Platform Module 04 / Unified Judicial Calendar",
    title: "Keep the next listing date and limitation deadline in view.",
    description:
      "Synchronize courtroom listing dates, court hall numbers, item sequences, and statutory limitation countdowns across the entire practice to prevent procedural registry defaults.",
    bulletPoints: [
      "Unified chamber calendar filtered by lead counsel and court hall",
      "Statutory appeal limitation countdowns (Sec. 34 & 37 Arb Act)",
      "Court vacation and gazetted holiday rule automation",
      "Ad interim stay expiry flags preventing registry defaults",
    ],
    demoComponent: HearingsDemoCard,
    ctaText: "View Judicial Calendar",
  },
  {
    id: "client_portal",
    tabLabel: "05. CLIENT PORTAL & PRIVILEGE",
    badge: "Platform Module 05 / Ethical Wall & Privilege Protection",
    title: "Give clients complete transparency without leaking internal drafts.",
    description:
      "Provide corporate legal departments and individual litigants a calm, self-service portal while strict ethical walls isolate chamber billing, internal margin notes, and unfiled partner drafts.",
    bulletPoints: [
      "Strict ethical wall preventing accidental draft leaks",
      "Self-service download of certified court orders & listings",
      "Direct privileged updates without WhatsApp security leakage",
      "Instant reduction in anxious status calls to senior partners",
    ],
    demoComponent: ClientPortalDemoCard,
    ctaText: "Experience Client Portal",
  },
];

export default function PlatformPage() {
  const [activeModuleId, setActiveModuleId] = useState<string>("matter");

  const activeModule =
    PLATFORM_MODULES.find((m) => m.id === activeModuleId) || PLATFORM_MODULES[0];
  const DemoComponent = activeModule.demoComponent;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Platform Hero */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="max-w-3xl space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#17324D] shadow-2xs">
                <Scale className="size-3.5 text-[#B48652]" />
                <span>Zobay Legal Platform Tour · Interactive Demo</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#111820]">
                Everything your chamber needs to move matters forward.
              </h1>
              <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl font-normal">
                Explore how Zobay Legal solves every phase of Indian litigation practice: from living matter workspaces and automated eCourts sync to bilingual OCR and client privilege walls.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/login?mode=signup"
                  className="inline-flex items-center gap-2 bg-[#17324D] text-white px-6 py-3.5 rounded-md text-sm font-medium hover:bg-[#10263B] transition-colors shadow-sm cursor-pointer"
                >
                  Start free trial
                </Link>
                <a
                  href="#interactive-demo"
                  className="inline-flex items-center gap-2 border border-[#D8DDD9] text-[#111820] px-6 py-3.5 rounded-md text-sm font-medium hover:bg-[#E8EFF3] transition-colors cursor-pointer"
                >
                  <span>Explore Interactive Tour</span>
                  <ArrowRight className="size-4 text-[#B48652]" />
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            2. INTERACTIVE PLATFORM DEMO & SOLUTION TOUR (SOLUTION-LIKE DEMO)
           ═════════════════════════════════════════════════════════════ */}
        <section id="interactive-demo" className="py-16 sm:py-20 border-b border-[#D8DDD9] bg-[#FAF9F6]">
          <Container>
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-12">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Interactive Live Demo / 5 Core Pillars
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820] tracking-tight">
                Experience the Platform in Action
              </h2>
              <p className="text-sm sm:text-base text-[#657078] leading-relaxed">
                Click through each platform capability below to test live interactive mockups built on authentic Indian High Court and chamber workflows.
              </p>
            </div>

            {/* ── Top Line Switching Tabs Bar (Solution-Style Switcher) ── */}
            <div className="relative mb-10 sm:mb-14">
              <div className="relative w-full border-t border-[#D8DDD9]">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                  {PLATFORM_MODULES.map((mod) => {
                    const isActive = mod.id === activeModuleId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveModuleId(mod.id)}
                        className="group relative pt-4 pb-3 text-center focus:outline-none cursor-pointer"
                      >
                        {isActive && (
                          <motion.div
                            layoutId="platform-module-tracker"
                            className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-[#17324D] z-10 flex items-center justify-center"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          >
                            <span className="relative flex size-2.5 items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B48652] opacity-40" />
                              <span className="relative inline-flex size-1.5 rounded-full bg-[#17324D]" />
                            </span>
                          </motion.div>
                        )}
                        <span
                          className={cn(
                            "text-xs sm:text-[13px] tracking-wider transition-colors duration-200 block px-2 uppercase font-semibold",
                            isActive
                              ? "text-[#111820] font-bold"
                              : "text-[#657078] group-hover:text-[#111820]"
                          )}
                        >
                          {mod.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── Interactive Demo Stage (Left: Solution Breakdown, Right: Live Interactive Card) ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: framerEase }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left: Solution Breakdown */}
                <div className="lg:col-span-5 space-y-6 text-left">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold text-[#B48652] uppercase tracking-wider shadow-2xs">
                      <Sparkles className="size-3 text-[#B48652]" />
                      <span>{activeModule.badge}</span>
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#111820] leading-tight">
                      {activeModule.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#657078] leading-relaxed">
                      {activeModule.description}
                    </p>
                  </div>

                  {/* Bullet Capabilities */}
                  <div className="space-y-2.5 pt-1">
                    {activeModule.bulletPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                        <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      href="/login?mode=signup"
                      className="inline-flex items-center gap-2 bg-[#17324D] hover:bg-[#102438] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg shadow-2xs transition-all cursor-pointer"
                    >
                      <span>Start Free 14-Day Trial</span>
                      <ArrowRight className="size-3.5 text-[#B48652]" />
                    </Link>
                    <Link
                      href="/company#contact"
                      className="inline-flex items-center gap-2 border border-[#D8DDD9] hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-all cursor-pointer"
                    >
                      <span>Book Chamber Walkthrough</span>
                    </Link>
                  </div>
                </div>

                {/* Right: Rich Interactive Live Demo Card */}
                <div className="lg:col-span-7">
                  <DemoComponent />
                </div>
              </motion.div>
            </AnimatePresence>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            3. DEEP DIVE FEATURE REVIEWS (EXPANDED PLATFORM SECTIONS)
           ═════════════════════════════════════════════════════════════ */}
        {/* Matters & Case Management */}
        <section id="matters" className="py-20 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-6 space-y-5 text-left"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Matters &amp; Case Management
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Work from the matter, not the inbox.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Keep every case record, stage, priority, assigned advocate, procedural milestone, and action item unified in one living workspace.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Matter records & hierarchical dispute tags",
                    "Case stage, milestones & priority tracking",
                    "Restricted matter confidentiality controls",
                    "Next actions & case-level tasks",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="border border-[#D8DDD9] rounded-xl overflow-hidden bg-[#F6F5F0] shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group text-left">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/matters-preview.jpg"
                      alt="Aarav Infrastructure v. State matter workspace"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-[#D8DDD9] pb-3">
                      <strong className="text-base font-serif text-[#111820]">Aarav v. State</strong>
                      <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Active</span>
                    </div>
                    <div className="space-y-2.5 text-xs text-[#657078]">
                      <div className="flex justify-between py-1 border-b border-[#D8DDD9]/60">
                        <span>CNR</span>
                        <span className="font-mono font-medium text-[#111820]">KAR-HC-2026-0042</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#D8DDD9]/60">
                        <span>Priority</span>
                        <span className="text-amber-800 font-semibold">Critical</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>Next hearing</span>
                        <span className="font-semibold text-[#111820]">30 October 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Clients and Relationships */}
        <section id="clients" className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="border border-[#D8DDD9] rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group text-left">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/clients-preview.jpg"
                      alt="Corporate Client CRM Profile"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3">
                      <div>
                        <h4 className="font-serif font-medium text-lg text-[#111820]">Aarav Infrastructure Ltd.</h4>
                        <span className="text-xs text-[#657078]">Corporate Client · ID: CL-0089</span>
                      </div>
                      <span className="px-2.5 py-1 bg-[#B48652]/15 text-[#B48652] text-xs font-semibold rounded">
                        Portal Active
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-[#F6F5F0] rounded border border-[#D8DDD9]/80">
                        <span className="block text-[#657078] text-[10px]">Active Matters</span>
                        <strong className="text-base text-[#111820] font-serif">3</strong>
                      </div>
                      <div className="p-3 bg-[#F6F5F0] rounded border border-[#D8DDD9]/80">
                        <span className="block text-[#657078] text-[10px]">Last Interaction</span>
                        <strong className="text-xs text-[#111820]">Today, 11:45 AM</strong>
                      </div>
                      <div className="p-3 bg-[#F6F5F0] rounded border border-[#D8DDD9]/80">
                        <span className="block text-[#657078] text-[10px]">Portal Access</span>
                        <strong className="text-xs text-[#2F7D59]">Verified</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6 order-1 lg:order-2 space-y-5 text-left"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Clients &amp; Relationships
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Make every client relationship visible.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Keep client records, authorized representatives, interaction logs, linked matters, and dedicated Client Portal access in one connected profile.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Complete corporate & individual client directories",
                    "All historical and active matters linked per client",
                    "Interaction timeline for calls, emails, and meetings",
                    "Seamless invitation to the secure Client Portal",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Document Intelligence Deep Dive */}
        <section id="documents" className="py-20 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-6 space-y-5 text-left"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Documents &amp; Legal Intelligence
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Turn documents into useful work.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Upload, search, OCR, translate, review, and report on case files without leaving the matter workspace. Scanned court orders become searchable records.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Matter-linked encrypted document repositories",
                    "OCR normalization for scanned court pleadings & orders",
                    "Automated extraction of parties, dates, and clauses",
                    "Multi-language Indian document translation & risk review",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="border border-[#D8DDD9] rounded-xl overflow-hidden bg-[#F6F5F0] shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group text-left">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/documents-preview.jpg"
                      alt="Legal PDF Reader and AI OCR Intelligence"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-[#D8DDD9] pb-3">
                      <span className="font-serif text-sm font-semibold text-[#111820]">Document Review &amp; Intelligence</span>
                      <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                        OCR Confidence: 99.4%
                      </span>
                    </div>
                    <div className="space-y-2.5 text-xs">
                      <div className="p-3 bg-white border border-[#D8DDD9] rounded space-y-1">
                        <span className="text-[10px] uppercase font-semibold text-[#657078]">Parties identified</span>
                        <p className="font-medium text-[#111820]">Aarav Infrastructure Ltd. vs. State of Karnataka</p>
                      </div>
                      <div className="p-3 bg-white border border-[#D8DDD9] rounded space-y-1">
                        <span className="text-[10px] uppercase font-semibold text-[#657078]">Limitation date detected</span>
                        <p className="font-medium text-red-700">Appeal window expires: 14 November 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
