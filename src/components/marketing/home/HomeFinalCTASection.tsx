"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeFinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#17324D] text-white py-20 lg:py-24 border-b border-[#D8DDD9]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            <span>Start with one matter</span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[52px] font-normal tracking-tight text-white leading-[1.08]">
            Get your firm into focus.
          </h2>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg text-[#E8EFF3]/80 leading-relaxed max-w-xl mx-auto">
            Create your workspace, add your first matter, and invite your team when you are ready.
          </p>

          {/* Actions */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="inline-flex h-11 items-center justify-center gap-2 px-6 rounded-[3px] bg-white text-[#17324D] text-sm font-semibold hover:bg-[#E8EFF3] transition-all shadow-sm cursor-pointer group"
            >
              <span>Start free</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center px-5 rounded-[3px] border border-white/40 bg-transparent text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              Book a demo
            </Link>
          </div>

          <div className="pt-2 text-xs text-[#E8EFF3]/60 flex items-center justify-center gap-2">
            <ShieldCheck className="size-3.5 text-[#B48652]" />
            <span>Encrypted matter repositories · Role-based permissions · eCourts ready</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
