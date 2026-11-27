"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Calendar, Users, FileText, Activity } from "lucide-react";
import { Container } from "../common/Container";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeMatterWorkspaceSection() {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Activity", "Hearings", "Deadlines", "Documents", "Team"];

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#D8DDD9]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Short Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="lg:col-span-5 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
              <span>01 / Matter management</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] text-[#111820] tracking-tight">
              Open a matter and see what needs to happen next.
            </h2>

            <p className="text-base text-[#657078] leading-relaxed">
              Every matter has one clear place for its people, documents, hearings, deadlines, tasks, communications, and history.
            </p>

            <div className="pt-2">
              <Link
                href="/platform#matters"
                className="inline-flex h-11 items-center justify-center gap-2 px-6 rounded-md bg-[#17324D] text-white text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm cursor-pointer group"
              >
                <span>Explore matter management</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Large Realistic Matter Screen UI Panel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
            className="lg:col-span-7"
          >
            <div className="rounded-lg border border-[#D8DDD9] bg-[#F6F5F0] p-3 sm:p-5 shadow-sm text-left select-none">
              {/* Main Matter Window Container */}
              <div className="rounded-lg border border-[#D8DDD9] bg-white shadow-sm overflow-hidden flex flex-col">
                {/* Matter Header Bar */}
                <div className="p-4 sm:p-5 border-b border-[#D8DDD9] bg-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg sm:text-xl font-bold text-[#111820]">
                        Aarav v. State
                      </span>
                      <span className="text-[10px] font-semibold text-[#2F7D59] bg-emerald-50 px-2 py-0.5 rounded-[3px] border border-emerald-200">
                        Status: Active
                      </span>
                      <span className="text-[10px] font-semibold text-[#A34343] bg-red-50 px-2 py-0.5 rounded-[3px] border border-red-200">
                        Priority: Critical
                      </span>
                    </div>
                    <div className="text-xs text-[#657078] mt-1 flex flex-wrap items-center gap-3">
                      <span>CNR: <strong className="text-[#111820]">KAR-HC-2026-0042</strong></span>
                      <span>•</span>
                      <span>Lead counsel: <strong className="text-[#111820]">Priya Sharma</strong></span>
                      <span>•</span>
                      <span className="text-[#B48652] font-semibold">Next hearing: 30 October 2026</span>
                    </div>
                  </div>
                </div>

                {/* Tabs Bar */}
                <div className="flex items-center border-b border-[#D8DDD9] bg-[#F6F5F0] px-4 overflow-x-auto text-xs">
                  {tabs.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setActiveTab(t)}
                      className={cn(
                        "py-2.5 px-3.5 font-medium border-b-2 transition-colors cursor-pointer shrink-0",
                        activeTab === t
                          ? "border-[#17324D] text-[#17324D] font-bold bg-white"
                          : "border-transparent text-[#657078] hover:text-[#111820]"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {/* Matter Workspace Body */}
                <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 bg-white">
                  {/* Left: Matter Overview Information */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="p-3.5 rounded-md border border-[#D8DDD9] bg-[#F6F5F0]/60 space-y-2 text-xs">
                      <div className="font-semibold text-[#111820] flex items-center justify-between">
                        <span>High Court of Karnataka · Court Hall 4</span>
                        <span className="text-[10px] text-[#2F7D59]">Item 14 / Cause List</span>
                      </div>
                      <p className="text-[#657078] text-[11px] leading-relaxed">
                        Writ petition under Article 226 challenging premature demand notice without adherence to statutory limitation.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-3 rounded-md border border-[#D8DDD9] bg-white">
                        <span className="text-[#657078] text-[10px] block">Client Relationship</span>
                        <span className="font-semibold text-[#111820]">Aarav Logistics Pvt Ltd</span>
                      </div>
                      <div className="p-3 rounded-md border border-[#D8DDD9] bg-white">
                        <span className="text-[#657078] text-[10px] block">Assigned Team</span>
                        <span className="font-semibold text-[#111820]">P. Sharma, A. Mehta (3 total)</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Next-Actions Panel (Specified by Designer) */}
                  <div className="md:col-span-5 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#B48652]">
                      Next actions
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 p-2.5 rounded-md border border-[#D8DDD9] bg-white hover:bg-stone-50 transition-colors">
                        <CheckCircle2 className="size-4 text-[#2F7D59] shrink-0" />
                        <span className="font-medium text-[#111820]">Review affidavit</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-md border border-[#D8DDD9] bg-white hover:bg-stone-50 transition-colors">
                        <CheckCircle2 className="size-4 text-[#2F7D59] shrink-0" />
                        <span className="font-medium text-[#111820]">Prepare hearing notes</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-md border border-[#D8DDD9] bg-white hover:bg-stone-50 transition-colors">
                        <CheckCircle2 className="size-4 text-[#2F7D59] shrink-0" />
                        <span className="font-medium text-[#111820]">Send client update</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Matter Footer Status */}
                <div className="px-4 py-2 border-t border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between text-[11px] text-[#657078]">
                  <span>Last activity: Adv. Arjun Mehta uploaded revised rejoinder</span>
                  <span className="text-[#17324D] font-medium">12 minutes ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
