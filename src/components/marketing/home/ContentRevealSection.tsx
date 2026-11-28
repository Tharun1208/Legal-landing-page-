"use client";

import React from "react";
import { ScrollFill } from "@/components/prestigeui/scroll-fill";

const MANIFESTO_LINES = [
  "Stop switching between case lists, calendars, folders, messages, and spreadsheets.",
  "Zobay Legal brings cases, clients, hearings, deadlines, documents, eCourts updates,",
  "team tasks, and client communication into one connected workspace.",
];

export function ContentRevealSection() {
  return (
    <section className="bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <ScrollFill
        lines={MANIFESTO_LINES}
        containerClassName="py-20 lg:py-24 bg-transparent border-0"
        contentContainerClassName="max-w-6xl xl:max-w-7xl mx-auto px-6 sm:px-10 lg:px-12"
        ghostColor="text-[#657078]/40"
        activeColor="text-[#111820]"
        className="text-2xl sm:text-3xl md:text-[28px] lg:text-[32px] xl:text-[36px] font-normal tracking-[-0.02em] leading-[1.38] lg:leading-[1.42] text-left"
      />
    </section>
  );
}

export default ContentRevealSection;
