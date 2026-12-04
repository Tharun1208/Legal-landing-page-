"use client";

import React from "react";
import { ScrollFill } from "@/components/prestigeui/scroll-fill";

const MANIFESTO_LINES = [
  "Stop switching between case lists, calendars, and spreadsheets.",
  "Zobay Legal brings cases, clients, hearings, deadlines, documents,",
  "and client communication into one connected workspace.",
];

export function ContentRevealSection() {
  return (
    <section className="bg-[#F6F5F0] border-b border-[#D8DDD9] overflow-x-hidden">
      <ScrollFill
        lines={MANIFESTO_LINES}
        containerClassName="py-0 my-0 bg-transparent border-0 min-h-0"
        contentContainerClassName="max-w-[1500px] mx-auto px-6"
        ghostColor="text-[#657078]/40"
        activeColor="text-[#111820]"
        className="font-serif [&_span]:font-serif [&_span]:font-bold text-[clamp(1.5rem,2.6vw,2.75rem)] font-bold tracking-[-0.01em] leading-[1.3] text-left [&>div]:inline [&>div]:whitespace-normal min-[901px]:[&>div]:block min-[901px]:[&>div]:whitespace-nowrap [&>span]:inline [&>span]:whitespace-normal min-[901px]:[&>span]:block min-[901px]:[&>span]:whitespace-nowrap"
      />
    </section>
  );
}

export default ContentRevealSection;
