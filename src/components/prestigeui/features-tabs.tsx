"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Link2,
  CalendarClock,
  Languages,
  CheckCircle2,
  ArrowRight,
  Scale,
  Sparkles,
  ShieldCheck,
  CheckCheck,
  ExternalLink,
  Building2,
  FileCheck2,
  Gavel,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface FeatureTab {
  id: string;
  tabLabel: string;
  tabIcon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  windowTitle: string;
  badgeText: string;
  statusText: string;
  highlights: string[];
  ctaLabel?: string;
  ctaHref?: string;
  captionKey: string;
  captionValue: string;
}

const DEFAULT_TABS: FeatureTab[] = [
  {
    id: "cnr",
    tabLabel: "CNR Integration",
    tabIcon: Link2,
    eyebrow: "01 / Judicial Registry Linkage",
    title: "Direct linkages across District and High Courts",
    description:
      "Enter a 16-character CNR number once. Zobay automatically synchronizes registry filings, cause listings, judicial transfers, and interim orders directly into your matter docket without manual checking.",
    image: "/images/platform/ecourts-preview.jpg",
    imageAlt: "Authentic eCourts High Court CNR Sync workspace in Zobay Legal",
    windowTitle: "eCourts Services · National Judicial Data Grid (NJDG) Link",
    badgeText: "eCourts Synced",
    statusText: "Active sync across 40+ court complexes",
    highlights: [
      "Real-time eCourts synchronization with automatic background polling",
      "Immediate alert when counter-affidavits or judicial orders are posted",
      "Bi-directional mapping between chamber internal file IDs and court records",
    ],
    ctaLabel: "Explore matter management",
    ctaHref: "/platform#ecourts",
    captionKey: "Registry Linkage",
    captionValue: "High Court of Delhi & Karnataka High Court Verified",
  },
  {
    id: "cause-lists",
    tabLabel: "Daily Cause Lists",
    tabIcon: CalendarClock,
    eyebrow: "02 / Real-time Courtroom Docket",
    title: "Live item monitoring across all judicial benches",
    description:
      "Daily cause lists monitored automatically across District and High Court complexes. Track item numbers, courtroom halls, and presiding judge benches on every active listing day.",
    image: "/images/platform/hearings-preview.jpg",
    imageAlt: "Authentic Court Hearing Calendar and Daily Cause List Docket in Zobay Legal",
    windowTitle: "Chamber Docket · Today's Cause List & Hearing Calendar",
    badgeText: "Court Active",
    statusText: "Morning briefs dispatched by 8:30 AM",
    highlights: [
      "Counsel morning docket brief dispatched daily before 8:30 AM",
      "Live bench progression tracking so advocates are never caught off-guard",
      "Pass-over and mention notes logged directly into the matter timeline",
    ],
    ctaLabel: "View court tracking",
    ctaHref: "/platform#hearings",
    captionKey: "Live Monitoring",
    captionValue: "Courtroom Hall 04 · Matter #24 Flagged for Sr. Advocate",
  },
  {
    id: "bilingual",
    tabLabel: "Bilingual Processing",
    tabIcon: Languages,
    eyebrow: "03 / Vernacular OCR & Translation",
    title: "OCR normalization for regional Indian court records",
    description:
      "Normalize deeds, vakalatnamas, and regional court records across Hindi, Marathi, Tamil, Bengali, and English with specialized judicial OCR and translation.",
    image: "/images/platform/documents-preview.jpg",
    imageAlt: "Authentic Legal Document Reader and OCR Intelligence in Zobay Legal",
    windowTitle: "Document Intelligence · Vernacular OCR & Precedent Indexer",
    badgeText: "99.4% OCR Confidence",
    statusText: "High-contrast restoration for stamp-sealed folios",
    highlights: [
      "High-precision recognition for stamped, watermarked, and degraded legal folios",
      "Side-by-side English translation formatted for High Court appellate filings",
      "Automatic entity extraction: stamp duty, execution dates, and party names",
    ],
    ctaLabel: "Test document intelligence",
    ctaHref: "/platform#documents",
    captionKey: "Judicial OCR",
    captionValue: "Certified PDF/A Ready for High Court Appellate Registry",
  },
];

const JURISDICTION_METRICS = [
  {
    label: "Court Coverage",
    value: "40+ Complexes",
    sub: "Supreme Court, High Courts & District Registries",
    icon: Building2,
  },
  {
    label: "Registry Ingestion",
    value: "100% Automated",
    sub: "Zero-friction background CNR polling & alerts",
    icon: Gavel,
  },
  {
    label: "Vernacular OCR",
    value: "22 Languages",
    sub: "Devanagari, regional deeds, and stamp folios",
    icon: FileCheck2,
  },
];

