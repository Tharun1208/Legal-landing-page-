"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Scale, Sparkles } from "lucide-react";
import { PrestigeBannerBackdrop } from "@/components/marketing/common/PrestigeBannerBackdrop";

export interface PreFooterCTAProps {
  badge?: React.ReactNode;
}

export function PreFooterCTA({ badge }: PreFooterCTAProps = {}) {
  return (
    <section className="bg-[#F6F5F0] py-5 sm:py-7 lg:py-8 px-3 sm:px-5 lg:px-6 font-sans">
      <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl py-20 sm:py-24 lg:py-28 px-6 sm:px-10 shadow-xl border border-[#17324D]/30">
        {/* Animated Editorial Backdrop (pass mode="photo" to revert to /images/banner_bg.jpg) */}
        <PrestigeBannerBackdrop
          photoSrc="/images/banner_bg.jpg"
          photoAlt="Collaborative legal workspace banner"
          scrimClassName="bg-black/55 sm:bg-black/50"
        />

        {/* Center Content Column */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 sm:space-y-7">
        {/* Eyebrow Badge (if provided) */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-[#B48652] text-xs font-semibold tracking-wide">
            {badge}
          </div>
        )}

        {/* Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal tracking-tight text-white leading-[1.12] drop-shadow-md">
          Start with your first case.
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto font-normal leading-relaxed drop-shadow-sm">
          Create your workspace, add one case and invite your team when you are ready. Free to start.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
          <Link
            href="/auth/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-white hover:bg-[#F6F5F0] text-[#111820] font-semibold text-sm shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] group cursor-pointer"
          >
            <span>Start free</span>
            <ArrowRight className="size-4 text-current transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/about#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-black/35 backdrop-blur-sm hover:bg-black/50 text-white font-medium text-sm border border-white/70 hover:border-white shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            <span>Book a demo</span>
          </Link>
        </div>

        {/* Micro Trust Guarantees */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs text-white/85 font-medium drop-shadow-sm text-center">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>No credit card required</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>Live court updates built in</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#B48652]" />
            <span>Set up in about 2 minutes</span>
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}

export function Example() {
  return <PreFooterCTA />;
}

export default PreFooterCTA;
