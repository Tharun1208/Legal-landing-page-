"use client";

import React from "react";
import { ScrollFill } from "@/components/prestigeui/scroll-fill";

const MANIFESTO_TEXT =
  "Stop switching between case lists, calendars, folders, messages, and spreadsheets. Zobay Legal brings cases, clients, hearings, deadlines, documents, eCourts updates, team tasks, and client communication into one connected workspace.";

export function ContentRevealSection() {
  return (
    <section className="bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <ScrollFill
        text={MANIFESTO_TEXT}
        containerClassName="py-20 lg:py-24 bg-transparent border-0"
        ghostColor="text-[#657078]/40"
        activeColor="text-[#111820]"
        className="max-w-5xl text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal tracking-[-0.02em] leading-[1.32] text-left"
      />
    </section>
  );
}

export default ContentRevealSection;
