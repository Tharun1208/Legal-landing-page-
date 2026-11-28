"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Scale, Sparkles } from "lucide-react";

export interface PreFooterCTAProps {
  badge?: React.ReactNode;
}

export function PreFooterCTA({ badge }: PreFooterCTAProps = {}) {
  return (
    <section className="relative overflow-hidden bg-[#17324D] text-white py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#D8DDD9] font-sans">
      {/* Background Photographic Banner Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/banner_bg.jpg"
          alt="Collaborative workspace banner"
          className="w-full h-full object-cover object-center select-none"
        />
        {/* Navy tinted overlay preserving full copy contrast and brand elegance */}
        <div className="absolute inset-0 bg-[#17324D]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102438]/95 via-[#17324D]/80 to-[#102438]/90" />
      </div>

      {/* Ambient background lighting */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#49657B]/30 blur-[120px] rounded-full select-none"
        aria-hidden="true"
      />

      {/* Center Content Column */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 sm:space-y-7">
        {/* Eyebrow Badge (if provided) */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#B48652] text-xs font-semibold tracking-wide">
            {badge}
          </div>
        )}

        {/* Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-normal tracking-tight text-white leading-[1.14]">
          Get your firm into focus.
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto font-normal leading-relaxed">
          Create your workspace, add your first matter, and invite your team when you are ready.
        </p>

        {/* Action Buttons: Standardized rounded-md and exact designer specs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
          <Link
            href="/auth/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-md bg-white hover:bg-[#F6F5F0] text-[#17324D] font-semibold text-sm shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] group cursor-pointer"
          >
            <span>Start free</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-transparent hover:bg-white/10 text-white font-medium text-sm border border-white/60 hover:border-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            <span>Book a demo</span>
          </Link>
        </div>

        {/* Micro Trust Guarantees */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>No credit card required</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>Automated eCourts CNR sync</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>Chamber setup takes 2 minutes</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function Example() {
  return <PreFooterCTA />;
}

export default PreFooterCTA;
