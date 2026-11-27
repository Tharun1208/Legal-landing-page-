"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, Calendar, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F6F5F0] border-b border-[#D8DDD9] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Value Proposition & Conversion Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652] shadow-xs">
              <span className="size-1.5 rounded-full bg-[#B48652]" />
              <span>Legal practice management for Indian law firms</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.08] tracking-tight text-[#111820]">
              Manage every matter. Keep the whole firm moving.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-xl">
              Zobay Legal brings cases, clients, hearings, deadlines, documents, eCourts updates, team tasks, and client communication into one connected workspace.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/auth/signup"
                className="inline-flex h-11 items-center justify-center gap-2 px-6 rounded-[3px] bg-[#17324D] text-white text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm cursor-pointer group"
              >
                <span>Start free</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center px-5 rounded-[3px] border border-[#111820] bg-transparent text-[#111820] text-sm font-medium hover:bg-[#E8EFF3] transition-colors cursor-pointer"
              >
                Book a demo
              </Link>
            </div>

            {/* Supporting Reassurance */}
            <div className="pt-1 text-xs text-[#657078] flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#B48652]" />
              <span>Start with one matter. Invite your team when you are ready.</span>
            </div>
          </motion.div>

          {/* Right Column: Real Legal Setting Photo + Compact UI Proof Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: framerEase }}
            className="lg:col-span-6 relative"
          >
            {/* Outlined Real Photography Container */}
            <div className="relative rounded-lg border border-[#D8DDD9] bg-white p-2.5 sm:p-3 shadow-sm overflow-hidden group">
              <div className="relative aspect-[16/11] w-full rounded-md overflow-hidden bg-stone-100">
                <img
                  src="/images/photography/legal-team-meeting.webp"
                  alt="Indian advocates and partners collaborating in firm workspace"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111820]/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Overlaid Compact UI Proof Card: Firm Portal / Today */}
              <div className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[310px] w-auto bg-white/95 backdrop-blur-md rounded-md border border-[#D8DDD9] shadow-xl p-3.5 sm:p-4 text-left select-none">
                {/* Visual Label */}
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#D8DDD9] text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#2F7D59] animate-pulse" />
                    <span className="font-semibold text-[#111820] text-[11px] sm:text-xs">
                      Firm Portal / Today
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#B48652] uppercase tracking-wider">
                    Firm overview
                  </span>
                </div>

                {/* Metrics Specified by Designer */}
                <div className="space-y-1.5 text-xs text-[#111820]">
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-[#657078] flex items-center gap-1.5">
                      <CheckCircle2 className="size-3 text-[#2F7D59]" />
                      Active matters
                    </span>
                    <span className="font-bold text-[#111820]">24</span>
                  </div>
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-[#657078] flex items-center gap-1.5">
                      <Calendar className="size-3 text-[#49657B]" />
                      Hearings this week
                    </span>
                    <span className="font-bold text-[#111820]">06</span>
                  </div>
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-[#657078] flex items-center gap-1.5">
                      <AlertTriangle className="size-3 text-[#A34343]" />
                      Critical deadlines
                    </span>
                    <span className="font-bold text-[#A34343] bg-red-50 px-1 rounded">03</span>
                  </div>
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-[#657078] flex items-center gap-1.5">
                      <RefreshCw className="size-3 text-[#2B648A]" />
                      eCourts updates
                    </span>
                    <span className="font-bold text-[#2B648A]">08</span>
                  </div>
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-[#657078] flex items-center gap-1.5">
                      <Clock className="size-3 text-[#B48652]" />
                      Open team tasks
                    </span>
                    <span className="font-bold text-[#111820]">12</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
