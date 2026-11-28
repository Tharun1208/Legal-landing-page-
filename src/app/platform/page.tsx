"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Scale } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { LegalXFeaturesShowcase } from "@/components/marketing/features/LegalXFeaturesShowcase";
import { MattersCaseDemoCard } from "@/components/marketing/platform/MattersCaseDemoCard";

const framerEase = [0.22, 1, 0.36, 1] as const;

export default function PlatformPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Platform Hero */}
        <section className="py-16 sm:py-20 lg:py-24 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                  <Sparkles className="size-3 text-[#B48652]" />
                  <span>Platform / The Connected Legal Operating System</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-[#111820]">
                  Everything your firm needs to move matters forward.
                </h1>
                <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-xl">
                  LegalX connects the work around every matter—from client intake and dispute taxonomy to live court hearing intelligence and privileged case messaging.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#features-showcase"
                    className="inline-flex items-center gap-2 bg-[#17324D] text-white px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-[#10263B] transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Explore 6 Live Feature Demos</span>
                    <ArrowRight className="size-4 text-[#B48652]" />
                  </a>
                  <Link
                    href="/company#contact"
                    className="inline-flex items-center gap-2 border border-[#D8DDD9] text-[#111820] px-6 py-3.5 rounded-lg text-sm font-medium hover:bg-[#E8EFF3] transition-colors"
                  >
                    Book a demo
                  </Link>
                </div>
              </motion.div>

              {/* Interactive Firm Overview Snapshot Widget */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: framerEase }}
                className="lg:col-span-5"
              >
                <div className="border border-[#D8DDD9] rounded-2xl overflow-hidden bg-white shadow-xl">
                  <div className="bg-[#17324D] p-4 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Scale className="size-4 text-[#B48652]" />
                      <span className="font-serif font-medium text-sm tracking-wide">Firm Operational Chamber</span>
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-[#FAF8F5] border border-white/15">
                      Live Pulse
                    </span>
                  </div>
                  <div className="p-5 space-y-4 bg-[#FAF8F5]">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white border border-[#D8DDD9] p-3.5 rounded-xl shadow-2xs">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Hearings Today</span>
                        <div className="flex items-baseline gap-1.5 mt-1">
                          <span className="text-2xl font-serif font-bold text-[#17324D]">06</span>
                          <span className="text-[10px] text-emerald-700 font-semibold">HC &amp; Tribunals</span>
                        </div>
                      </div>
                      <div className="bg-white border border-[#D8DDD9] p-3.5 rounded-xl shadow-2xs">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Critical Filings</span>
                        <div className="flex items-baseline gap-1.5 mt-1">
                          <span className="text-2xl font-serif font-bold text-[#B48652]">03</span>
                          <span className="text-[10px] text-amber-700 font-semibold">Appeal Windows</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-[#D8DDD9] p-3 rounded-xl space-y-1.5 text-xs shadow-2xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#111820] flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                          eCourts CIS Live Sync
                        </span>
                        <span className="text-[10px] text-[#B48652] font-mono">Synced 4 min ago</span>
                      </div>
                      <p className="text-[11px] text-[#657078] leading-relaxed">
                        3 cause list movements detected across 8 tracked Karnataka &amp; Delhi High Court matters.
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#D8DDD9] flex items-center justify-between text-xs text-[#657078]">
                      <span className="text-[11px]">Primary Workspace: <strong>Aarav v. State</strong></span>
                      <a href="#features-showcase" className="text-[#B48652] font-semibold text-[11px] hover:underline">
                        Interact below ↓
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 2. LegalX Interactive Features Showcase (All 6 Core Features with Live Functional Dashboards) */}
        <LegalXFeaturesShowcase />

        {/* 3. Deep Dive: Matters & Case Management Workspace Demo */}
        <section className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Core Foundation / Matter Workspace
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Work from the matter, not the inbox.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Keep every case record, stage, priority, assigned advocate, procedural milestone, and action item unified in one living workspace.
                </p>
                <ul className="space-y-2.5 text-sm text-[#111820]/85 pt-2">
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
                <div className="pt-3">
                  <span className="text-xs text-[#657078] italic">
                    Hover and click the animated SaaS workspace on the right to inspect how each matter component links together.
                  </span>
                </div>
              </motion.div>

              {/* Animated Interactive SaaS Demo Card matching Solutions page */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <MattersCaseDemoCard />
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 4. Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