export interface FeaturesTabsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  tabs?: FeatureTab[];
  className?: string;
}

export function FeaturesTabs({
  eyebrow = "Jurisdiction Built-in · Indian Court Systems",
  title = "Local court context. Clear product experience.",
  description = "Designed specifically around Indian court registries, judicial hierarchies, daily cause lists, and regional legal documentation.",
  tabs = DEFAULT_TABS,
  className,
}: FeaturesTabsProps) {
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || "cnr");
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section className={cn("py-20 lg:py-28 bg-[#FAF9F7] border-b border-[#1C130C]/10 font-sans", className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header (Jurisphere Style) ── */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#9A6A35]/25 bg-white text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6A35] shadow-xs">
            <Sparkles className="size-3 text-[#9A6A35]" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-gambetta text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1C130C] leading-[1.12]">
            {title}
          </h2>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto font-normal">
            {description}
          </p>
        </div>

        {/* ── Interactive Practice Tabs Navigation (Pill Slider) ── */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white border border-stone-200/90 shadow-sm">
            {tabs.map((tab) => {
              const Icon = tab.tabIcon;
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={cn(
                    "relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#9A6A35]",
                    isActive
                      ? "text-white"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="jurisphere-features-active-indicator"
                      className="absolute inset-0 rounded-xl bg-[#1C130C] shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className={cn("size-4", isActive ? "text-[#D8582B]" : "text-stone-400")} />
                    <span>{tab.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Main Showcase Canvas (Jurisphere Split Workspace) ── */}
        <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
          <AnimatePresence mode="wait">
            {activeTab && (
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: framerEase }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Practice Narrative, Value Props & Actions */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6A35]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35]" />
                    <span>{activeTab.eyebrow}</span>
                  </div>

                  <h3 className="font-gambetta text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-tight text-[#1C130C] leading-[1.18]">
                    {activeTab.title}
                  </h3>

                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
                    {activeTab.description}
                  </p>

                  {/* Highlights Checklist */}
                  <div className="space-y-3 pt-2">
                    {activeTab.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="size-5 rounded-full bg-[#9A6A35]/12 border border-[#9A6A35]/25 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="size-3.5 text-[#9A6A35]" />
                        </div>
                        <span className="text-xs sm:text-sm text-stone-800 font-medium leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Link */}
                  {activeTab.ctaLabel && activeTab.ctaHref && (
                    <div className="pt-2">
                      <Link
                        href={activeTab.ctaHref}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C130C] hover:text-[#9A6A35] transition-colors group"
                      >
                        <span>{activeTab.ctaLabel}</span>
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* Right Column: Real Interface Preview Window */}
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xl shadow-stone-900/5 group">
                    {/* Clean Window Title Bar */}
                    <div className="flex items-center justify-between border-b border-stone-200/80 bg-stone-50/80 px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full bg-stone-300" />
                          <span className="size-2.5 rounded-full bg-stone-300" />
                          <span className="size-2.5 rounded-full bg-stone-300" />
                        </div>
                        <span className="ml-2 text-[11px] font-medium text-stone-500 truncate max-w-[220px] sm:max-w-none">
                          {activeTab.windowTitle}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {activeTab.badgeText}
                      </span>
                    </div>

                    {/* Real Authentic Product UI Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <img
                        src={activeTab.image}
                        alt={activeTab.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />

                      {/* Gradient Overlay for Crisp Readability of Lower Metadata */}
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent pointer-events-none" />

                      {/* Subtle Overlay Tag */}
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs drop-shadow-sm pointer-events-none">
                        <span className="font-medium bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-[11px]">
                          {activeTab.captionKey}: {activeTab.captionValue}
                        </span>
                        <span className="text-[10px] text-white/90 hidden sm:inline bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
                          {activeTab.statusText}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Verification Footer */}
                    <div className="p-4 bg-white border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-stone-600">
                        <ShieldCheck className="size-4 text-[#9A6A35] shrink-0" />
                        <span>Verified authentic registry integration for Indian Chambers</span>
                      </div>
                      <Link
                        href={activeTab.ctaHref || "/platform"}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1C130C] hover:text-[#9A6A35] transition-colors"
                      >
                        <span>Open full docket preview</span>
                        <ExternalLink className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Bottom Metric Strip (Jurisphere Enterprise Trust Strip) ── */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {JURISDICTION_METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-xs"
              >
                <div className="size-10 rounded-xl bg-[#FAF7F2] border border-[#9A6A35]/20 flex items-center justify-center text-[#9A6A35] shrink-0">
                  <Icon className="size-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="font-gambetta text-xl font-normal text-[#1C130C]">
                    {item.value}
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Example() {
  return <FeaturesTabs />;
}

export default FeaturesTabs;
