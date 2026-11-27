"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, UserCheck, ShieldCheck, Lock, FileCheck2, CheckCircle2 } from "lucide-react";
import { Container } from "../common/Container";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  photo: string;
  photoAlt: string;
  badge: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: "01",
    title: "Experienced Advocates",
    description:
      "Our senior advocates and counsel bring decades of courtroom trial experience, precedent strategy, and trusted commercial advisory.",
    icon: UserCheck,
    photo: "/images/landing/practices/practice_corporate.webp",
    photoAlt: "Senior advocates and counsel collaborating on case strategy around the conference table",
    badge: "Senior Counsel & Partners",
  },
  {
    number: "02",
    title: "Modern Technology",
    description:
      "We integrate connected legal workspaces, automated eCourts sync, and OCR intelligence for precise and effective case preparation.",
    icon: ShieldCheck,
    photo: "/images/landing/practices/practice_trials.webp",
    photoAlt: "Trial advocate addressing the judicial panel in High Court proceedings",
    badge: "Trial-Tested Technology",
  },
  {
    number: "03",
    title: "Confidential Advisory",
    description:
      "Every client receives strict attorney-client privilege protection, automated conflict checks, and individual strategic attention.",
    icon: Lock,
    photo: "/images/landing/practices/practice_employment.webp",
    photoAlt: "Confidential attorney-client consultation in private chambers",
    badge: "Privilege & Ethical Walls",
  },
  {
    number: "04",
    title: "Institutional Audit",
    description:
      "We maintain an immutable chain of custody, organized case archives, and complete compliance accountability on every record.",
    icon: FileCheck2,
    photo: "/images/landing/practices/practice_investigations.webp",
    photoAlt: "Legal research and comprehensive case archive investigation in chamber library",
    badge: "Immutable Audit Trail",
  },
];

export interface TrustSectionProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  className?: string;
}

export function TrustSection({
  eyebrow = "WHY CHOOSE US",
  title = (
    <>
      Expert legal care <br className="hidden sm:inline" />
      you can trust
    </>
  ),
  description = "We combine modern legal technology, experienced doctors of law, and a personalized approach to give every client the best possible advocacy, complete confidentiality, and peace of mind.",
  className = "",
}: TrustSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = TRUST_PILLARS[activeIdx];

  return (
    <section className={cn("border-b border-[#D8DDD9] bg-[#F6F5F0] py-20 lg:py-24 font-sans text-[#111820]", className)}>
      <Container className="space-y-12 lg:space-y-14">
        {/* ── Top Row: 2-Column Split (Text & CTA on left, Large Photo on right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: framerEase }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Eyebrow with accent pulse dot */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
              <span className="size-2 rounded-full bg-[#B48652] animate-pulse" />
              <span>{eyebrow}</span>
            </div>

            {/* Headline: Expert legal care you can trust */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#111820] leading-[1.14] tracking-tight">
              {title}
            </h2>

            {/* Paragraph Description */}
            <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-lg">
              {description}
            </p>

            {/* Action CTA Button */}
            <div className="pt-2">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-3 bg-[#17324D] hover:bg-[#10263B] text-white px-6 py-3 rounded-md text-sm font-medium transition-all group shadow-sm hover:shadow"
              >
                <span>Book a consultation</span>
                <span className="size-6 rounded-full bg-white/15 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 shadow-xs">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: High-Resolution Real Photograph with Standardized rounded-lg Corners */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: framerEase }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-lg bg-white border border-[#D8DDD9] shadow-md aspect-[16/11]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.number}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: framerEase }}
                  className="relative size-full"
                >
                  <img
                    src={activePillar.photo}
                    alt={activePillar.photoAlt}
                    className="size-full object-cover object-center"
                  />

                  {/* Contextual Floating Badge on Top-Right */}
                  <div className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-md border border-[#D8DDD9] shadow-md flex items-center gap-2 text-xs font-semibold text-[#111820]">
                    <span className="size-1.5 rounded-full bg-[#B48652]" />
                    <span>{activePillar.badge}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom Section: Horizontal Divider Line with Active Indicator & 4 Related Pillars ── */}
        <div className="pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={pillar.number}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "relative cursor-pointer group p-5 rounded-lg border transition-all duration-300 bg-white",
                    isActive
                      ? "border-[#17324D] shadow-md"
                      : "border-[#D8DDD9] hover:border-[#49657B]"
                  )}
                >
                  {/* Active Indicator Bar on top */}
                  <div className="absolute -top-[1px] left-0 right-0 h-[3px] rounded-t-lg overflow-hidden">
                    {isActive && (
                      <motion.div
                        layoutId="trust-active-bar"
                        className="h-full bg-[#B48652] w-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </div>

                  {/* Header Row: Number Tag + Title */}
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center px-2 py-0.5 rounded text-[11px] font-bold font-mono transition-colors",
                        isActive
                          ? "bg-[#17324D] text-white"
                          : "bg-[#E8EFF3] text-[#17324D] group-hover:bg-[#E8EFF3]/80"
                      )}
                    >
                      {pillar.number}
                    </span>
                    <h3 className="font-semibold text-sm sm:text-[15px] text-[#111820] group-hover:text-[#17324D] transition-colors">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#657078] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Example() {
  return <TrustSection />;
}

export default TrustSection;
