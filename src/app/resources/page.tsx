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
  Search,
  Radio,
  FileCheck2,
  AlertCircle,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import {
  RetainerAgreementSvg,
  ChamberNdaSvg,
  ClientIntakeSvg,
  CourtDispatchSvg,
  ChronologyBriefSvg,
  EvidenceIndexSvg,
  BnsStatuteSvg,
  SupremeCourtSvg,
  CommercialCourtsSvg,
  DpdpComplianceSvg,
  WorkspaceSetupSvg,
  CnrSyncSvg,
  ClientPortalSvg,
  OcrScanSvg,
  ReleaseNotesSvg,
  BriefingBookStaySvg,
} from "@/components/marketing/resources/ResourceVectorArt";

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
  svgComponent: React.ComponentType<{ className?: string }>;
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
    svgComponent: RetainerAgreementSvg,
  },
  {
    id: "tpl-2",
    title: "Standard Chamber Non-Disclosure & Privilege Agreement (NDA)",
    audience: "For Clients & Firms",
    category: "Chamber Operations",
    format: "DOCX + PDF",
    desc: "Mutual attorney-client privilege clauses, trade secret isolation, and strict ethical wall protections for sensitive matters.",
    downloads: "1,890+ downloads",
    svgComponent: ChamberNdaSvg,
  },
  {
    id: "tpl-3",
    title: "Litigation Client Intake & Conflict Clearance Sheet",
    audience: "For Law Firms",
    category: "Client Intake",
    format: "XLSX + PDF",
    desc: "Mandatory corporate party disclosures, adverse counsel tracking, and chamber matter taxonomy classification checklist.",
    downloads: "3,110+ downloads",
    svgComponent: ClientIntakeSvg,
  },
  {
    id: "tpl-4",
    title: "Certified Court Hearing Status Dispatch Memo",
    audience: "For Clients & Firms",
    category: "Court Practice",
    format: "DOCX + PDF",
    desc: "Client-facing operative order extract format detailing bench remarks, interim stay status, and verified next listing dates.",
    downloads: "4,600+ downloads",
    svgComponent: CourtDispatchSvg,
  },
  {
    id: "tpl-5",
    title: "Senior Counsel Oral Argument Brief & Chronology Book",
    audience: "For Trial Advocates",
    category: "Trial Briefing",
    format: "DOCX + PDF",
    desc: "Tabbed bench compilation layout with indexed SCC precedent ratios, petition page cross-references, and counter-affidavit flags.",
    downloads: "2,750+ downloads",
    svgComponent: ChronologyBriefSvg,
  },
  {
    id: "tpl-6",
    title: "Comprehensive Evidence Index & Chain-of-Custody Sheet",
    audience: "For Law Firms",
    category: "Court Practice",
    format: "XLSX + PDF",
    desc: "Bilingual document log tracking original annexures, certified true copy tokens, and verified court filing stamps.",
    downloads: "1,980+ downloads",
    svgComponent: EvidenceIndexSvg,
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
  svgComponent: React.ComponentType<{ className?: string }>;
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
    svgComponent: BnsStatuteSvg,
  },
  {
    id: "news-2",
    badge: "Court Circular",
    statute: "Supreme Court of India · e-Filing 3.0",
    date: "Enforced November 2026",
    headline: "Mandatory PDF/A-1b Standard & Embedded Bookmarking Guidelines",
    whatChanged:
      "All special leave petitions (SLP) and writ filings require bilingual OCR text layers and hyperlinked index bookmarks corresponding to paper page numbers.",
    actionRequired: "Run automated OCR and bookmark validation on scanned court orders prior to token stamping.",
    impactScore: "High Impact",
    svgComponent: SupremeCourtSvg,
  },
  {
    id: "news-3",
    badge: "Procedure Update",
    statute: "Commercial Courts Act (Case Management Timelines)",
    date: "Recent Precedent Order",
    headline: "Strict 120-Day Limit on Written Statements Reaffirmed",
    whatChanged:
      "High Courts confirm forfeiture of right to file defence on expiry of 120 days from summons date, regardless of consent adjournments.",
    actionRequired: "Enable automated day-count countdowns synced to bailiff and postal tracking receipts.",
    impactScore: "Chamber Critical",
    svgComponent: CommercialCourtsSvg,
  },
  {
    id: "news-4",
    badge: "High Court Alert",
    statute: "Digital Personal Data Protection (DPDP) Chamber Rules",
    date: "Compliance Directive",
    headline: "Privilege Isolation Standards for In-House & Outside Counsel Communications",
    whatChanged:
      "Bar Councils emphasize strict data boundary protocols; transmitting unencrypted case briefs via public messaging violates audit guidelines.",
    actionRequired: "Shift all general counsel draft exchanges to authenticated client portal dispatches.",
    impactScore: "Compliance Alert",
    svgComponent: DpdpComplianceSvg,
  },
];

