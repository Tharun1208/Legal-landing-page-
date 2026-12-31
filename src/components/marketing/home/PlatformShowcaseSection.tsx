"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Languages, RadioTower, SearchCheck } from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

const AI_CAPABILITIES = [
  {
    icon: Languages,
    title: "Reads your papers",
    badge: "Papers & translation",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    today: "Someone squints at a scanned Kannada order and types it out.",
    withZobay:
      "AI reads the paper, translates it into English and makes every page searchable.",
  },
  {
    icon: RadioTower,
    title: "Watches the courts",
    badge: "Live court updates",
    badgeClass: "bg-[#F6F5F0] text-[#B48652] border-[#D8DDD9]",
    today: "Your clerk refreshes court websites all day.",
    withZobay:
      "Add a CNR number once. New orders and hearing dates arrive inside the case.",
  },
  {
    icon: SearchCheck,
    title: "Checks any case",
    badge: "CNR case check",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    today: "You wait for someone to look up the status.",
    withZobay:
      "Type a 16-digit CNR number and see the status, orders and judgments right away.",
  },
];

export function PlatformShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-white text-[#111820] py-20 sm:py-24 lg:py-28 border-b border-[#D8DDD9] font-sans">
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: framerEase }}
            className="lg:col-span-5"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] mb-3">
              AI that does the chasing
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight leading-[1.12] text-[#111820]">
              AI does the reading.{" "}
              <span className="text-[#657078]">You do the arguing.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl">
              The slow parts of a lawyer&apos;s day, such as reading scans, checking court websites and translating papers, are handled by AI inside your cases. Your time goes to your clients and to the court.
            </p>
            <Link
              href="/pricing"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#B48652] transition-colors group"
            >
              <span>AI features use credits on paid plans</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-4">
            {AI_CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: framerEase }}
                  className="rounded-xl border border-[#D8DDD9] bg-[#F6F5F0] p-5 sm:p-6 flex items-start gap-4 sm:gap-5 shadow-xs hover:shadow-sm transition-shadow"
                >
                  <div className="size-14 sm:size-16 rounded-full border border-[#D8DDD9] bg-white shrink-0 grid place-items-center">
                    <Icon className="size-6 text-[#B48652]" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-semibold text-[#111820]">
                        {item.title}
                      </h3>
                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[11px] font-medium border",
                          item.badgeClass
                        )}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#657078] leading-relaxed">
                      <span className="font-semibold text-[#111820]/70">Today: </span>
                      {item.today}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#111820] leading-relaxed">
                      <span className="font-semibold text-[#17324D]">
                        With Zobay Legal:{" "}
                      </span>
                      {item.withZobay}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlatformShowcaseSection;
