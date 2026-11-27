"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { FeaturesTabs } from "@/components/prestigeui/features-tabs";

const framerEase = [0.22, 1, 0.36, 1] as const;

export default function SolutionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1C130C] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Solutions Hero */}
        <section className="py-20 lg:py-28 border-b border-[#1C130C]/10 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-6"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6A35]">
                Solutions / Built for Indian Law Firms
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#1C130C]">
                Built for the way your firm works.
              </h1>
              <p className="text-base sm:text-lg text-[#1C130C]/75 leading-relaxed max-w-2xl mx-auto">
                Give every person the right context without making them learn a different system. One matter viewed through four tailored role lenses.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* 2. Role 01: Managing Partners */}
        <section id="partner" className="py-20 lg:py-24 border-b border-[#1C130C]/10 bg-white scroll-mt-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                  Role 01 / Managing Partners
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C130C]">
                  See the firm without chasing updates.
                </h2>
                <p className="text-[#1C130C]/70 text-base leading-relaxed">
                  Gain complete visibility across active litigation, transactional files, critical deadlines, lawyer workload balance, and client engagement health in one clear executive view.
                </p>
                <ul className="space-y-2.5 text-sm text-[#1C130C]/80 pt-2">
                  {[
                    "Firm-wide matter overview across all practice areas",
                    "Critical court limitation and filing deadlines tracker",
                    "Workload distribution to prevent advocate burnout",
                    "Matter risk alerts and high-stakes case monitoring",
                    "Multi-role user and security permission administration",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Managing Partner UI Card with Exact #B8D3E5 Canvas Effect */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col group">
                    {/* Window Top Bar Chrome */}
                    <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 sm:py-2.5 bg-white text-xs shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
                          Zobay Legal · Managing Partner Dashboard
                        </span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        Executive View
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <img
                        src="/images/landing/for-law-firms-dashboard.jpg"
                        alt="Managing Partner Executive Dashboard - Practice Oversight & Firm Metrics"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 3. Role 02: Advocates & Lead Counsel */}
        <section id="advocate" className="py-20 lg:py-24 border-b border-[#1C130C]/10 bg-[#FAF9F7] scroll-mt-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Advocate UI Card with Exact #B8D3E5 Canvas Effect */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col group">
                    {/* Window Top Bar Chrome */}
                    <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 sm:py-2.5 bg-white text-xs shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
                          Zobay Legal · High Court Hearing Docket
                        </span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        Live Cause List
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <img
                        src="/images/platform/hearings-preview.jpg"
                        alt="Advocate & Counsel Hearing Docket - High Court Cause List & Milestone Preparation"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6 order-1 lg:order-2 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                  Role 02 / Advocates & Lead Counsel
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C130C]">
                  Keep the matter moving.
                </h2>
                <p className="text-[#1C130C]/70 text-base leading-relaxed">
                  Focus on courtroom advocacy, precedent strategy, and client advisory without losing hours searching through scattered attachments or message threads.
                </p>
                <ul className="space-y-2.5 text-sm text-[#1C130C]/80 pt-2">
                  {[
                    "Centralized matter workspace with instant file retrieval",
                    "Court hearing preparation checklists and cause list alerts",
                    "Integrated legal research notes and indexed case law",
                    "Direct team chat and verified client communication updates",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 4. Role 03: Associates & Interns */}
        <section id="associate" className="py-20 lg:py-24 border-b border-[#1C130C]/10 bg-white scroll-mt-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                  Role 03 / Associates & Interns
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C130C]">
                  Know exactly what is assigned.
                </h2>
                <p className="text-[#1C130C]/70 text-base leading-relaxed">
                  Provide junior advocates, researchers, and interns with clear matter-scoped tasks, deadline visibility, and supervisor guidance without granting access to confidential firm billing or partner records.
                </p>
                <ul className="space-y-2.5 text-sm text-[#1C130C]/80 pt-2">
                  {[
                    "Role-scoped access: research, draft filings, and task checklists",
                    "Integrated AI document reading and OCR entity extraction",
                    "Precedent indexing and supervisor review workflows",
                    "Clear procedural deadlines preventing registry rejections",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Associate UI Card with Exact #B8D3E5 Canvas Effect */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col group">
                    {/* Window Top Bar Chrome */}
                    <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 sm:py-2.5 bg-white text-xs shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
                          Zobay Legal · Case Law Research & OCR
                        </span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        High Court Synthesis
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <img
                        src="/images/platform/documents-preview.jpg"
                        alt="Associate Legal Research & Document Management - OCR Extraction & Filing Workspace"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 5. Role 04: Clients & Litigants */}
        <section id="client" className="py-20 lg:py-24 border-b border-[#1C130C]/10 bg-[#FAF9F7] scroll-mt-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Client Portal UI Card with Exact #B8D3E5 Canvas Effect */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col group">
                    {/* Window Top Bar Chrome */}
                    <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 sm:py-2.5 bg-white text-xs shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
                          Zobay Legal · Client Portal Workspace
                        </span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        Privileged Counsel View
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <img
                        src="/images/landing/for-in-house-portal.jpg"
                        alt="Client Portal & Litigant Workspace - Case Milestones, Hearing Dates & Secure Orders"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6 order-1 lg:order-2 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                  Role 04 / Clients & Litigants
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C130C]">
                  Give clients visibility, not complexity.
                </h2>
                <p className="text-[#1C130C]/70 text-base leading-relaxed">
                  Reduce anxious phone calls and repetitive status emails. Grant clients a calm, authenticated portal showing only their active matters, next hearings, and authorized documents.
                </p>
                <ul className="space-y-2.5 text-sm text-[#1C130C]/80 pt-2">
                  {[
                    "Dedicated, four-tab clean portal: Matters, Hearings, Documents, Messages",
                    "Real-time visibility into next court dates and counsel status notes",
                    "Secure download of approved pleadings and interim court orders",
                    "Direct privileged communication without WhatsApp leakage",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 6. Indian Law Firm Workflows with Prestige FeaturesTabs */}
        <FeaturesTabs />

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
