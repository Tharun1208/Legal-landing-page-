"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Users, Calendar, FileText, RefreshCw, Shield, CheckCircle2 } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeFeatureProofSection() {
  const features = [
    {
      num: "01",
      title: "Matters and cases",
      desc: "Create a complete matter record with case details, teams, priority, history, hearings, deadlines, documents, and next actions.",
      icon: Briefcase,
      link: "/platform#matters",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Aarav v. State of Karnataka</span>
            <span className="text-[10px] text-[#2F7D59] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Active</span>
          </div>
          <div className="flex items-center justify-between text-[#657078] text-[10px]">
            <span>CNR: KAR-HC-2026-0042</span>
            <span className="text-[#A34343] font-semibold">Priority: Critical</span>
          </div>
          <div className="pt-1 border-t border-[#D8DDD9]/70 flex items-center justify-between text-[10px] text-[#111820]">
            <span>Next hearing: 30 Oct 2026</span>
            <span className="text-[#49657B]">Lead: Adv. Priya Sharma</span>
          </div>
        </div>
      ),
    },
    {
      num: "02",
      title: "Clients and relationships",
      desc: "Keep client profiles, linked matters, interactions, documents, and portal access together.",
      icon: Users,
      link: "/platform#clients",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Tata Consultancy Services Ltd</span>
            <span className="text-[10px] text-[#2F7D59] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Portal Enabled</span>
          </div>
          <div className="flex items-center justify-between text-[#657078] text-[10px]">
            <span>04 Active Matters</span>
            <span>Last contact: Today, 11:20 AM</span>
          </div>
          <div className="pt-1 border-t border-[#D8DDD9]/70 text-[10px] text-[#111820] truncate">
            <span>Latest note: Interim affidavit shared with GC</span>
          </div>
        </div>
      ),
    },
    {
      num: "03",
      title: "Hearings and deadlines",
      desc: "Track hearing dates, limitation windows, filing deadlines, tasks, and the work due next.",
      icon: Calendar,
      link: "/platform#hearings",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Court Hall 4 · High Court</span>
            <span className="text-[10px] text-[#A66A24] bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">Item 14</span>
          </div>
          <div className="flex items-center justify-between text-[#657078] text-[10px]">
            <span>Limitation window: 6 days left</span>
            <span className="text-[#A34343] font-semibold">Reply Due</span>
          </div>
          <div className="pt-1 border-t border-[#D8DDD9]/70 text-[10px] text-[#111820] flex items-center justify-between">
            <span>Assigned: Arjun Mehta</span>
            <span className="text-[#2F7D59]">Daily Cause List Synced</span>
          </div>
        </div>
      ),
    },
    {
      num: "04",
      title: "Documents and OCR",
      desc: "Store legal files, search scanned documents, extract important information, and keep document activity with the matter.",
      icon: FileText,
      link: "/platform#documents",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Writ_Petition_Annexure_B.pdf</span>
            <span className="text-[10px] text-[#2F7D59] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">OCR 98%</span>
          </div>
          <div className="text-[#657078] text-[10px] line-clamp-1">
            Extracted: 4 Boundaries, Stamp Duty Rs 50,000, Section 138 Notice
          </div>
          <div className="pt-1 border-t border-[#D8DDD9]/70 flex items-center justify-between text-[10px] text-[#49657B]">
            <span>151 pages searchable</span>
            <span>Tagged to Matter #2026-0042</span>
          </div>
        </div>
      ),
    },
    {
      num: "05",
      title: "eCourts updates",
      desc: "Link court information to the matter and see changes in cause lists, hearing status, and court updates.",
      icon: RefreshCw,
      link: "/platform#ecourts",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Karnataka High Court · Live Sync</span>
            <span className="text-[10px] text-[#2B648A] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">Synced 4m ago</span>
          </div>
          <div className="text-[#657078] text-[10px] flex items-center justify-between">
            <span>3 cause list changes detected</span>
            <span className="text-[#2F7D59] font-medium">CNR Matched</span>
          </div>
          <div className="pt-1 border-t border-[#D8DDD9]/70 text-[10px] text-[#111820]">
            <span>Order copy uploaded: Interim Stay granted</span>
          </div>
        </div>
      ),
    },
    {
      num: "06",
      title: "Team tasks and permissions",
      desc: "Assign work, control access, restrict sensitive matters, and see who changed what.",
      icon: Shield,
      link: "/platform#permissions",
      proof: (
        <div className="p-3 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-semibold text-[#111820]">
            <span>Role-Based Access Control</span>
            <span className="text-[10px] text-[#17324D] bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">Audit Trail Live</span>
          </div>
          <div className="grid grid-cols-2 gap-1 text-[10px] text-[#657078]">
            <span>Partner: Full Access</span>
            <span>Counsel: Hearings + Files</span>
            <span>Intern: Scoped Tasks</span>
            <span>Client: Shared Only</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>Everything around the matter</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820] tracking-tight leading-[1.12]">
            The tools your firm uses every day, connected in one workspace.
          </h2>
          <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Stop switching between case lists, calendars, folders, messages, and spreadsheets. Zobay Legal keeps the work connected to the matter.
          </p>
        </div>

        {/* 6 Feature Cards in 2x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: framerEase }}
                className="rounded-lg bg-white border border-[#D8DDD9] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[#17324D] transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-bold text-[#B48652]">
                      {feat.num}
                    </span>
                    <div className="size-8 rounded-[3px] bg-[#E8EFF3] text-[#17324D] flex items-center justify-center">
                      <Icon className="size-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-normal text-[#111820]">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                    {feat.desc}
                  </p>

                  {/* UI Proof Area */}
                  <div className="pt-2">
                    {feat.proof}
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-[#D8DDD9]/60">
                  <Link
                    href={feat.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17324D] hover:text-[#10263B] group-hover:underline cursor-pointer"
                  >
                    <span>Explore workflow</span>
                    <ArrowRight className="size-3 text-[#B48652] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Footer CTA */}
        <div className="pt-12 text-center">
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#10263B] cursor-pointer"
          >
            <span>See all platform features</span>
            <span className="text-[#B48652]">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
