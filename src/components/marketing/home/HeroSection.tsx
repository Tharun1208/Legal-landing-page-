"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, CheckCircle2, Calendar, AlertTriangle, RefreshCw, Clock } from "lucide-react";

export function HeroSection() {
  const framerEase = [0.22, 1, 0.36, 1] as const;

  const wordVariants = {
    hidden: { opacity: 0.001, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.08 * i,
        duration: 1.2,
        ease: framerEase,
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-[#F6F5F0] min-h-[720px] lg:h-[840px] flex flex-col justify-between pt-8 pb-10 border-b border-[#D8DDD9]">
      {/* ── Background Image & Atmospheric Legal Workspace Overlay ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/banner_bg.jpg"
          alt="Modern legal team collaborating in digital workspace"
          className="w-full h-full object-cover object-[70%_center] sm:object-[78%_center] lg:object-[84%_center] select-none"
        />
        {/* Directional gradient overlay: ensures 100% copy legibility on the left while revealing the collaboration photography on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F5F0] via-[#F6F5F0]/92 sm:via-[#F6F5F0]/75 to-transparent w-full lg:w-[65%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F6F5F0]/70 via-transparent to-[#F6F5F0]/30" />
      </div>

      {/* ── Giant Background Watermark at bottom across the screen ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 2, ease: framerEase }}
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full text-center font-serif font-normal text-[18vw] leading-[0.76] tracking-[-0.04em] text-stone-900/[0.03] uppercase z-0 whitespace-nowrap overflow-hidden pb-4"
        aria-hidden="true"
      >
        WORKSPACE
      </motion.div>

      {/* ── Content Grid Overlay ── */}
      <div className="relative z-30 max-w-[1360px] mx-auto px-6 sm:px-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Left Headline & Product Positioning (Designer Copy) */}
        <div className="max-w-[620px] pt-4 md:pt-8 text-left">
          {/* Main Headline */}
          <h1 className="font-serif text-[44px] sm:text-[60px] lg:text-[70px] font-normal leading-[1.02] tracking-[-0.035em] text-[#111820]">
            <motion.span
              custom={1}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block"
            >
              Manage every matter.
            </motion.span>
            <motion.span
              custom={2}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block text-[#17324D]"
            >
              Keep the whole firm moving.
            </motion.span>
          </h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.45, duration: 1.2, ease: framerEase }}
            style={{ transformOrigin: "left" }}
            className="w-full max-w-[340px] h-px bg-[#D8DDD9] my-6"
          />

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 1, ease: framerEase }}
            className="font-sans text-[15px] sm:text-[16.5px] leading-relaxed text-[#657078] max-w-[520px]"
          >
            Zobay Legal brings cases, clients, hearings, deadlines, documents, eCourts updates, team tasks, and client communication into one connected workspace.
          </motion.p>
        </div>

        {/* Bottom Area: Actions & Right Visual Proof Card */}
        <div className="pt-10 sm:pt-14 lg:pt-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Action Buttons & Reassurance Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: framerEase }}
            className="max-w-[480px] space-y-3 text-left"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/auth/signup"
                className="inline-flex h-11 items-center gap-2 bg-[#17324D] text-white px-6 rounded-md text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm group cursor-pointer"
              >
                <span>Start free</span>
                <ArrowRight className="size-4 text-[#B48652] transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-11 items-center px-5 rounded-md text-sm font-medium text-[#111820] bg-white border border-[#D8DDD9] hover:bg-[#E8EFF3] hover:border-[#111820] transition-all cursor-pointer"
              >
                Book a demo
              </Link>
            </div>
            <p className="text-xs text-[#657078] flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-[#B48652]" />
              <span>Start with one matter. Invite your team when you are ready.</span>
            </p>
          </motion.div>

          {/* Bottom Right: Compact UI Proof Card (Firm Portal / Today) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85, duration: 1, ease: framerEase }}
            className="w-full max-w-[320px] self-start lg:self-end text-left"
          >
            <div className="p-4 bg-white/95 backdrop-blur-md border border-[#D8DDD9] rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)] space-y-2.5 text-xs select-none">
              <div className="flex items-center justify-between text-[#111820] font-semibold border-b border-[#D8DDD9] pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2F7D59] animate-pulse" />
                  <span className="text-[11px] font-bold">Firm Portal / Today</span>
                </div>
                <span className="text-[10px] text-[#B48652] uppercase font-semibold">Overview</span>
              </div>
              <div className="space-y-1.5 text-[#657078] text-[11px]">
                <div className="flex justify-between items-center">
                  <span>Active matters</span>
                  <span className="font-bold text-[#111820]">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Hearings this week</span>
                  <span className="font-medium text-[#111820]">06</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Critical deadlines</span>
                  <span className="font-bold text-[#A34343] bg-red-50 px-1.5 py-0.2 rounded-xs">03</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>eCourts sync</span>
                  <span className="font-medium text-[#2F7D59]">Updated 4m ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Open team tasks</span>
                  <span className="font-bold text-[#111820]">12</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
