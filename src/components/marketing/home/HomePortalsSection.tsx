"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, CheckCircle2, Clock, Calendar, RefreshCw } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomePortalsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>04 / Two portals</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-[1.12] text-[#111820] tracking-tight">
            One platform for the firm. One clear view for the client.
          </h2>

          <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Your team gets the full operating workspace. Clients see only the matters, hearings, documents, and updates meant for them.
          </p>
        </div>

        {/* 2 Large Cards Grid Specified by Designer */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto items-stretch">
          {/* Card 1: Firm Portal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[#17324D] hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group"
          >
            <div className="space-y-5">
              {/* Photo at Top */}
              <div className="relative aspect-[16/9] w-full rounded-md overflow-hidden bg-stone-100 border border-[#D8DDD9]">
                <img
                  src="/images/landing/for-law-firms-dashboard.jpg"
                  alt="Zobay Legal Firm Portal Dashboard - Full matter oversight"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#17324D]">
                  Operational Workspace
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#111820] mt-1">
                  Firm Portal
                </h3>
                <p className="text-xs sm:text-sm text-[#657078] leading-relaxed mt-2">
                  Manage matters, team assignments, deadlines, hearings, documents, communication, and access from one firm workspace.
                </p>
              </div>

              {/* Small Interface Snippet (Specified by Designer) */}
              <div className="p-4 rounded-md bg-[#F6F5F0] border border-[#D8DDD9] space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2 text-[#111820]">
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Active matters:</span>
                    <strong className="text-[#17324D]">24</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Critical deadlines:</span>
                    <strong className="text-[#A34343]">03</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Team activity:</span>
                    <span className="text-[#2F7D59] font-bold">Live</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">eCourts sync:</span>
                    <span className="text-[#2B648A] font-bold">Updated</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-[#D8DDD9]">
              <Link
                href="/solutions#partner"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#10263B] group cursor-pointer"
              >
                <span>Explore the Firm Portal</span>
                <ArrowRight className="size-4 text-[#B48652] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Client Portal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: framerEase }}
            className="rounded-lg border border-[#D8DDD9] bg-white p-5 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[#49657B] hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group"
          >
            <div className="space-y-5">
              {/* Photo at Top */}
              <div className="relative aspect-[16/9] w-full rounded-md overflow-hidden bg-stone-100 border border-[#D8DDD9]">
                <img
                  src="/images/landing/for-in-house-portal.jpg"
                  alt="Zobay Legal Client Portal - Litigant transparency workspace"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#49657B]">
                  Client Transparency View
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#111820] mt-1">
                  Client Portal
                </h3>
                <p className="text-xs sm:text-sm text-[#657078] leading-relaxed mt-2">
                  Give clients a secure, focused place to view their matters, upcoming hearings, shared files, and firm updates.
                </p>
              </div>

              {/* Small Interface Snippet (Specified by Designer) */}
              <div className="p-4 rounded-md bg-[#E8EFF3]/60 border border-[#D8DDD9] space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2 text-[#111820]">
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">My matters:</span>
                    <strong className="text-[#49657B]">03</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Next hearing:</span>
                    <strong className="text-[#111820]">01</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Shared files:</span>
                    <strong className="text-[#111820]">12</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#D8DDD9]/80">
                    <span className="text-[#657078] text-[11px]">Latest update:</span>
                    <span className="text-[#2F7D59] font-bold">Today</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-[#D8DDD9]">
              <Link
                href="/solutions#client"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#10263B] group cursor-pointer"
              >
                <span>Explore the Client Portal</span>
                <ArrowRight className="size-4 text-[#B48652] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