const LIVE_COURT_FEED = [
  {
    court: "Supreme Court of India",
    hall: "Court Hall 1 · Hon'ble CJI Bench",
    item: "Item #24 Argued",
    status: "Stay Order Dictated",
    time: "Live 11:15 AM",
    note: "Interim relief continued till 15 Dec 2026. Certified copy in transcription.",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    court: "Delhi High Court",
    hall: "Court Hall 14 · Division Bench",
    item: "Item #12 Ongoing",
    status: "Hearing in Progress",
    time: "Live 11:20 AM",
    note: "Senior Counsel oral arguments on Ground 8 (Tender bank guarantee encashment).",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    court: "Bombay High Court",
    hall: "Commercial Division · Court 8",
    item: "Item #19 Ready",
    status: "Next on Board",
    time: "Live 11:22 AM",
    note: "Arbitration Section 9 application listed after short passover.",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    court: "Karnataka High Court",
    hall: "Court Hall 4 · Principal Bench",
    item: "Item #06 Disposed",
    status: "Order Stamped",
    time: "Live 11:05 AM",
    note: "Vakalatnama accepted; Caveat No. 142 discharged with liberty to amend.",
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
  },
];

/* ─────────────────────────────────────────────────────────────
   SECTION 3: GUIDES & OPERATIONAL INSIGHTS (Exact Reference Design)
   ───────────────────────────────────────────────────────────── */
export interface ResourceArticle {
  id: string;
  category: "Workflow" | "eCourts" | "Client Portal" | "Documents" | "Product updates";
  readTime: string;
  title: string;
  desc: string;
  date: string;
  svgComponent: React.ComponentType<{ className?: string }>;
  stickerStyle: {
    corner: "bl" | "tl-tr" | "tl-br" | "tr" | "tl-bl";
    color1: string;
    color2?: string;
  };
}

const CATEGORIES = ["All", "Workflow", "eCourts", "Client Portal", "Documents", "Product updates"];

