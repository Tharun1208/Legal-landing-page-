"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Check,
  SlidersHorizontal,
  FileText,
  Download,
  Newspaper,
  BookOpen,
  Scale,
  Radio,
  FileCheck2,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────────────────────────
   SECTION 1: LEGAL TEMPLATES FOR FIRMS & CLIENTS
   ───────────────────────────────────────────────────────────── */
export interface LegalTemplate {
  id: string;
  title: string;
  audience: "For Law Firms" | "For Clients & Firms" | "For Trial Advocates";
  category: "Court Practice" | "Client Intake" | "Chamber Operations" | "Trial Briefing";
  format: "DOCX + PDF" | "XLSX + PDF" | "PDF Guide";
  desc: string;
  downloads: string;
  imgSrc: string;
  blobColor: string;
}

const TEMPLATES: LegalTemplate[] = [
  {
    id: "tpl-1",
    title: "Master Legal Retainer & Client Engagement Agreement",
    audience: "For Clients & Firms",
    category: "Client Intake",
    format: "DOCX + PDF",
    desc: "Standardized chamber engagement terms, scope boundaries, conflict waivers, and transparent fee schedule clauses.",
    downloads: "2,420+ downloads",
    imgSrc: "/images/resources/contract-signing.jpg",
    blobColor: "bg-[#FF7A59]",
  },
  {
    id: "tpl-2",
    title: "Standard Chamber Non-Disclosure & Privilege Agreement (NDA)",
    audience: "For Clients & Firms",
    category: "Chamber Operations",
    format: "DOCX + PDF",
    desc: "Mutual attorney-client privilege clauses, trade secret isolation, and strict ethical wall protections for sensitive matters.",
    downloads: "1,890+ downloads",
    imgSrc: "/images/resources/fountain-pen-notes.jpg",
    blobColor: "bg-[#00A389]",
  },
  {
    id: "tpl-3",
    title: "Litigation Client Intake & Conflict Clearance Sheet",
    audience: "For Law Firms",
    category: "Client Intake",
    format: "XLSX + PDF",
    desc: "Mandatory corporate party disclosures, adverse counsel tracking, and chamber matter taxonomy classification checklist.",
    downloads: "3,110+ downloads",
    imgSrc: "/images/resources/client-consultation.jpg",
    blobColor: "bg-[#7E57C2]",
  },
  {
    id: "tpl-4",
    title: "Certified Court Hearing Status Dispatch Memo",
    audience: "For Clients & Firms",
    category: "Court Practice",
    format: "DOCX + PDF",
    desc: "Client-facing operative order extract format detailing bench remarks, interim stay status, and verified next listing dates.",
    downloads: "4,600+ downloads",
    imgSrc: "/images/resources/court-hallway.jpg",
    blobColor: "bg-[#F5A623]",
  },
  {
    id: "tpl-5",
    title: "Senior Counsel Oral Argument Brief & Chronology Book",
    audience: "For Trial Advocates",
    category: "Trial Briefing",
    format: "DOCX + PDF",
    desc: "Tabbed bench compilation layout with indexed SCC precedent ratios, petition page cross-references, and counter-affidavit flags.",
    downloads: "2,750+ downloads",
    imgSrc: "/images/resources/legal-library.jpg",
    blobColor: "bg-[#3B82F6]",
  },
  {
    id: "tpl-6",
    title: "Comprehensive Evidence Index & Chain-of-Custody Sheet",
    audience: "For Law Firms",
    category: "Court Practice",
    format: "XLSX + PDF",
    desc: "Bilingual document log tracking original annexures, certified true copy tokens, and verified court filing stamps.",
    downloads: "1,980+ downloads",
    imgSrc: "/images/resources/documents-archive.jpg",
    blobColor: "bg-[#10B981]",
  },
];

/* ─────────────────────────────────────────────────────────────
   SECTION 2: LEGAL NEWS, STATUTORY AMENDMENTS & LIVE COURT SYNC
   ───────────────────────────────────────────────────────────── */
export interface LawUpdate {
  id: string;
  badge: "New Statute" | "Court Circular" | "Procedure Update" | "High Court Alert";
  statute: string;
  date: string;
  headline: string;
  whatChanged: string;
  actionRequired: string;
  impactScore: "High Impact" | "Chamber Critical" | "Compliance Alert";
  imgSrc: string;
  blobColor: string;
}

