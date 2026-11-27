"use client";

import React from "react";
import { ScrollFill } from "@/components/prestigeui/scroll-fill";

const MANIFESTO_TEXT =
  "Bring your entire legal practice together in one powerful platform.Manage cases, clients, documents, communication, and payments seamlessly.Simplify legal operations, save time, and stay in complete control with LegalX."
export function ContentRevealSection() {
  return (
    <ScrollFill
      text={MANIFESTO_TEXT}
      className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-normal tracking-[-0.02em] leading-[1.28]"
    />
  );
}

export default ContentRevealSection;