const GUIDES_DATA: ResourceArticle[] = [
  {
    id: "guide-1",
    category: "Workflow",
    readTime: "4 min read",
    title: "Set up your firm workspace in under ten minutes.",
    desc: "A step-by-step walkthrough on establishing matter taxonomies, partner assignments, and chamber billing rates.",
    date: "November 2026",
    svgComponent: WorkspaceSetupSvg,
    stickerStyle: {
      corner: "bl",
      color1: "bg-[#F97316]", // Warm Orange bottom-left
    },
  },
  {
    id: "guide-2",
    category: "eCourts",
    readTime: "6 min read",
    title: "Stay ahead of court dates with automated CNR binding.",
    desc: "How Indian litigation chambers eliminate missed hearings by syncing High Court and District Court cause lists directly.",
    date: "November 2026",
    svgComponent: CnrSyncSvg,
    stickerStyle: {
      corner: "tl-tr",
      color1: "bg-[#FB923C]", // Peach top-left
      color2: "bg-[#10B981]", // Emerald top-right
    },
  },
  {
    id: "guide-3",
    category: "Client Portal",
    readTime: "5 min read",
    title: "Give clients the right view without leaking internal drafts.",
    desc: "Best practices for client portal access control, privilege boundaries, and self-service status visibility.",
    date: "October 2026",
    svgComponent: ClientPortalSvg,
    stickerStyle: {
      corner: "tl-br",
      color1: "bg-[#F43F5E]", // Coral top-left
      color2: "bg-[#8B5CF6]", // Royal purple bottom-right
    },
  },
  {
    id: "guide-4",
    category: "Documents",
    readTime: "7 min read",
    title: "Turn scanned court orders into searchable case intelligence.",
    desc: "Using OCR text extraction and automated entity detection on bilingual Indian legal filings.",
    date: "October 2026",
    svgComponent: OcrScanSvg,
    stickerStyle: {
      corner: "tl-bl",
      color1: "bg-[#F59E0B]", // Amber top-left
      color2: "bg-[#3B82F6]", // Sky blue bottom-left
    },
  },
  {
    id: "guide-5",
    category: "Product updates",
    readTime: "3 min read",
    title: "What’s new in Zobay Legal: Autumn 2026 release notes.",
    desc: "New cause-list monitoring bench views, faster multi-page PDF processing, and enhanced audit trails.",
    date: "November 2026",
    svgComponent: ReleaseNotesSvg,
    stickerStyle: {
      corner: "tr",
      color1: "bg-[#06B6D4]", // Cyan top-right
    },
  },
  {
    id: "guide-6",
    category: "Workflow",
    readTime: "5 min read",
    title: "Structuring senior counsel briefing books for urgent High Court stay hearings.",
    desc: "Tabbed bench compilations, bookmarked SCC precedent ratios, and tamper-proof digital paper trails for court halls.",
    date: "October 2026",
    svgComponent: BriefingBookStaySvg,
    stickerStyle: {
      corner: "tl-tr",
      color1: "bg-[#EC4899]",
      color2: "bg-[#14B8A6]",
    },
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
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      <MarketingHeader />

      <main className="flex-1">
        {/* ── Page Hero with 3-Section Anchor Navigator ── */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="max-w-3xl space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#17324D] shadow-2xs">
                <Scale className="size-3.5 text-[#B48652]" />
                <span>Legal Hub · Practice Resources</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight text-[#111820] leading-[1.08]">
                Legal Resources, Templates &amp; News
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
                Curated operational resources for Indian law chambers and corporate legal teams—including customizable legal templates, recent law amendments with live court intelligence, and practical workflow guides.
              </p>

              {/* Quick Jump Pills for the 3 Dedicated Sections */}
              <div className="pt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href="#templates-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D8DDD9] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-xs transition-colors"
                >
                  <FileText className="size-3.5 text-[#B48652]" />
                  <span>1. Legal Templates</span>
                </a>
                <a
                  href="#news-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D8DDD9] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-xs transition-colors"
                >
                  <Newspaper className="size-3.5 text-blue-600" />
                  <span>2. Law Updates &amp; Live Court</span>
                </a>
                <a
                  href="#guides-section"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D8DDD9] hover:border-[#17324D] text-xs font-semibold text-slate-700 hover:text-[#17324D] shadow-xs transition-colors"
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
        <section id="templates-section" className="py-16 sm:py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-2 text-left">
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

            {/* Templates 3-Column Grid with Dedicated Topic-Specific SVGs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {TEMPLATES.map((tpl) => {
                const SvgComponent = tpl.svgComponent;
                return (
                  <div
                    key={tpl.id}
                    className="bg-white border border-[#D8DDD9] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#17324D] transition-all duration-300 flex flex-col group text-left"
                  >
                    {/* Unique Topic SVG Illustration */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-[#D8DDD9]">
                      <SvgComponent className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-102" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold text-white pointer-events-none">
                        <span className="px-2.5 py-1 rounded-md bg-[#17324D]/90 backdrop-blur-xs border border-white/20">
                          {tpl.audience}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs font-mono">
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
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#17324D] transition-colors leading-snug">
                          {tpl.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed pt-1">
                          {tpl.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#D8DDD9] flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-mono">
                          {tpl.downloads}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleDownload(tpl.id)}
                          disabled={downloadingId === tpl.id}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#17324D] hover:bg-[#102438] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
                        >
                          {downloadingId === tpl.id ? (
                            <>
                              <Check className="size-3.5 text-emerald-400" />
                              <span>Ready to Save</span>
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
                );
              })}
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            SECTION 2: LEGAL NEWS, STATUTORY AMENDMENTS & LIVE COURT SYNC
           ═════════════════════════════════════════════════════════════ */}
        <section id="news-section" className="py-16 sm:py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-2 text-left">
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
            <div className="mb-12 rounded-2xl bg-white border border-[#D8DDD9] p-6 sm:p-7 shadow-xs text-left">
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
                <span className="text-[11px] font-mono text-slate-400">
                  Auto-refreshing every 60s
                </span>
              </div>

              {/* Live Ticker Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                {LIVE_COURT_FEED.map((feed, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {feed.court}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {feed.time}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-600 font-medium truncate">
                      {feed.hall}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-[#17324D]">
                        {feed.item}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${feed.badgeColor}`}>
                        {feed.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-tight pt-1 border-t border-slate-200/60">
                      {feed.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Law Updates & What Changed Grid (4 Detailed Cards with Unique SVGs) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 text-left">
              {LAW_UPDATES.map((item) => {
                const SvgComponent = item.svgComponent;
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-[#D8DDD9] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#17324D] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Topic SVG Illustration */}
                      <div className="relative aspect-[21/9] w-full overflow-hidden bg-slate-100 border-b border-[#D8DDD9]">
                        <SvgComponent className="w-full h-full object-cover select-none" />
                        
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                          <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs text-[11px] font-bold text-slate-900">
                            {item.badge}
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-rose-500/90 text-white text-[10.5px] font-bold">
                            {item.impactScore}
                          </span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-6 space-y-4">
                        <div className="space-y-1">
                          <div className="text-[11px] text-blue-600 font-mono font-bold">
                            {item.statute} · {item.date}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 leading-snug">
                            {item.headline}
                          </h3>
                        </div>

                        {/* What Changed Box */}
                        <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs space-y-1">
                          <div className="font-bold text-amber-900 flex items-center gap-1.5">
                            <AlertCircle className="size-3.5 text-amber-700" />
                            <span>What Changed in the Law:</span>
                          </div>
                          <p className="text-amber-950/90 leading-relaxed">
                            {item.whatChanged}
                          </p>
                        </div>

                        {/* Chamber Action Required */}
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                          <div className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Check className="size-3.5 text-emerald-600" />
                            <span>Recommended Chamber Action:</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed">
                            {item.actionRequired}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#17324D] hover:text-[#B48652] transition-colors"
                      >
                        <span>Read full legal advisory breakdown</span>
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            SECTION 3: GUIDES & OPERATIONAL INSIGHTS (Exact Reference Design)
           ═════════════════════════════════════════════════════════════ */}
        <section id="guides-section" className="py-16 sm:py-20 bg-[#F6F5F0]">
          <Container>
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  <BookOpen className="size-4" />
                  <span>Section 03 · Operational Guides</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#111820] tracking-tight">
                  Our Blog &amp; Insights
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Practical guides for organizing matters, deadlines, documents, clients, and chamber workflows with crisp vector intelligence.
                </p>
              </div>

              {/* Categories Dropdown Button */}
              <div className="relative shrink-0 self-start md:self-end">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8DDD9] hover:border-slate-400 bg-white text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="size-3.5 text-slate-500" />
                  <span>Categories</span>
                  <ChevronDown className={`size-3.5 text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-[#D8DDD9] shadow-xl py-1.5 z-30 text-left"
                    >
                      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Filter by Topic
                      </div>
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setActiveCategory(cat);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-xs text-left transition-colors cursor-pointer ${
                            activeCategory === cat
                              ? "bg-slate-50 font-bold text-[#17324D]"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
                          }`}
                        >
                          <span>{cat}</span>
                          {activeCategory === cat && <Check className="size-3.5 text-[#17324D]" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Category Filter Pills Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none text-left">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "border border-[#17324D] text-white bg-[#17324D] shadow-xs"
                        : "border border-[#D8DDD9] text-slate-700 hover:text-slate-900 hover:border-slate-400 bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* 3-Column Guides Grid with Signature Geometric Stickers & Unique Topic SVGs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 text-left">
              {filteredGuides.map((guide, idx) => {
                const SvgComponent = guide.svgComponent;
                return (
                  <motion.article
                    key={guide.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: (idx % 3) * 0.08, duration: 0.65, ease: framerEase }}
                    className="flex flex-col group cursor-pointer bg-white border border-[#D8DDD9] rounded-2xl p-4 sm:p-5 shadow-xs hover:border-[#17324D] hover:shadow-md transition-all duration-300"
                  >
                    {/* Top Vector Container with Geometric Corner Stickers */}
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 shadow-2xs border border-slate-100">
                      <SvgComponent className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-102" />

                      {/* Decorative Geometric Stickers Matching Reference Screenshot */}
                      {guide.stickerStyle.corner === "bl" && (
                        <div
                          className={`absolute -bottom-2 -left-2 size-12 rounded-tr-3xl rounded-br-md ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}

                      {guide.stickerStyle.corner === "tl-tr" && (
                        <>
                          <div
                            className={`absolute -top-2 -left-2 size-12 rounded-br-3xl ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                          />
                          {guide.stickerStyle.color2 && (
                            <div
                              className={`absolute -top-2 -right-2 size-12 rounded-bl-3xl ${guide.stickerStyle.color2} opacity-90 shadow-xs pointer-events-none`}
                            />
                          )}
                        </>
                      )}

                      {guide.stickerStyle.corner === "tl-br" && (
                        <>
                          <div
                            className={`absolute -top-2 -left-2 size-12 rounded-br-3xl ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                          />
                          {guide.stickerStyle.color2 && (
                            <div
                              className={`absolute -bottom-2 -right-2 size-12 rounded-tl-3xl ${guide.stickerStyle.color2} opacity-90 shadow-xs pointer-events-none`}
                            />
                          )}
                        </>
                      )}

                      {guide.stickerStyle.corner === "tr" && (
                        <div
                          className={`absolute -top-2 -right-2 size-12 rounded-bl-3xl ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}

                      {guide.stickerStyle.corner === "tl-bl" && (
                        <>
                          <div
                            className={`absolute -top-2 -left-2 size-12 rounded-br-3xl ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                          />
                          {guide.stickerStyle.color2 && (
                            <div
                              className={`absolute -bottom-2 -left-2 size-12 rounded-tr-3xl ${guide.stickerStyle.color2} opacity-90 shadow-xs pointer-events-none`}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        {/* Category in Bold */}
                        <div className="text-xs font-bold text-slate-900 group-hover:text-[#17324D] transition-colors">
                          {guide.category}
                        </div>

                        {/* Date and Read Time Line */}
                        <div className="text-[11.5px] text-slate-500 font-normal">
                          {guide.date} · {guide.readTime}
                        </div>

                        {/* Headline */}
                        <h3 className="text-lg sm:text-[19px] font-bold text-slate-900 leading-snug group-hover:text-[#17324D] transition-colors pt-1">
                          {guide.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-2 leading-relaxed pt-0.5">
                          {guide.desc}
                        </p>
                      </div>

                      {/* Read Guide Link */}
                      <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-[#17324D] group-hover:text-[#B48652] transition-colors">
                        <span>Read guide</span>
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ── Pre-Footer CTA ── */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}

