"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Check, SlidersHorizontal, BookOpen, Clock, ShieldCheck, Scale, Sparkles, Search } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface ResourceArticle {
  id: string;
  category: "Workflow" | "eCourts" | "Client Portal" | "Documents" | "Product updates" | "Legal News";
  readTime: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  stickerStyle: {
    corner: "bl" | "tl-tr" | "tl-br" | "tr" | "tl-bl" | "br";
    color1: string;
    color2?: string;
  };
}

const CATEGORIES = [
  "All",
  "Workflow",
  "eCourts",
  "Client Portal",
  "Documents",
  "Product updates",
  "Legal News",
];

export const LEGAL_RESOURCES: ResourceArticle[] = [
  {
    id: "guide-1",
    category: "Workflow",
    readTime: "4 min read",
    title: "Set up your firm workspace in under ten minutes.",
    desc: "A step-by-step walkthrough on establishing matter taxonomies, partner assignments, and chamber billing rates.",
    date: "November 2026",
    image: "/images/landing/practices/practice_corporate.webp",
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
    image: "/images/landing/practices/courtroom.webp",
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
    image: "/images/photography/client-consultation.webp",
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
    image: "/images/photography/legal-document-review.webp",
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
    image: "/images/platform/hearings-preview.jpg",
    stickerStyle: {
      corner: "tr",
      color1: "bg-[#06B6D4]", // Cyan top-right
    },
  },
  {
    id: "guide-6",
    category: "Legal News",
    readTime: "5 min read",
    title: "Supreme Court of India e-Filing 3.0: Key chamber procedural guidelines.",
    desc: "An essential breakdown of mandatory digital signatures, digital vacation benches, and indexed PDF pagination standards.",
    date: "November 2026",
    image: "/images/landing/practices/practice_trials.webp",
    stickerStyle: {
      corner: "tl-tr",
      color1: "bg-[#EC4899]", // Pink top-left
      color2: "bg-[#14B8A6]", // Teal top-right
    },
  },
  {
    id: "guide-7",
    category: "Workflow",
    readTime: "5 min read",
    title: "Structuring senior counsel briefing books for urgent High Court stay hearings.",
    desc: "Tabbed bench compilations, bookmarked SCC precedent ratios, and tamper-proof digital paper trails for court halls.",
    date: "October 2026",
    image: "/images/landing/practices/conference.webp",
    stickerStyle: {
      corner: "bl",
      color1: "bg-[#6366F1]", // Indigo bottom-left
    },
  },
  {
    id: "guide-8",
    category: "eCourts",
    readTime: "4 min read",
    title: "Eliminating daily cause list chaos across multiple district bar courts.",
    desc: "How automated live tracking rescues chamber clerks from morning board scanning across Bengaluru, Delhi, and Mumbai.",
    date: "October 2026",
    image: "/images/platform/ecourts-preview.jpg",
    stickerStyle: {
      corner: "tl-br",
      color1: "bg-[#F59E0B]", // Amber top-left
      color2: "bg-[#059669]", // Forest green bottom-right
    },
  },
  {
    id: "guide-9",
    category: "Client Portal",
    readTime: "6 min read",
    title: "Zero WhatsApp leakage: Securing client communication in corporate litigation.",
    desc: "Moving general counsel updates to authenticated chamber portals with permanent privileged audit logs.",
    date: "September 2026",
    image: "/images/landing/for-in-house-portal.jpg",
    stickerStyle: {
      corner: "tr",
      color1: "bg-[#8B5CF6]", // Purple top-right
    },
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGuides = LEGAL_RESOURCES.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      searchQuery.trim() === "" ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      <MarketingHeader />

      <main className="flex-1">
        {/* ── Top Hero: Our Blog & Insight ── */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 border-b border-slate-100 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Headline & Intro */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-7 space-y-4 text-left"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold uppercase tracking-wider text-[#17324D]">
                  <Sparkles className="size-3 text-[#B48652]" />
                  <span>Knowledge Base &amp; Intelligence</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                  Our Blog &amp; Insight
                </h1>
                <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed font-normal">
                  We delve into the world of legal operations, exploring the latest court intelligence, eCourts updates, chamber workflows, and best practices that drive modern law firms.
                </p>

                {/* Quick Search Bar */}
                <div className="pt-2 max-w-md">
                  <div className="relative flex items-center">
                    <Search className="absolute left-3.5 size-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search legal guides, eCourts, workflows..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#17324D] focus:bg-white focus:ring-2 focus:ring-[#17324D]/10 transition-all"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Right Hero Illustration / Legal Workspace Graphic */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: framerEase }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <div className="relative w-full max-w-[380px] aspect-[4/3] rounded-3xl bg-gradient-to-br from-amber-50/80 via-slate-50 to-blue-50/50 border border-slate-200/80 p-6 flex flex-col justify-between shadow-sm overflow-hidden select-none">
                  {/* Floating Legal Badges */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-xs border border-slate-200 text-xs font-semibold text-slate-800">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>CNR Auto-Sync</span>
                    </div>
                    <div className="px-2.5 py-1 rounded-md bg-[#17324D] text-white text-[11px] font-bold">
                      Legal Intelligence
                    </div>
                  </div>

                  {/* Central Character & Chart Vector Artwork */}
                  <div className="relative my-auto flex items-center justify-center">
                    {/* Decorative Ring Background */}
                    <div className="absolute size-44 rounded-full bg-gradient-to-tr from-amber-200/40 to-blue-200/40 blur-xl" />

                    <svg viewBox="0 0 200 160" className="w-52 h-36 relative z-10 drop-shadow-sm">
                      {/* Floating Chart Tablet */}
                      <rect x="25" y="20" width="85" height="58" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
                      <line x1="35" y1="35" x2="65" y2="35" stroke="#17324D" strokeWidth="3" strokeLinecap="round" />
                      <line x1="35" y1="45" x2="95" y2="45" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                      <line x1="35" y1="55" x2="80" y2="55" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="95" cy="35" r="4" fill="#10B981" />
                      <polyline points="35,66 50,56 68,62 95,48" fill="none" stroke="#B48652" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                      {/* Advocate / Mascot Character Figure */}
                      <circle cx="140" cy="55" r="24" fill="#B48652" />
                      {/* Smart glasses / visor */}
                      <rect x="128" y="50" width="16" height="8" rx="3" fill="#FFFFFF" opacity="0.9" />
                      <rect x="146" y="50" width="16" height="8" rx="3" fill="#FFFFFF" opacity="0.9" />
                      <line x1="144" y1="54" x2="146" y2="54" stroke="#FFFFFF" strokeWidth="2" />
                      
                      {/* Coat / Chamber Robe */}
                      <path d="M115,135 C115,88 165,88 165,135 Z" fill="#17324D" />
                      {/* Advocate White Collar Bands */}
                      <polygon points="137,88 140,112 143,88" fill="#FFFFFF" />
                      <polygon points="143,88 146,112 149,88" fill="#FFFFFF" />

                      {/* Brief Book / File in Hand */}
                      <rect x="100" y="90" width="36" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" transform="rotate(-12 100 90)" />
                      <line x1="106" y1="102" x2="128" y2="98" stroke="#B48652" strokeWidth="2" strokeLinecap="round" />
                      <line x1="108" y1="112" x2="126" y2="108" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Bottom Stats Strip */}
                  <div className="z-10 bg-white/90 backdrop-blur-xs rounded-xl p-2.5 border border-slate-200/80 flex items-center justify-between text-[11px] text-slate-700 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Scale className="size-3.5 text-[#B48652]" />
                      5,400+ Court Opinions Indexed
                    </span>
                    <span className="text-emerald-700 font-semibold font-mono">100% Verified</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* ── Filter Pills & Categories Section ── */}
        <section className="py-8 border-b border-slate-100 bg-white sticky top-[68px] z-20 backdrop-blur-md bg-white/95">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Category Filter Pills (Matching Screenshot Pill Buttons) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "border border-[#17324D] text-[#17324D] bg-[#17324D]/5 shadow-xs"
                          : "border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 bg-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Categories Dropdown Button (Matching Right Side of Screenshot) */}
              <div className="relative self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 bg-white text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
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
                      className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-30"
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
          </Container>
        </section>

        {/* ── 3-Column Resource Cards Grid (Matching Exact Screenshot Layout) ── */}
        <section className="py-14 sm:py-18 bg-[#FCFCFD]">
          <Container>
            {filteredGuides.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <p className="text-base font-semibold text-slate-700">No guides found matching your search</p>
                <p className="text-xs text-slate-500">Try selecting another category or clear your search query.</p>
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-2 px-4 py-2 rounded-full bg-[#17324D] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
                {filteredGuides.map((guide, idx) => (
                  <motion.article
                    key={guide.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: (idx % 3) * 0.08, duration: 0.65, ease: framerEase }}
                    className="flex flex-col group cursor-pointer"
                  >
                    {/* Top Image with Corner Stickers (Signature Decorative Geometric Accents from Reference) */}
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-xs group-hover:shadow-md transition-shadow duration-300">
                      <img
                        src={guide.image}
                        alt={guide.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 select-none"
                      />

                      {/* Decorative Geometric Stickers Matching Reference Screenshot */}
                      {/* Case 1: Bottom-Left sticker */}
                      {guide.stickerStyle.corner === "bl" && (
                        <div
                          className={`absolute -bottom-2 -left-2 size-12 rounded-tr-3xl rounded-br-md ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}

                      {/* Case 2: Top-Left and Top-Right stickers */}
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

                      {/* Case 3: Top-Left and Bottom-Right stickers */}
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

                      {/* Case 4: Top-Right sticker */}
                      {guide.stickerStyle.corner === "tr" && (
                        <div
                          className={`absolute -top-2 -right-2 size-12 rounded-bl-3xl ${guide.stickerStyle.color1} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}

                      {/* Case 5: Top-Left and Bottom-Left stickers */}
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

                    {/* Card Body (Matching Reference Screenshot Text Hierarchy) */}
                    <div className="pt-4 sm:pt-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        {/* Category Name in Bold Color */}
                        <div className="text-xs font-bold text-slate-900 group-hover:text-[#17324D] transition-colors">
                          {guide.category}
                        </div>

                        {/* Date and Read Time Line */}
                        <div className="text-[11.5px] text-slate-500 font-normal">
                          {guide.date} · {guide.readTime}
                        </div>

                        {/* Article Headline */}
                        <h2 className="text-lg sm:text-[19px] font-bold text-slate-900 leading-snug group-hover:text-[#17324D] transition-colors pt-1">
                          {guide.title}
                        </h2>

                        {/* Excerpt Summary */}
                        <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-2 leading-relaxed pt-0.5">
                          {guide.desc}
                        </p>
                      </div>

                      {/* Action Link: Read guide → */}
                      <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-[#17324D] group-hover:text-[#B48652] transition-colors">
                        <span>Read guide</span>
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </Container>
        </section>

        {/* ── Pre-footer CTA ── */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
