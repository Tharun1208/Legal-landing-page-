"use client";

import React from "react";
import { ScrollFill } from "@/components/prestigeui/scroll-fill";

const MANIFESTO_TEXT =
  "Zobay Legal is AI designed for modern legal intelligence, helping teams research, analyze, and act on complex legal data with speed, accuracy, and confidence.";

export function ContentRevealSection() {
  return (
    <ScrollFill
      text={MANIFESTO_TEXT}
      className="max-w-5xl text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal tracking-[-0.02em] leading-[1.32] text-left"
    />
  );
}

export default ContentRevealSection;
