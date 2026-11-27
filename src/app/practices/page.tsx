"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface PracticeData {
  id: string;
  slug: string;
  number: string;
  name: string;
  tier?: string;
  sidebarBadge: string;
  title: string;
  subtitle: string;
  summary: string;
  feeAmount: string;
  feeUnit?: string;
  feeSubtitle: string;
  feeDesc: string;
  image: string;
  imagePosition: "left" | "right";
  whatWeHandle: string[];
  whenClientsCallUs: string[];
  whereWeArgue?: string[];
  fixedPackages?: {
    price: string;
    timeline: string;
    title: string;
    bullets: string[];
  }[];
  subpoenaChecklist?: {
    type: "do" | "dont";
    text: string;
  }[];
  leads: {
    name: string;
    role: string;
    years: string;
    phone: string;
  }[];
  results: {
    stat: string;
    unit?: string;
    headline: string;
    desc: string;
    tag: string;
    year: string;
  }[];
}

const PRACTICES: PracticeData[] = [
  {
    id: "matters",
    slug: "matters",
    number: "01",
    name: "Matters & cases",
    tier: "Starter",
    sidebarBadge: "From Starter",
    title: "Matters & cases,",
    subtitle: "one connected truth.",
    summary:
      "One source of truth for the case team, activity, deadlines, hearings, documents and history. Every record, memo and order stays linked to the matter.",
    feeAmount: "Starter",
    feeSubtitle: "Case workspace & teams",
    feeDesc:
      "Full case lifecycle management with role-based access, team assignments, and complete chronological audit history.",
    image: "/images/features/matters-feature.webp",
    imagePosition: "left",
    whatWeHandle: [
      "Single-pane case workspaces with team collaboration",
      "Dynamic case timeline and chronological action history",
      "Team assignments, role boundaries and matter permissions",
      "Priority flagging, limitation alerts and stage tracking",
      "Opposing counsel records and party relationship trees",
      "Connected notes, case diaries and billable time logs",
      "Cross-matter search across documents and client records",
      "Exportable matter summaries and case brief generators",
    ],
    whenClientsCallUs: [
      "Multiple associates are working on the same brief without shared context.",
      "A client calls asking for immediate status on a pending matter.",
      "Crucial orders and evidence are scattered across personal inboxes.",
    ],
    whereWeArgue: [
      "Supreme Court of India",
      "High Court of Delhi",
      "Bombay High Court",
      "NCLAT & NCLT",
      "District & Sessions Courts",
      "Arbitration Tribunals",
    ],
    leads: [
      {
        name: "Case Operations Team",
        role: "Workspace Architecture",
        years: "Built for Indian practice",
        phone: "+91 98200 12345",
      },
    ],
    results: [
      {
        stat: "100%",
        headline: "Matter records unified in single workspace",
        desc: "Eliminates duplicate tracking across Excel spreadsheets and scattered WhatsApp groups.",
        tag: "Efficiency",
        year: "2026",
      },
      {
        stat: "3.5x",
        headline: "Faster matter handoffs between senior advocates & juniors",
        desc: "Complete context preserved when delegating drafting and hearing preparations.",
        tag: "Speed",
        year: "2026",
      },
    ],
  },
  {
    id: "clients",
    slug: "clients",
    number: "02",
    name: "Clients & relationships",
    tier: "Starter",
    sidebarBadge: "From Starter",
    title: "Clients & relationships,",
    subtitle: "transparent by design.",
    summary:
      "Keep client information, interactions, cases and portal access in one unified record. Clients see their active matters, next dates, and shared documents without calling your office.",
    feeAmount: "Starter",
    feeSubtitle: "Client records & portal",
    feeDesc:
      "Direct client portal access with controlled visibility into case progress, upcoming hearings, and firm-shared orders.",
    image: "/images/features/clients-feature.webp",
    imagePosition: "right",
    whatWeHandle: [
      "Unified client profile with multi-matter association",
      "Self-service client portal with secure document viewing",
      "Automated hearing date updates without phone inquiries",
      "Interaction log: emails, calls, memos and meeting notes",
      "Billing history, invoice tracking and fee arrangements",
      "Corporate client hierarchy and authorized signatory tracking",
      "Instant WhatsApp & email hearing notifications",
      "Customizable portal branding with firm identity",
    ],
    whenClientsCallUs: [
      "Clients repeatedly call the office just to ask when the next hearing is.",
      "Corporate clients demand real-time visibility into matter task completion.",
      "Confidential orders need to be shared securely without unencrypted email attachments.",
    ],
    fixedPackages: [
      {
        price: "Included",
        timeline: "Instant setup",
        title: "Client Portal Access",
        bullets: [
          "Zero client software download required",
          "Role-governed document sharing permissions",
          "Automated next-hearing date alerts",
          "Real-time task milestone tracker",
        ],
      },
    ],
    leads: [
      {
        name: "Client Experience Desk",
        role: "Portal & Relations",
        years: "Enterprise onboarding",
        phone: "+91 98200 12346",
      },
    ],
    results: [
      {
        stat: "70%",
        headline: "Reduction in status inquiry calls from clients",
        desc: "Clients check their portal directly for orders, dates, and milestone progress.",
        tag: "Client Portal",
        year: "2026",
      },
    ],
  },
  {
    id: "hearings",
    slug: "hearings",
    number: "03",
    name: "Hearings & deadlines",
    tier: "Starter",
    sidebarBadge: "From Starter",
    title: "Hearings & deadlines,",
    subtitle: "never miss a listing.",
    summary:
      "Stay ahead of court dates, limitation windows, daily cause lists, and tasks. Synchronized calendar views keep seniors, juniors, and clerks aligned every morning.",
    feeAmount: "Starter",
    feeSubtitle: "Hearings & cause lists",
    feeDesc:
      "Multi-court calendar with automatic cause list scanning, limitation calculation, and daily advocate briefing sheets.",
    image: "/images/features/hearings-feature.webp",
    imagePosition: "left",
    whatWeHandle: [
      "Integrated daily court cause list tracking",
      "Pre-hearing briefing checklist and junior advocate assignments",
      "Statutory limitation period calculators and alert triggers",
      "Court holiday calendars across High Courts & District Courts",
      "Daily morning digest for arguing counsel with serial numbers",
      "Adjournment tracking, previous orders and next stage logs",
      "Conflict detection for simultaneous hearings in different benches",
      "Google & Outlook Calendar bi-directional synchronization",
    ],
    whenClientsCallUs: [
      "Matter is listed unexpectedly as item 4 before another bench.",
      "Limitation period for filing an appeal or objection is approaching.",
      "Senior counsel requires an instant briefing docket on all matters for tomorrow.",
    ],
    fixedPackages: [
      {
        price: "Real-time",
        timeline: "Every morning 7 AM",
        title: "Daily Listing Sheet",
        bullets: [
          "Automated court & item number alerts",
          "Assigned junior advocate contact",
          "Key prayer and previous order summary",
          "One-tap digital briefing file",
        ],
      },
    ],
    leads: [
      {
        name: "Court Operations Wing",
        role: "Listing & Cause Lists",
        years: "eCourts integrated",
        phone: "+91 98200 12347",
      },
    ],
    results: [
      {
        stat: "Zero",
        headline: "Missed limitation deadlines across all active matters",
        desc: "Automated countdown alerts trigger 15, 7, 3, and 1 day before statutory expiry.",
        tag: "Compliance",
        year: "2026",
      },
      {
        stat: "15 min",
        headline: "Daily cause list preparation time vs 2 hours manual clerk review",
        desc: "Automatic matching of CNR and advocate names across daily boards.",
        tag: "Cause Lists",
        year: "2026",
      },
    ],
  },
  {
    id: "documents",
    slug: "documents",
    number: "04",
    name: "Documents & intelligence",
    tier: "Professional",
    sidebarBadge: "Professional",
    title: "Documents & intelligence,",
    subtitle: "read beside the original.",
    summary:
      "Upload, OCR, translate, and review documents without leaving the matter. Intelligent clause extraction detects liability caps, indemnities, and objection windows automatically.",
    feeAmount: "Professional",
    feeSubtitle: "OCR, extraction & diligence",
    feeDesc:
      "High-accuracy legal OCR for scanned petitions and judgments with side-by-side verification and clause tagging.",
    image: "/images/features/documents-feature.webp",
    imagePosition: "left",
    whatWeHandle: [
      "98%+ accuracy OCR for low-resolution court photocopies",
      "Side-by-side original PDF and extracted text checker",
      "Automatic detection of liability caps, arbitration clauses, and indemnities",
      "Objection window and limitation period auto-detection",
      "Bilingual translation support (Hindi and regional languages to English)",
      "Full-text search across thousands of pages of matter pleadings",
      "Automated document index generator and page numbering",
      "Redaction and privilege review tools for production",
    ],
    whenClientsCallUs: [
      "You receive an un-searchable 400-page scanned paperbook from the registry.",
      "Due diligence requires scanning 50 commercial contracts for change of control.",
      "An urgent hearing requires finding one specific clause across 20 volumes.",
    ],
    subpoenaChecklist: [
      { type: "do", text: "Upload scanned petitions for instant searchable OCR conversion." },
      { type: "do", text: "Inspect extracted liability caps side-by-side with original text." },
      { type: "dont", text: "Manually re-type scanned court orders or paperbooks." },
      { type: "dont", text: "Rely on unindexed folders where evidence can get misplaced." },
    ],
    leads: [
      {
        name: "Intelligence & Diligence Team",
        role: "Document AI Systems",
        years: "Advanced Legal NLP",
        phone: "+91 98200 12348",
      },
    ],
    results: [
      {
        stat: "98%",
        headline: "OCR accuracy on degraded registry copies",
        desc: "Turns unreadable court photocopies into searchable, selectable legal text in seconds.",
        tag: "OCR Engine",
        year: "2026",
      },
      {
        stat: "85%",
        headline: "Faster contract due diligence review",
        desc: "Automated extraction highlights non-standard clauses and liability limits instantly.",
        tag: "Intelligence",
        year: "2026",
      },
    ],
  },
  {
    id: "ecourts",
    slug: "ecourts",
    number: "05",
    name: "eCourts & research",
    tier: "Professional",
    sidebarBadge: "Professional",
    title: "eCourts & research,",
    subtitle: "synced with the bench.",
    summary:
      "Link matters by CNR number to follow automated cause lists, daily orders, and certified copy status. Research Supreme Court and High Court judgments in the exact context of your brief.",
    feeAmount: "Professional",
    feeSubtitle: "CNR auto-sync & research",
    feeDesc:
      "Continuous synchronization with eCourts Services API, capturing business transacted and orders as soon as uploaded.",
    image: "/images/features/collaboration-feature.webp",
    imagePosition: "right",
    whatWeHandle: [
      "One-click CNR linking for High Court and District Court matters",
      "Automated retrieval of interim orders and final judgments",
      "Next listing date auto-population from official court registries",
      "Daily business transacted summaries pushed to the matter feed",
      "Contextual legal research engine with precedent citation linking",
      "Overruled law and negative treatment warning badges",
      "Cause list tracking across all commercial benches and tribunals",
      "Registry defect and objection tracking for newly filed suits",
    ],
    whenClientsCallUs: [
      "Court uploads an interim stay order after 6 PM and counsel needs it immediately.",
      "Registry lists a defect that must be cured before tomorrow's board.",
      "Counsel needs supporting citations for a specific High Court bench precedent.",
    ],
    fixedPackages: [
      {
        price: "Automated",
        timeline: "Hourly registry polling",
        title: "CNR Auto-Sync",
        bullets: [
          "Automatic capture of signed interim orders",
          "Next hearing date verification against registry records",
          "Daily business transacted feed",
          "Historical listing record preservation",
        ],
      },
    ],
    leads: [
      {
        name: "eCourts Integration Desk",
        role: "National Registry Network",
        years: "PAN-India court coverage",
        phone: "+91 98200 12349",
      },
    ],
    results: [
      {
        stat: "Instant",
        headline: "Order upload notifications",
        desc: "Receives signed PDF orders directly into matter workspace the moment registry posts them.",
        tag: "eCourts Sync",
        year: "2026",
      },
      {
        stat: "3,000+",
        headline: "Courts & commercial tribunals supported nationwide",
        desc: "Complete coverage from District Courts to High Courts and Supreme Court of India.",
        tag: "Coverage",
        year: "2026",
      },
    ],
  },
  {
    id: "operations",
    slug: "operations",
    number: "06",
    name: "Firm operations",
    tier: "Professional",
    sidebarBadge: "Professional",
    title: "Firm operations,",
    subtitle: "managed in one place.",
    summary:
      "Manage advocates, clerks, billing rates, restricted matters, and internal firm communication in one clean system. Keep confidential matters walled off and audit trails complete.",
    feeAmount: "Professional",
    feeSubtitle: "Team channels & audit",
    feeDesc:
      "Role-based security, ethical walls for conflict matters, integrated team messaging, and comprehensive activity logging.",
    image: "/images/features/firm-operations.webp",
    imagePosition: "left",
    whatWeHandle: [
      "Managing partner dashboard with firm-wide capacity overview",
      "Matter-level ethical walls and confidential access restrictions",
      "Member role governance: Senior Advocate, Associate, Intern, Clerk",
      "Dedicated matter chat channels with document pinning",
      "Billable hours tracking and client invoice generation",
      "Firm-wide task delegation and workload distribution",
      "Full exportable audit log of every document view and download",
      "Single Sign-On (SSO) and SOC-2 compliant encryption protocols",
    ],
    whenClientsCallUs: [
      "A sensitive dispute requires strict ethical walls between firm partners.",
      "Associates leave the firm and access must be revoked without losing case files.",
      "Managing partner needs a consolidated overview of active hearings across all benches.",
    ],
    fixedPackages: [
      {
        price: "Enterprise",
        timeline: "Continuous security",
        title: "Firm Governance Suite",
        bullets: [
          "Ethical walls for client conflicts",
          "Granular role-based permission matrix",
          "End-to-end encrypted matter communication",
          "Exportable regulatory compliance audit reports",
        ],
      },
    ],
    leads: [
      {
        name: "Firm Administration Operations",
        role: "Governance & Security",
        years: "Enterprise compliance",
        phone: "+91 98200 12350",
      },
    ],
    results: [
      {
        stat: "100%",
        headline: "Audit compliance with complete action history",
        desc: "Every edit, document view, and permission change is recorded in immutable logs.",
        tag: "Security",
        year: "2026",
      },
      {
        stat: "Zero",
        headline: "Information leakage between confidential Chinese-wall matters",
        desc: "Restricted matter tagging prevents unauthorized firm members from viewing briefs.",
        tag: "Governance",
        year: "2026",
      },
    ],
  },
];