const LAW_UPDATES: LawUpdate[] = [
  {
    id: "news-1",
    badge: "New Statute",
    statute: "Bharatiya Nyaya Sanhita (BNS) & BNSS Transition",
    date: "Updated November 2026",
    headline: "Mandatory Electronic Evidence Recording & Audio-Visual Search Mandate",
    whatChanged:
      "All trial filings must now index video seizure hashes, digital certificate annexures under Section 63, and electronic summons service proofs.",
    actionRequired: "Audit chamber filing templates and link digital metadata directly to the case timeline.",
    impactScore: "Chamber Critical",
    imgSrc: "/images/resources/statute-books.jpg",
    blobColor: "bg-[#FF7A59]",
  },
  {
    id: "news-2",
    badge: "Court Circular",
    statute: "Supreme Court e-Committee Circular on Paperless Benches",
    date: "Effective October 2026",
    headline: "Mandatory CNR Binding & Digital Cause List Advance Registration",
    whatChanged:
      "High Courts and designated Commercial Division benches now require automated CNR notification binding 48 hours prior to daily supplementary listings.",
    actionRequired: "Ensure all active litigation files have verified 16-digit CNR credentials bound in Zobay Legal.",
    impactScore: "High Impact",
    imgSrc: "/images/resources/supreme-court-pillars.jpg",
    blobColor: "bg-[#00A389]",
  },
  {
    id: "news-3",
    badge: "Procedure Update",
    statute: "Commercial Courts Act (Division Bench Guidelines)",
    date: "November 2026",
    headline: "Strict Limitation Enforcement on Case Management Hearings (CMH)",
    whatChanged:
      "No adjournment granted beyond 30 days for admission and denial of documents. Automatic closure of right to file counter-claims upon 120-day threshold.",
    actionRequired: "Enable auto-limitation countdown timers on all Commercial Division matters.",
    impactScore: "High Impact",
    imgSrc: "/images/resources/commercial-skyline.jpg",
    blobColor: "bg-[#3B82F6]",
  },
  {
    id: "news-4",
    badge: "High Court Alert",
    statute: "Digital Personal Data Protection (DPDP) Chamber Audit",
    date: "October 2026",
    headline: "Privileged Client Data Encryption & Redaction Requirements",
    whatChanged:
      "Advocate chambers handling sensitive corporate mergers or trade secret disputes must maintain verifiable access logs and client portal ethical walls.",
    actionRequired: "Isolate internal junior associate notes from client-visible certified court orders.",
    impactScore: "Compliance Alert",
    imgSrc: "/images/resources/digital-security.jpg",
    blobColor: "bg-[#7E57C2]",
  },
];

/* ─────────────────────────────────────────────────────────────
   SECTION 3: OPERATIONAL GUIDES & INSIGHTS (THE 5 REQUESTED ARTICLES)
   ───────────────────────────────────────────────────────────── */
export interface GuideArticle {
  id: string;
  category: "Workflow" | "eCourts" | "Client Portal" | "Documents" | "Product updates";
  readTime: string;
  title: string;
  desc: string;
  date: string;
  imgSrc: string;
  blobColor: string;
  badgeColor: string;
}

