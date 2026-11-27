"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, RefreshCw, AlertTriangle, Clock, MapPin, CheckCircle } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeHearingsEcourtsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#E8EFF3]/50 border-b border-[#D8DDD9]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>02 / Court and time</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-[1.12] text-[#111820] tracking-tight">
            Know what changed. Know what is due. Know what comes next.
          </h2>

          <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Keep hearings, deadlines, cause-list updates, and assigned tasks in the same operating view.
          </p>
        </div>

        {/* 3-Part Interface Composition Specified by Designer */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-7 shadow-sm text-left max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Panel 1: Calendar Panel (Largest) */}
            <div className="lg:col-span-5 rounded-md border border-[#D8DDD9] bg-[#F6F5F0] p-4 sm:p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D8DDD9]">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4 text-[#17324D]" />
                    <span className="font-serif text-base font-bold text-[#111820]">Today</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#49657B] bg-white px-2 py-0.5 rounded border border-[#D8DDD9]">
                    3 Scheduled
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="p-3.5 rounded-md bg-white border border-[#D8DDD9] space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-[#111820]">
                      <span>09:30 — Aarav v. State</span>
                      <span className="text-[10px] text-[#A66A24] bg-amber-50 px-1.5 py-0.2 rounded-[3px] border border-amber-200">Court Hall 4</span>
                    </div>
                    <p className="text-[11px] text-[#657078]">Hearing on Interim Relief · High Court</p>
                  </div>

                  <div className="p-3.5 rounded-md bg-white border border-[#D8DDD9] space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-[#111820]">
                      <span>12:00 — Corporate Compliance</span>
                      <span className="text-[10px] text-[#2B648A] bg-blue-50 px-1.5 py-0.2 rounded-[3px] border border-blue-200">Board Room</span>
                    </div>
                    <p className="text-[11px] text-[#657078]">Annual Statutory Filing Conference</p>
                  </div>

                  <div className="p-3.5 rounded-md bg-white border border-[#D8DDD9] space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-[#111820]">
                      <span>15:30 — Mehta v. Union</span>
                      <span className="text-[10px] text-[#49657B] bg-slate-100 px-1.5 py-0.2 rounded-[3px] border border-slate-200">NCLT Bench II</span>
                    </div>
                    <p className="text-[11px] text-[#657078]">Arguments on Section 7 Application</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-[#657078] flex items-center gap-1.5">
                <CheckCircle className="size-3.5 text-[#2F7D59]" />
                <span>Synced with advocate dockets and client calendars</span>
              </div>
            </div>

            {/* Panel 2: Live eCourts Update Panel */}
            <div className="lg:col-span-4 rounded-md border border-emerald-200 bg-emerald-50/30 p-4 sm:p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-emerald-200/80">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="size-4 text-[#2F7D59] animate-spin" style={{ animationDuration: "12s" }} />
                    <span className="font-serif text-base font-bold text-[#111820]">Live eCourts update</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#2F7D59] bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-300">
                    Synced 4 min ago
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="p-3.5 rounded-md bg-white border border-emerald-200 space-y-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-xs font-bold text-[#111820]">
                      <span className="flex items-center gap-1">
                        <span className="size-2 rounded-full bg-[#2F7D59]" />
                        Karnataka High Court
                      </span>
                      <span className="text-[10px] font-semibold text-[#2F7D59]">Court Hall 4</span>
                    </div>
                    <div className="text-[11px] font-semibold text-[#111820]">
                      3 changes detected
                    </div>
                    <p className="text-[10px] text-[#657078] leading-relaxed">
                      Item 14 moved forward in Daily Cause List. Next passover predicted at 11:15 AM.
                    </p>
                  </div>

                  <div className="p-3 rounded-md bg-white/80 border border-emerald-200/70 text-[10.5px] text-[#111820] space-y-1">
                    <div className="flex items-center justify-between font-semibold">
                      <span>Order Copy Upload</span>
                      <span className="text-[#2F7D59]">PDF Ready</span>
                    </div>
                    <p className="text-[#657078] text-[10px]">
                      Interim order copy fetched and attached to matter record.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-[10px] text-[#657078]">
                <span>Automated real-time scraping of High Court & District Court CNR registries</span>
              </div>
            </div>

            {/* Panel 3: Critical Deadline Panel */}
            <div className="lg:col-span-3 rounded-md border border-red-200 bg-red-50/20 p-4 sm:p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-red-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#A34343]">
                    <AlertTriangle className="size-4" />
                    <span>Deadlines</span>
                  </div>
                  <span className="text-[9.5px] font-bold text-[#A34343] bg-red-100 px-1.5 py-0.5 rounded border border-red-200">
                    Critical
                  </span>
                </div>

                <div className="mt-4 p-3.5 rounded-md bg-white border border-red-200 shadow-xs space-y-2">
                  <div className="font-bold text-xs text-[#111820]">
                    Objection filing
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A34343] bg-red-50 px-2 py-0.5 rounded-[3px]">
                    <Clock className="size-3" />
                    <span>Due in 6 days</span>
                  </div>
                  <div className="pt-2 border-t border-red-100 space-y-1 text-[10.5px] text-[#657078]">
                    <div>Matter: <strong className="text-[#111820]">Aarav v. State</strong></div>
                    <div>Assigned to: <strong className="text-[#111820]">Arjun Mehta</strong></div>
                    <div>Priority: <strong className="text-[#A34343]">Critical</strong></div>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-[10px] text-[#657078]">
                <span>Automatic limitation countdown prevents registry lapse</span>
              </div>
            </div>
          </div>

          {/* Section Bottom CTA */}
          <div className="mt-7 pt-5 border-t border-[#D8DDD9] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#657078]">
              Automate Indian court calendar synchronization across all partners and associates.
            </span>
            <Link
              href="/platform#ecourts"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#17324D] hover:text-[#10263B] group cursor-pointer"
            >
              <span>See court and deadline workflows</span>
              <ArrowRight className="size-3.5 text-[#B48652] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