export default function PracticesPage() {
  const [activeSlug, setActiveSlug] = useState<string>("matters");

  // Handle hash changes on mount or URL hash changes (with aliases for backwards compatibility)
  useEffect(() => {
    function handleHash() {
      const rawHash = window.location.hash.replace("#", "");
      if (!rawHash) return;

      const aliasMap: Record<string, string> = {
        disputes: "matters",
        corporate: "clients",
        employment: "hearings",
        investigations: "documents",
        "real-estate": "ecourts",
        "ip-tech": "operations",
      };

      const targetSlug = aliasMap[rawHash] || rawHash;
      if (PRACTICES.some((p) => p.slug === targetSlug)) {
        setActiveSlug(targetSlug);
        const el = document.getElementById(targetSlug);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const p of PRACTICES) {
        const el = document.getElementById(p.slug);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSlug(p.slug);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c130c] font-general selection:bg-amber-100">
      <MarketingHeader />

      <main className="flex-1">
        {/* ── Top Hero: Word-by-Word Title Reveal & Zoom Photo (Exact Framer Animations) ── */}
        <section className="pt-10 pb-8 sm:pt-16 sm:pb-12 bg-white border-b border-stone-200">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
            {/* Breadcrumb Slide */}
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="flex items-center gap-2 text-xs font-medium text-stone-500 mb-6 font-general"
            >
              <Link href="/" className="hover:text-[#1c130c] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#1c130c] font-semibold">Capabilities</span>
            </motion.nav>

            {/* Word-by-word staggered reveal heading */}
            <div className="max-w-3xl mb-10 sm:mb-14">
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                    },
                  },
                }}
                className="font-gambetta text-[44px] sm:text-[64px] lg:text-[76px] font-normal leading-[0.98] tracking-[-0.04em] text-[#1c130c] mb-6"
              >
                <span className="inline-block overflow-hidden">
                  {["Six", "capabilities,"].map((word, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0.001, y: 24 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 1.0, ease: framerEase },
                        },
                      }}
                      className="inline-block mr-[0.25em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <br />
                <span className="inline-block overflow-hidden text-[#9a6a35]">
                  {["one", "workspace."].map((word, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0.001, y: 24 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 1.0, ease: framerEase },
                        },
                      }}
                      className="inline-block mr-[0.25em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0.001, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 1.0, ease: framerEase }}
                className="font-general text-[16px] sm:text-[18px] leading-relaxed text-[#1c130c]/75"
              >
                Everything around a matter stays connected, from the first client record to the next hearing. Below: how each capability connects your firm.
              </motion.p>
            </div>

            {/* Wide Panoramic Workspace Photo with 1.6s Smooth Scale Zoom-out Entrance */}
            <motion.div
              initial={{ opacity: 0.4, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 1.6, ease: framerEase }}
              className="relative aspect-[21/9] sm:aspect-[2.5/1] rounded-[3px] overflow-hidden border border-stone-200 shadow-sm"
            >
              <img
                src="/images/landing/practices/practices_hero_panoramic.webp"
                alt="Zobay Legal Firm Workspace"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* ── Main Two-Column Layout (Matching Reference Architecture) ── */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* ── Left Sticky Sidebar (Pinned through all 6 sections) ── */}
            <aside className="w-full lg:w-[260px] shrink-0 lg:sticky lg:top-28 self-start bg-white z-30 pb-6 border-b lg:border-b-0 border-stone-200">
              <nav className="space-y-3.5" aria-label="Capabilities navigation">
                {PRACTICES.map((p) => {
                  const isActive = activeSlug === p.slug;
                  return (
                    <a
                      key={p.id}
                      href={`#${p.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSlug(p.slug);
                        const target = document.getElementById(p.slug);
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="block group transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        {isActive && (
                          <motion.span
                            layoutId="active-dash"
                            className="text-[#1c130c] font-semibold text-sm leading-none"
                          >
                            —
                          </motion.span>
                        )}
                        <span
                          className={`text-[15px] transition-colors leading-snug ${
                            isActive
                              ? "font-semibold text-[#1c130c]"
                              : "text-[#1c130c]/60 group-hover:text-[#1c130c] font-normal"
                          }`}
                        >
                          {p.name}
                        </span>
                      </div>
                      <div
                        className={`text-[12px] font-general mt-0.5 ${
                          isActive
                            ? "text-[#1c130c]/75 font-medium pl-4"
                            : "text-[#1c130c]/40 pl-0 group-hover:text-[#1c130c]/60"
                        }`}
                      >
                        {p.sidebarBadge}
                      </div>
                    </a>
                  );
                })}
              </nav>

              {/* Sidebar bottom product prompt */}
              <div className="mt-10 pt-6 border-t border-stone-200 text-xs text-[#1c130c]/70 space-y-1.5 font-general">
                <p className="leading-relaxed">All capabilities connected around each matter.</p>
                <Link
                  href="/login"
                  className="font-semibold text-[#1c130c] hover:underline block text-sm pt-0.5"
                >
                  Explore in demo →
                </Link>
              </div>
            </aside>

            {/* ── Right Content Area: Staggered Scroll Reveals (whileInView) ── */}
            <div className="flex-1 min-w-0 space-y-24 sm:space-y-32">
              {PRACTICES.map((practice, index) => (
                <motion.section
                  key={practice.id}
                  id={practice.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: 0.05, duration: 1.1, ease: framerEase }}
                  className="scroll-mt-28 border-b border-stone-200 pb-20 sm:pb-28 last:border-b-0"
                >
                  {/* Alias anchor targets for backward compatibility */}
                  {practice.slug === "matters" && <span id="disputes" className="sr-only" />}
                  {practice.slug === "clients" && <span id="corporate" className="sr-only" />}
                  {practice.slug === "hearings" && <span id="employment" className="sr-only" />}
                  {practice.slug === "documents" && <span id="investigations" className="sr-only" />}
                  {practice.slug === "ecourts" && <span id="real-estate" className="sr-only" />}
                  {practice.slug === "operations" && <span id="ip-tech" className="sr-only" />}

                  {/* Top Block: Alternating 2-Column (Photo & Title/Fees) */}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 ${
                      practice.imagePosition === "right" ? "md:grid-flow-dense" : ""
                    }`}
                  >
                    {/* Media Container with 700ms Hover Zoom Animation */}
                    <div
                      className={`md:col-span-5 ${
                        practice.imagePosition === "right" ? "md:col-start-8" : ""
                      }`}
                    >
                      <div className="relative aspect-[4/5] rounded-[3px] overflow-hidden border border-stone-200 shadow-xs group">
                        <img
                          src={practice.image}
                          alt={practice.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Headline, Summary & Tier Box */}
                    <div
                      className={`md:col-span-7 space-y-6 ${
                        practice.imagePosition === "right" ? "md:col-start-1" : ""
                      }`}
                    >
                      <div>
                        <h2 className="font-gambetta text-[36px] sm:text-[46px] font-normal leading-[1.05] tracking-[-0.03em] text-[#1c130c]">
                          <span>{practice.title}</span>{" "}
                          <span className="text-[#9a6a35]">{practice.subtitle}</span>
                        </h2>
                        <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#1c130c]/75 font-general mt-4 max-w-xl">
                          {practice.summary}
                        </p>
                      </div>

                      {/* Tier Feature Card */}
                      <div className="pt-2">
                        <div className="inline-block bg-stone-50/70 p-5 rounded-[3px] border border-stone-200 shadow-2xs max-w-lg">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6a35]">
                            Plan Inclusion
                          </div>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="font-gambetta text-3xl sm:text-4xl font-normal text-[#1c130c]">
                              {practice.feeAmount}
                            </span>
                            {practice.feeUnit && (
                              <span className="text-sm font-medium text-[#1c130c]/70">
                                {practice.feeUnit}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-[#1c130c] mt-2 font-general">
                            {practice.feeSubtitle}
                          </div>
                          <div className="text-xs text-[#1c130c]/70 mt-1 font-general leading-relaxed">
                            {practice.feeDesc}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Structured Grid: 2 Columns */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 pt-6 border-t border-stone-200">
                    
                    {/* Left Sub-Column: What we handle & When clients call us */}
                    <div className="space-y-10">
                      {/* What we handle */}
                      <div>
                        <h3 className="font-gambetta text-[20px] font-medium text-[#1c130c] mb-4">
                          What is included
                        </h3>
                        <ul className="space-y-2.5 text-[14px] text-[#1c130c]/80 font-general">
                          {practice.whatWeHandle.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-[#9a6a35] mt-1 shrink-0 font-bold">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* When clients need this */}
                      <div className="pt-6 border-t border-stone-200">
                        <h3 className="font-gambetta text-[20px] font-medium text-[#1c130c] mb-4">
                          When firms need this
                        </h3>
                        <div className="space-y-3">
                          {practice.whenClientsCallUs.map((quote, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-[2px] bg-stone-50/70 border border-stone-200 text-[13.5px] text-[#1c130c]/85 leading-relaxed font-general italic"
                            >
                              “{quote}”
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Sub-Column: Courts/Specs, Packages, Results */}
                    <div className="space-y-8">
                      {/* Where we argue / Court connectivity */}
                      {practice.whereWeArgue && (
                        <div>
                          <h3 className="font-gambetta text-[20px] font-medium text-[#1c130c] mb-3">
                            Supported Courts & Benches
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {practice.whereWeArgue.map((forum, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-stone-50 border border-stone-200 text-xs text-[#1c130c]/85 rounded-[2px] font-medium"
                              >
                                {forum}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Fixed Packages Cards */}
                      {practice.fixedPackages && practice.fixedPackages.length > 0 && (
                        <div className="space-y-4">
                          {practice.fixedPackages.map((pkg, idx) => (
                            <div
                              key={idx}
                              className="p-5 rounded-[3px] bg-stone-50/70 border border-stone-200 shadow-2xs space-y-3"
                            >
                              <div className="flex items-baseline justify-between">
                                <span className="font-gambetta text-2xl font-normal text-[#1c130c]">
                                  {pkg.price}
                                </span>
                                <span className="text-xs font-semibold text-[#9a6a35] bg-[#9a6a35]/12 border border-[#9a6a35]/25 px-2 py-0.5 rounded-[2px]">
                                  {pkg.timeline}
                                </span>
                              </div>
                              <div className="text-sm font-semibold text-[#1c130c] font-general">
                                {pkg.title}
                              </div>
                              <ul className="text-xs text-[#1c130c]/75 space-y-1 font-general">
                                {pkg.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-1.5">
                                    <span className="text-[#9a6a35]">•</span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Best Practice Protocol */}
                      {practice.subpoenaChecklist && (
                        <div className="p-5 rounded-[3px] bg-stone-50/70 border border-stone-200 shadow-2xs space-y-3">
                          <h4 className="font-gambetta text-[17px] font-medium text-[#1c130c]">
                            Document intelligence best practices
                          </h4>
                          <div className="space-y-2.5 text-xs font-general">
                            {practice.subpoenaChecklist.map((item, idx) => (
                              <div key={idx} className="flex items-start gap-2.5">
                                <span
                                  className={`px-1.5 py-0.5 rounded-[2px] text-[10px] font-bold uppercase shrink-0 ${
                                    item.type === "do"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : "bg-rose-100 text-rose-800"
                                  }`}
                                >
                                  {item.type === "do" ? "Do" : "Don’t"}
                                </span>
                                <span className="text-[#1c130c]/85 leading-relaxed">
                                  {item.text}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Operations Wing */}
                      <div className="pt-4 border-t border-stone-200">
                        <h3 className="font-gambetta text-[20px] font-medium text-[#1c130c] mb-3">
                          Product Architecture
                        </h3>
                        <div className="space-y-3">
                          {practice.leads.map((lead, idx) => (
                            <div key={idx} className="flex items-baseline justify-between text-sm">
                              <div>
                                <span className="font-semibold text-[#1c130c]">{lead.name}</span>
                                <span className="text-xs text-[#1c130c]/60 ml-2 font-general">
                                  {lead.role} · {lead.years}
                                </span>
                              </div>
                              <span className="text-xs font-semibold text-[#9a6a35] shrink-0 ml-4 font-mono">
                                {lead.phone}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Measured Outcomes */}
                      {practice.results && practice.results.length > 0 && (
                        <div className="pt-4 border-t border-stone-200">
                          <h3 className="font-gambetta text-[20px] font-medium text-[#1c130c] mb-3">
                            Measured Impact
                          </h3>
                          <div className="space-y-3">
                            {practice.results.map((res, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-[2px] bg-stone-50/70 border border-stone-200 space-y-1.5 text-xs font-general"
                              >
                                <div className="flex items-baseline gap-2">
                                  <span className="font-gambetta text-xl font-normal text-[#1c130c]">
                                    {res.stat}
                                    {res.unit && <span className="text-sm ml-0.5">{res.unit}</span>}
                                  </span>
                                  <span className="text-xs font-semibold text-[#1c130c]">
                                    {res.headline}
                                  </span>
                                </div>
                                <p className="text-[#1c130c]/75 leading-relaxed">{res.desc}</p>
                                <div className="text-[11px] text-[#1c130c]/50 font-medium pt-1">
                                  {res.tag} · {res.year}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </div>

        {/* ── Consultation CTA Block: Ready to start? (Direct to Login) ── */}
        <motion.section
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.0, ease: framerEase }}
          className="py-20 sm:py-28 bg-stone-50 border-t border-b border-stone-200"
        >
          <div className="max-w-[1000px] mx-auto px-6 text-center space-y-6">
            <h2 className="font-gambetta text-[40px] sm:text-[52px] font-normal tracking-[-0.03em] text-[#1c130c]">
              Bring your firm
              <br />
              <span className="text-[#9a6a35]">into one clear workspace.</span>
            </h2>

            <p className="text-[16px] sm:text-[18px] text-[#1c130c]/75 max-w-xl mx-auto font-general leading-relaxed">
              Every matter, hearing, document and client interaction stays connected. Start your firm workspace in under two minutes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-3 bg-[#1c130c] text-white px-6 py-3 rounded-[3px] text-xs font-semibold hover:bg-black transition-colors"
              >
                <span>Login to workspace</span>
                <span>→</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-white text-[#1c130c] border border-stone-300 px-5 py-3 rounded-[3px] text-xs font-semibold hover:border-[#1c130c] transition-colors"
              >
                <span>Back to overview</span>
              </Link>
            </div>
          </div>
        </motion.section>
      </main>

      <MarketingFooter />
    </div>
  );
}