const GUIDES_DATA: GuideArticle[] = [
  {
    id: "guide-1",
    category: "Workflow",
    readTime: "4 min read",
    title: "Set up your firm workspace in under ten minutes.",
    desc: "A step-by-step walkthrough on establishing matter taxonomies, partner assignments, and chamber billing rates.",
    date: "November 2026",
    imgSrc: "/images/resources/laptop-collaboration.jpg", // The user's uploaded real photograph!
    blobColor: "bg-[#FF7A59]",
    badgeColor: "bg-orange-50 text-orange-800 border-orange-200",
  },
  {
    id: "guide-2",
    category: "eCourts",
    readTime: "6 min read",
    title: "Stay ahead of court dates with automated CNR binding.",
    desc: "How Indian litigation chambers eliminate missed hearings by syncing High Court and District Court cause lists directly.",
    date: "November 2026",
    imgSrc: "/images/resources/ecourts-hearing.jpg",
    blobColor: "bg-[#00A389]",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    id: "guide-3",
    category: "Client Portal",
    readTime: "5 min read",
    title: "Give clients the right view without leaking internal drafts.",
    desc: "Best practices for client portal access control, privilege boundaries, and self-service status visibility.",
    date: "October 2026",
    imgSrc: "/images/resources/team-meeting.jpg",
    blobColor: "bg-[#7E57C2]",
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
  },
  {
    id: "guide-4",
    category: "Documents",
    readTime: "7 min read",
    title: "Turn scanned court orders into searchable case intelligence.",
    desc: "Using OCR text extraction and automated entity detection on bilingual Indian legal filings.",
    date: "October 2026",
    imgSrc: "/images/resources/documents-stack.jpg",
    blobColor: "bg-[#F5A623]",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    id: "guide-5",
    category: "Product updates",
    readTime: "3 min read",
    title: "What’s new in Zobay Legal: Autumn 2026 release notes.",
    desc: "New cause-list monitoring bench views, faster multi-page PDF processing, and enhanced audit trails.",
    date: "November 2026",
    imgSrc: "/images/resources/desk-work.jpg",
    blobColor: "bg-[#3B82F6]",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    id: "guide-6",
    category: "Workflow",
    readTime: "6 min read",
    title: "Chamber Briefing Books: Streamlining oral arguments for Senior Counsel.",
    desc: "How modern law chambers compile tabbed bench filings, interim stay orders, and cross-examination notes into zero-latency briefing files.",
    date: "October 2026",
    imgSrc: "/images/resources/advocate-briefcase.jpg",
    blobColor: "bg-[#10B981]",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredGuides = GUIDES_DATA.filter(
    (g) => activeCategory === "All" || g.category.toLowerCase() === activeCategory.toLowerCase()
  );

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
    }, 1800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      <MarketingHeader />

      <main className="flex-1">
        {/* ── Page Hero with 3-Section Anchor Navigator ── */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 border-b border-[#E5E0D8] bg-[#FAF9F6]">
          <Container>
            <div className="max-w-3xl space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E0D8] text-xs font-semibold uppercase tracking-wider text-[#17324D] shadow-2xs">
                <Scale className="size-3.5 text-[#B48652]" />
                <span>Legal Hub · Practice Resources &amp; Editorial</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-serif font-normal tracking-tight text-[#111820] leading-[1.08]">
                Legal Resources, Templates &amp; Insights
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
                Curated operational resources for Indian law chambers and corporate legal teams—including customizable legal templates, recent law amendments with live court intelligence, and practical workflow guides.
              </p>

              {/* Quick Jump Navigation */}
              <div className="pt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href="#templates-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E0D8] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-2xs transition-colors cursor-pointer"
                >
                  <FileText className="size-3.5 text-[#B48652]" />
                  <span>1. Legal Templates</span>
                </a>
                <a
                  href="#news-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E0D8] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-2xs transition-colors cursor-pointer"
                >
                  <Newspaper className="size-3.5 text-blue-600" />
                  <span>2. Law Updates &amp; Live Court</span>
                </a>
                <a
                  href="#guides-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E0D8] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-2xs transition-colors cursor-pointer"
                >
                  <BookOpen className="size-3.5 text-emerald-600" />
                  <span>3. Operational Guides</span>
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            SECTION 1: LEGAL TEMPLATES (FOR FIRMS AND CLIENTS)
           ═════════════════════════════════════════════════════════════ */}
        <section id="templates-section" className="py-16 sm:py-20 border-b border-[#E5E0D8] bg-[#FAF9F6]">
          <Container>
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#B48652] uppercase tracking-wider">
                  <FileCheck2 className="size-4" />
                  <span>Section 01 · Legal Templates</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#111820] tracking-tight">
                  Free Legal Templates for Law Firms &amp; Clients
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Ready-to-use, court-tested draft agreements, engagement terms, intake sheets, and hearing memos designed to standardize your chamber operations.
                </p>
              </div>

              <div className="text-xs font-medium text-slate-500 self-start md:self-end">
                6 Standardized Formats · 100% Free Download
              </div>
            </div>

            {/* Templates 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#17324D]/40 transition-all duration-300 flex flex-col group text-left"
                >
                  {/* Photo Header with Soft Organic Blob Accent */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EDE4] p-2.5">
                    <div
                      className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${tpl.blobColor} opacity-70 blur-xs transition-transform duration-500 group-hover:scale-110`}
                    />
                    <div
                      className={`absolute -top-4 -left-4 w-16 h-16 rounded-full ${tpl.blobColor} opacity-30 blur-xs`}
                    />

                    {/* Real Authentic Photo */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xs">
                      <img
                        src={tpl.imgSrc}
                        alt={tpl.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                      />
                    </div>

                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-semibold pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-md bg-white/95 border border-[#E5E0D8] text-slate-800 shadow-2xs">
                        {tpl.audience}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/90 text-slate-700 font-mono text-[10px] shadow-2xs">
                        {tpl.format}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10.5px] text-[#B48652] uppercase font-bold tracking-wider">
                        {tpl.category}
                      </span>
                      <h3 className="font-serif text-lg font-normal text-slate-900 group-hover:text-[#17324D] transition-colors leading-snug">
                        {tpl.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1 line-clamp-3">
                        {tpl.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F0ECE4] flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 font-mono">
                        {tpl.downloads}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleDownload(tpl.id)}
                        disabled={downloadingId === tpl.id}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                      >
                        {downloadingId === tpl.id ? (
                          <>
                            <Check className="size-3.5 text-emerald-400" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Download className="size-3.5 text-[#B48652]" />
                            <span>Download</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            SECTION 2: LEGAL NEWS, STATUTORY AMENDMENTS & LIVE COURT SYNC
           ═════════════════════════════════════════════════════════════ */}
        <section id="news-section" className="py-16 sm:py-20 border-b border-[#E5E0D8] bg-[#FAF9F6]">
          <Container>
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                  <Newspaper className="size-4" />
                  <span>Section 02 · Law Updates &amp; Live Court Intelligence</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#111820] tracking-tight">
                  Recent Legal Amendments &amp; Live Court Feed
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Track newly enacted statutes, procedural rule changes, and real-time High Court cause list movements in one unified place.
                </p>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 self-start md:self-end shadow-2xs">
                <Radio className="size-3 text-emerald-600 animate-pulse" />
                <span>eCourts Live Sync Active</span>
              </div>
            </div>

            {/* Live Courtroom Intelligence Feed Box */}
            <div className="mb-12 rounded-2xl bg-white border border-[#E5E0D8] p-6 sm:p-7 shadow-2xs text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#17324D]">
                    <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Live Courtroom Board &amp; Cause List Tracker</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Real-time bench progress recorded across major Indian High Courts &amp; Supreme Court.
                  </p>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Auto-refreshed 2 mins ago
                </div>
              </div>

              {/* 4 Live Court Tickers */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                {[
                  {
                    court: "Supreme Court of India",
                    bench: "CJI Court · Court 1",
                    item: "Item #14 Called",
                    stage: "Final Disposal",
                    status: "Hearing in progress",
                    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
                  },
                  {
                    court: "High Court of Delhi",
                    bench: "Commercial Division · Hall 3",
                    item: "Item #22 Next",
                    stage: "Interim Injunction",
                    status: "Pass-over till 2:15 PM",
                    color: "text-amber-800 bg-amber-50 border-amber-200",
                  },
                  {
                    court: "High Court of Bombay",
                    bench: "Original Side · Hall 12",
                    item: "Item #09 Concluded",
                    stage: "Section 34 Arb",
                    status: "Stay Order dictation ongoing",
                    color: "text-blue-700 bg-blue-50 border-blue-200",
                  },
                  {
                    court: "High Court of Karnataka",
                    bench: "Writ Division · Hall 4",
                    item: "Item #18 Listed",
                    stage: "Notice Returnable",
                    status: "Listed after supplementary",
                    color: "text-slate-700 bg-slate-50 border-slate-200",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#EAE6DF] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">{item.court}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold font-mono border ${item.color}`}>
                        {item.item}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">{item.bench}</p>
                    <div className="pt-1.5 border-t border-slate-200/60 flex items-center justify-between text-[10.5px]">
                      <span className="text-slate-400">{item.stage}</span>
                      <span className="text-slate-700 font-semibold">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Law Updates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {LAW_UPDATES.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#17324D]/40 transition-all duration-300 flex flex-col text-left group"
                >
                  {/* Photo Header with Soft Organic Blob Accent */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2EDE4] p-2.5">
                    <div
                      className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${item.blobColor} opacity-70 blur-xs transition-transform duration-500 group-hover:scale-110`}
                    />
                    <div
                      className={`absolute -top-4 -left-4 w-16 h-16 rounded-full ${item.blobColor} opacity-30 blur-xs`}
                    />

                    {/* Real Authentic Photo */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xs">
                      <img
                        src={item.imgSrc}
                        alt={item.headline}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                      />
                    </div>

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-semibold pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-md bg-white/95 border border-[#E5E0D8] text-blue-900 shadow-2xs">
                        {item.badge}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/90 text-slate-700 font-mono text-[10px] shadow-2xs">
                        {item.impactScore}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[11px] text-[#B48652] uppercase font-bold tracking-wider">
                        {item.statute} · {item.date}
                      </span>
                      <h3 className="font-serif text-xl font-normal text-slate-900 group-hover:text-[#17324D] transition-colors leading-snug">
                        {item.headline}
                      </h3>

                      {/* What Changed Box */}
                      <div className="mt-3 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE6DF] space-y-1.5 text-xs">
                        <div>
                          <strong className="text-slate-800 font-semibold">What Changed in the Law:</strong>
                          <p className="text-slate-600 mt-0.5 leading-relaxed">{item.whatChanged}</p>
                        </div>
                        <div className="pt-2 border-t border-slate-200/80">
                          <strong className="text-blue-900 font-semibold">Action Required for Chambers:</strong>
                          <p className="text-slate-700 mt-0.5 font-medium">{item.actionRequired}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#F0ECE4] flex items-center justify-between">
                      <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1.5">
                        <Check className="size-3.5 text-emerald-600" />
                        <span>Compliant in Zobay Legal v4.2</span>
                      </span>
                      <span className="text-xs font-semibold text-[#17324D] group-hover:text-[#B48652] transition-colors flex items-center gap-1">
                        <span>Read full circular</span>
                        <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            SECTION 3: OPERATIONAL GUIDES (FRONTLINE DATA SOLUTIONS STYLE)
           ═════════════════════════════════════════════════════════════ */}
        <section id="guides-section" className="py-16 sm:py-24 border-b border-[#E5E0D8] bg-[#FAF9F6]">
          <Container>
            {/* Header with Title and Subtitle */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  <BookOpen className="size-4" />
                  <span>Section 03 · Operational Guides &amp; Insights</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#111820] tracking-tight">
                  Chamber Practice &amp; Technology Guides
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  Step-by-step operational workflows, case management tutorials, and release notes for modern Indian legal practices.
                </p>
              </div>

              {/* Right Side Pill Indicator */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D8] text-xs font-semibold text-slate-700 shadow-2xs self-start md:self-end">
                <Sparkles className="size-3.5 text-[#B48652]" />
                <span>6 Comprehensive Guides</span>
              </div>
            </div>

            {/* ── Category Filter Tabs (Frontline Style with All, Workflow, eCourts, etc.) ── */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-[#E5E0D8]">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  "All",
                  "Workflow",
                  "eCourts",
                  "Client Portal",
                  "Documents",
                  "Product updates",
                ].map((category) => {
                  const isActive = activeCategory.toLowerCase() === category.toLowerCase();
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer shadow-2xs",
                        isActive
                          ? "bg-[#17324D] text-white font-semibold shadow-xs"
                          : "bg-white text-slate-700 border border-[#E5E0D8] hover:border-slate-400 hover:text-slate-900"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Right Categories Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5E0D8] text-xs sm:text-sm font-medium text-slate-700 hover:border-[#17324D] transition-colors cursor-pointer shadow-2xs"
                >
                  <SlidersHorizontal className="size-3.5 text-slate-500" />
                  <span>Filter: {activeCategory}</span>
                  <ChevronDown className={cn("size-3.5 transition-transform", isDropdownOpen && "rotate-180")} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-[#E5E0D8] shadow-lg py-1.5 z-20 text-left">
                    {[
                      "All",
                      "Workflow",
                      "eCourts",
                      "Client Portal",
                      "Documents",
                      "Product updates",
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveCategory(cat);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 text-xs font-medium transition-colors cursor-pointer flex items-center justify-between",
                          activeCategory === cat
                            ? "bg-slate-50 text-[#17324D] font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        <span>{cat}</span>
                        {activeCategory === cat && <Check className="size-3.5 text-[#B48652]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ── Guides 3-Column Grid (Frontline Style Real Photos + Decorative Blobs) ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredGuides.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#17324D]/40 transition-all duration-300 flex flex-col text-left cursor-pointer"
                >
                  {/* Photo Header with Soft Organic Blob Accent */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EDE4] p-2.5">
                    {/* Organic Decorative Corner Blob (Frontline Mockup Style) */}
                    <div
                      className={`absolute -bottom-6 -right-6 w-28 h-28 rounded-full ${item.blobColor} opacity-70 blur-xs transition-transform duration-500 group-hover:scale-110`}
                    />
                    <div
                      className={`absolute -top-6 -left-6 w-20 h-20 rounded-full ${item.blobColor} opacity-30 blur-xs`}
                    />

                    {/* Real High-Resolution Photo */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xs">
                      <img
                        src={item.imgSrc}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                      />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#B48652] uppercase tracking-wider font-bold text-[11px]">
                          {item.category}
                        </span>
                        <span className="text-slate-400 font-mono text-[10.5px]">
                          {item.date} · {item.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-normal text-slate-900 group-hover:text-[#17324D] transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F0ECE4] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#17324D] group-hover:text-[#B48652] transition-colors flex items-center gap-1.5">
                        <span>Read guide</span>
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                        {item.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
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
