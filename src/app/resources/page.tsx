"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = ["All", "Workflow", "eCourts", "Client Portal", "Documents", "Product updates"];

const GUIDES = [
  {
    category: "Workflow",
    title: "Set up your firm workspace in under ten minutes.",
    desc: "A step-by-step walkthrough on establishing matter taxonomies, partner assignments, and chamber billing rates.",
    readTime: "4 min read",
    date: "November 2026",
  },
  {
    category: "eCourts",
    title: "Stay ahead of court dates with automated CNR binding.",
    desc: "How Indian litigation chambers eliminate missed hearings by syncing High Court and District Court cause lists directly.",
    readTime: "6 min read",
    date: "November 2026",
  },
  {
    category: "Client Portal",
    title: "Give clients the right view without leaking internal drafts.",
    desc: "Best practices for client portal access control, privilege boundaries, and self-service status visibility.",
    readTime: "5 min read",
    date: "October 2026",
  },
  {
    category: "Documents",
    title: "Turn scanned court orders into searchable case intelligence.",
    desc: "Using OCR text extraction and automated entity detection on bilingual Indian legal filings.",
    readTime: "7 min read",
    date: "October 2026",
  },
  {
    category: "Product updates",
    title: "What’s new in Zobay Legal: Autumn 2026 release notes.",
    desc: "New cause-list monitoring bench views, faster multi-page PDF processing, and enhanced audit trails.",
    readTime: "3 min read",
    date: "November 2026",
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredGuides =
    activeCategory === "All"
      ? GUIDES
      : GUIDES.filter((g) => g.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1C130C] font-general">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Resources Hero */}
        <section className="py-20 lg:py-28 border-b border-[#1C130C]/10 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl space-y-5"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6A35]">
                Resources / Practical Firm Operations
              </div>
              <h1 className="font-gambetta text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#1C130C]">
                Useful ideas for a better-run firm.
              </h1>
              <p className="text-base sm:text-lg text-[#1C130C]/75 leading-relaxed max-w-xl">
                Short guides for organizing matters, deadlines, documents, clients, and the work between hearings.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* 2. Featured Guide: Before and After */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-[#FAF9F7]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: framerEase }}
              className="max-w-5xl mx-auto border border-[#1C130C]/15 rounded-md bg-white p-8 sm:p-12 shadow-sm space-y-8"
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6A35]">
                  Featured Operational Guide
                </span>
                <h2 className="font-gambetta text-3xl sm:text-4xl font-normal text-[#1C130C]">
                  From scattered files to one matter workspace.
                </h2>
                <p className="text-sm sm:text-base text-[#1C130C]/70 max-w-2xl leading-relaxed">
                  How Indian law firms transition from unlinked WhatsApp messages, local desktop folders, and physical paper diaries into a single connected record.
                </p>
              </div>

              {/* Before & After Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="p-6 rounded border border-red-200/80 bg-red-50/40 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                    Before Zobay Legal
                  </span>
                  <p className="text-xs text-red-950/80 leading-relaxed">
                    Court dates logged in handwritten diaries · Scattered email attachments · Lost WhatsApp PDFs · Repetitive client status phone calls.
                  </p>
                </div>
                <div className="p-6 rounded border border-emerald-200/80 bg-emerald-50/40 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    After Zobay Legal
                  </span>
                  <p className="text-xs text-emerald-950/80 leading-relaxed">
                    One connected matter workspace · Automated eCourts cause list tracking · Searchable OCR document vault · Calm client self-service portal.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-stone-500">8 min read · Practical workflow</span>
                <Link
                  href="/login?mode=signup"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C130C] hover:text-[#9A6A35] transition-colors"
                >
                  Start free workspace <span>→</span>
                </Link>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 3. Live eCourts Status Preview Module */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-5 space-y-4"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                  Court Intelligence in Action
                </div>
                <h2 className="font-gambetta text-3xl font-normal text-[#1C130C]">
                  See what changed before the next call.
                </h2>
                <p className="text-sm text-[#1C130C]/70 leading-relaxed">
                  Real-time synchronization ensures lawyers and clients never enter a courtroom or partner briefing with stale hearing information.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-7"
              >
                <div className="border border-[#1C130C]/15 rounded-md p-6 bg-[#FAF9F7] space-y-4 shadow-sm hover:border-[#9A6A35]/40 transition-colors">
                  <div className="flex items-center justify-between text-xs border-b border-stone-200 pb-3">
                    <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                      Live sync · 4 min ago
                    </span>
                    <span className="text-stone-500">3 changes across 8 linked matters</span>
                  </div>
                  <div className="text-xs font-semibold text-[#1C130C]">
                    Karnataka High Court · Bengaluru Urban · Court Hall 4
                  </div>
                  <div className="space-y-2 text-xs pt-1">
                    <div className="p-2.5 bg-white border border-stone-200 rounded flex justify-between">
                      <span>10:42 AM</span>
                      <strong className="text-[#1C130C]">Hearing date updated to 30 Oct 2026</strong>
                    </div>
                    <div className="p-2.5 bg-white border border-stone-200 rounded flex justify-between">
                      <span>10:40 AM</span>
                      <span>Daily cause list refreshed for Court 4</span>
                    </div>
                    <div className="p-2.5 bg-white border border-stone-200 rounded flex justify-between">
                      <span>10:38 AM</span>
                      <span>Interim order transcript recorded</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 4. Category Filters and Guide Cards */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-[#FAF9F7]">
          <Container>
            {/* Category Filter Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: framerEase }}
              className="flex flex-wrap gap-2 mb-12"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-[#1D140E] text-white"
                      : "bg-white border border-[#1C130C]/15 text-[#1C130C]/70 hover:text-[#1C130C]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>

            {/* Guides Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map((g, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: idx * 0.08, duration: 0.75, ease: framerEase }}
                  className="p-6 bg-white border border-[#1C130C]/12 rounded-md flex flex-col justify-between space-y-4 hover:border-[#9A6A35]/50 transition-colors shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#9A6A35] font-semibold">
                      <span>{g.category}</span>
                      <span className="text-stone-400 font-normal">{g.readTime}</span>
                    </div>
                    <h3 className="font-gambetta text-xl font-medium text-[#1C130C] leading-snug">
                      {g.title}
                    </h3>
                    <p className="text-xs text-[#1C130C]/65 leading-relaxed">{g.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-stone-400">{g.date}</span>
                    <Link
                      href="/login?mode=signup"
                      className="font-semibold text-[#1C130C] hover:text-[#9A6A35] transition-colors inline-flex items-center gap-1"
                    >
                      Read guide →
                    </Link>
                  </div>
                </motion.div>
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
