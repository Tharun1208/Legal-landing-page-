"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { TrustSection } from "@/components/marketing/home/TrustSection";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export default function PlatformPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Platform Hero */}
        <section className="py-20 lg:py-28 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                  Platform / One connected system
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#111820]">
                  Everything your firm needs to move matters forward.
                </h1>
                <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-xl">
                  Zobay Legal connects the work around every matter—from the first client record to the final hearing update.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/login?mode=signup"
                    className="inline-flex items-center gap-2 bg-[#17324D] text-white px-6 py-3.5 rounded-md text-sm font-medium hover:bg-[#10263B] transition-colors shadow-sm"
                  >
                    Start free
                  </Link>
                  <Link
                    href="/company#contact"
                    className="inline-flex items-center gap-2 border border-[#D8DDD9] text-[#111820] px-6 py-3.5 rounded-md text-sm font-medium hover:bg-[#E8EFF3] transition-colors"
                  >
                    Book a demo
                  </Link>
                </div>
              </motion.div>

              {/* Visual Proof */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: framerEase }}
                className="lg:col-span-5"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-[#F6F5F0] shadow-xl group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/landing/for-law-firms-dashboard.jpg"
                      alt="Zobay Legal Practice Dashboard"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-3 text-xs">
                      <span className="font-serif font-semibold text-sm text-[#111820]">Today in the firm</span>
                      <span className="text-[#B48652] font-medium text-[11px] uppercase tracking-wider">Live sync</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white border border-[#D8DDD9] p-3.5 rounded">
                        <span className="block text-2xl font-bold font-serif text-[#111820]">06</span>
                        <span className="text-[#657078]">Hearings this week</span>
                      </div>
                      <div className="bg-white border border-[#D8DDD9] p-3.5 rounded">
                        <span className="block text-2xl font-bold font-serif text-[#B48652]">03</span>
                        <span className="text-[#657078]">Critical deadlines</span>
                      </div>
                    </div>
                    <div className="bg-white border border-[#D8DDD9] p-3 rounded space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#111820]">eCourts status</span>
                        <span className="text-[11px] text-[#B48652]">Synced 4 min ago</span>
                      </div>
                      <p className="text-[11px] text-[#657078]">
                        3 cause-list changes detected across 8 active matters
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 2. One Matter, Many Workflows */}
        <section className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-4 mb-12"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                One matter connects the whole firm.
              </h2>
              <p className="text-sm sm:text-base text-[#657078]">
                Client · Matter · Team · Hearings · Deadlines · Documents · Communication · eCourts
              </p>
            </motion.div>

            {/* Matter Tab Interface Preview */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: framerEase }}
              className="max-w-4xl mx-auto border border-[#D8DDD9] rounded-lg bg-white shadow-md overflow-hidden"
            >
              <div className="bg-[#F6F5F0] px-6 py-4 border-b border-[#D8DDD9] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-[#17324D] text-white rounded-md">
                    Matter
                  </span>
                  <span className="font-serif font-medium text-lg text-[#111820]">
                    Aarav Infrastructure v. State
                  </span>
                </div>
                <span className="text-xs text-[#B48652] font-semibold font-mono">CNR: KAR-HC-2026-0042</span>
              </div>
              <div className="flex border-b border-[#D8DDD9] text-xs font-medium text-[#657078] overflow-x-auto">
                {["Overview", "Activity", "Hearings", "Deadlines", "Documents", "Team"].map((tab, i) => (
                  <span
                    key={tab}
                    className={`px-5 py-3 cursor-pointer whitespace-nowrap border-b-2 ${
                      i === 0
                        ? "border-[#B48652] text-[#111820] font-semibold bg-white"
                        : "border-transparent hover:text-[#111820]"
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 border border-[#D8DDD9] rounded-md-md bg-[#F6F5F0]">
                  <span className="text-[#657078] block mb-1">Status</span>
                  <span className="font-semibold text-[#2F7D59]">Active Litigation</span>
                </div>
                <div className="p-3.5 border border-[#D8DDD9] rounded-md-md bg-[#F6F5F0]">
                  <span className="text-[#657078] block mb-1">Next Court Hearing</span>
                  <span className="font-semibold text-[#111820]">30 Oct 2026 · Court Hall 4</span>
                </div>
                <div className="p-3.5 border border-[#D8DDD9] rounded-md-md bg-[#F6F5F0]">
                  <span className="text-[#657078] block mb-1">Assigned Lead</span>
                  <span className="font-semibold text-[#111820]">Priya Sharma (Senior Counsel)</span>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 3. Matters & Case Management */}
        <section id="matters" className="py-20 border-b border-[#D8DDD9] bg-white">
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
                  Matters & Case Management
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

              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-[#F6F5F0] shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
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

        {/* 4. Clients and Relationships */}
        <section id="clients" className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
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
                    <div className="text-xs text-[#657078] pt-2 border-t border-[#D8DDD9]">
                      <strong>Recent activity:</strong> Sent updated hearing schedule notes for High Court listing.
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
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Clients & Relationships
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

        {/* 5. Hearings, Deadlines, and Tasks */}
        <section id="hearings" className="py-20 border-b border-[#D8DDD9] bg-white">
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
                  Hearings & Deadlines
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Keep the next date in view.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Stay ahead of court appearance dates, cause lists, statutory limitation periods, and advocate workloads with a unified judicial calendar.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Court calendar tracking across District and High Courts",
                    "Statutory limitation reminders and filing windows",
                    "Court holiday schedules and cause list synchronization",
                    "Assigned team member tasks with clear priority tags",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-[#F6F5F0] shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/hearings-preview.jpg"
                      alt="Court Hearing Calendar and Cause List Agenda"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs font-semibold border-b border-[#D8DDD9] pb-3">
                      <span className="font-serif text-sm text-[#111820]">Upcoming Hearings & Deadlines</span>
                      <span className="text-[#657078] font-normal">October – November 2026</span>
                    </div>
                    <div className="space-y-2.5 text-xs">
                      <div className="p-3 bg-white border border-[#D8DDD9] rounded flex items-center justify-between">
                        <div>
                          <strong className="block text-[#111820] font-serif">Aarav v. State</strong>
                          <span className="text-[#657078] text-[11px]">Karnataka High Court · Court Hall 4</span>
                        </div>
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded text-[11px] font-medium">
                          Hearing · 30 Oct
                        </span>
                      </div>
                      <div className="p-3 bg-white border border-[#D8DDD9] rounded flex items-center justify-between">
                        <div>
                          <strong className="block text-[#111820] font-serif">Corporate Compliance Affidavit</strong>
                          <span className="text-[#657078] text-[11px]">Statutory limitation filing window</span>
                        </div>
                        <span className="px-2.5 py-1 bg-red-50 text-red-900 border border-red-200 rounded text-[11px] font-medium">
                          Deadline · 04 Nov
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 6. eCourts and Live Court Updates */}
        <section id="ecourts" className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/ecourts-preview.jpg"
                      alt="Live eCourts High Court CNR Sync Intelligence"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-[#D8DDD9] pb-3">
                      <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#2F7D59] animate-pulse" />
                        Live eCourts sync
                      </span>
                      <span className="text-[#657078]">Synced 4 min ago</span>
                    </div>
                    <div className="bg-[#F6F5F0] p-3 rounded border border-[#D8DDD9] text-xs space-y-1">
                      <strong className="text-[#111820] block font-serif">Karnataka High Court · Bengaluru Urban</strong>
                      <p className="text-[#657078] text-[11px]">Court Hall 4 · Bench of Hon’ble Justice</p>
                    </div>
                    <div className="space-y-2 text-xs pt-1">
                      <div className="flex items-center justify-between text-[#657078]">
                        <span>10:42 AM</span>
                        <span>Hearing date updated to 30 Oct 2026</span>
                      </div>
                      <div className="flex items-center justify-between text-[#657078]">
                        <span>10:40 AM</span>
                        <span>Daily cause list refreshed for Court 4</span>
                      </div>
                      <div className="flex items-center justify-between text-[#657078]">
                        <span>10:38 AM</span>
                        <span>Interim order transcript recorded</span>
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
                className="lg:col-span-6 order-1 lg:order-2 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  eCourts & Live Court Updates
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Bring court updates closer to the matter.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Bind CNR numbers across Indian District and High Courts to sync cause lists, appearance schedules, bench updates, and daily order transcripts directly into the matter.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Verified CNR-linked case monitoring across court hierarchies",
                    "Automated cause list tracking and change detection",
                    "Daily order transcripts and historical disposition logs",
                    "Instant alerts for courtroom listing and board status",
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

        {/* 7. Documents, OCR, and Intelligence */}
        <section id="documents" className="py-20 border-b border-[#D8DDD9] bg-white">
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
                  Documents & Legal Intelligence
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

              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
                className="lg:col-span-6"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-[#F6F5F0] shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/documents-preview.jpg"
                      alt="Legal PDF Reader and AI OCR Intelligence"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs border-b border-[#D8DDD9] pb-3">
                      <span className="font-serif text-sm font-semibold text-[#111820]">Document Review & Intelligence</span>
                      <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                        OCR Confidence: 98%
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
                      <div className="p-3 bg-white border border-[#D8DDD9] rounded space-y-1">
                        <span className="text-[10px] uppercase font-semibold text-[#657078]">Critical clause</span>
                        <p className="text-[#657078]">Article 12: Indemnity & liability cap verification</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 8. Firm Operations and Permissions */}
        <section id="operations" className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Card with Image on Top */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, ease: framerEase }}
                className="lg:col-span-6 order-2 lg:order-1"
              >
                <div className="border border-[#D8DDD9] rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md hover:border-[#17324D] transition-all group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9]">
                    <img
                      src="/images/platform/operations-preview.jpg"
                      alt="Role-Based Access Control and Security Audit Log"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="text-xs font-semibold border-b border-[#D8DDD9] pb-3 text-[#111820]">
                      Role-Based Access Control & Permissions
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between p-2.5 bg-[#F6F5F0] rounded">
                        <span className="font-medium">Lead Counsel</span>
                        <span className="text-[#2F7D59] font-semibold">Full workspace access</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-[#F6F5F0] rounded">
                        <span className="font-medium">Junior Advocate</span>
                        <span className="text-[#657078]">Documents + Hearings</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-[#F6F5F0] rounded">
                        <span className="font-medium">Intern</span>
                        <span className="text-[#657078]">Assigned tasks only</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-[#F6F5F0] rounded">
                        <span className="font-medium">Client</span>
                        <span className="text-[#657078]">Shared documents only</span>
                      </div>
                    </div>
                    <div className="pt-2 text-[11px] text-[#657078] border-t border-[#D8DDD9] flex items-center justify-between">
                      <span>Audit trail: Enabled</span>
                      <span>All changes logged</span>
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
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Firm Operations & Permissions
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Give every person the right context.
                </h2>
                <p className="text-[#657078] text-base leading-relaxed">
                  Support structured firm management with multi-role permissions, restricted matters, team communication, and an immutable audit trail.
                </p>
                <ul className="space-y-2 text-sm text-[#111820]/80 pt-2">
                  {[
                    "Granular role-based permissions (Partners, Associates, Interns)",
                    "Restricted matter isolation for sensitive dispute files",
                    "Audit trail logging for document access and updates",
                    "Firm-wide administration and team collaboration",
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

        {/* Trust & Security Credentials */}
        <TrustSection />

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
