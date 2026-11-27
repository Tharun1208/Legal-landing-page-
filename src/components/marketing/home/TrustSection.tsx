"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, UserCheck, ShieldCheck, Lock, FileCheck2 } from "lucide-react";
import { Container } from "../common/Container";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface TrustPillar {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  photo: string;
  photoAlt: string;
  badge: string;
}

const TRUST_PILLARS: TrustPillar[] = [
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
    badge: "Verifiable Chain of Custody",
  },
];

export function TrustSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = TRUST_PILLARS[activeIdx];

  return (
    <section className="border-b border-[#1C130C]/10 bg-white py-20 lg:py-28 font-general">
      <Container className="space-y-14 lg:space-y-16">
        {/* ── Top Row: 2-Column Split (Text & CTA on left, Large Rounded Photo on right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: framerEase }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Eyebrow with green accent dot */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C130C]/75">
              <span className="size-2 rounded-full bg-[#70B33F] animate-pulse" />
              <span>WHY CHOOSE US</span>
            </div>

            {/* Headline */}
            <h2 className="font-gambetta text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#1C130C] leading-[1.14] tracking-tight">
              Expert legal care <br className="hidden sm:inline" />
              you can trust
            </h2>

            {/* Paragraph Description */}
            <p className="text-sm sm:text-base text-[#1C130C]/70 leading-relaxed max-w-lg">
              We combine modern legal technology, experienced doctors of law, and a personalized approach
              to give every client the best possible advocacy, complete confidentiality, and peace of mind.
            </p>

            {/* Pill Action Button matching the reference design */}
            <div className="pt-2">
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-4 bg-[#F4F4F2] hover:bg-[#EBEBE8] text-[#1C130C] pl-6 pr-2 py-2 rounded-full text-sm font-medium transition-all group border border-black/[0.04] shadow-sm hover:shadow"
              >
                <span>Book a consultation</span>
                <span className="size-8 rounded-full bg-[#70B33F] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 shadow-sm">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: High-Resolution Real Photograph with Rounded Corners */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: framerEase }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#FAF9F7] border border-black/[0.07] shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)] aspect-[16/11]">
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
                  <div className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/10 shadow-md flex items-center gap-2 text-xs font-semibold text-[#1C130C]">
                    <span className="size-1.5 rounded-full bg-[#70B33F]" />
                    <span>{activePillar.badge}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom Section: Horizontal Divider Line with Active Indicator & 4 Related Pillars ── */}
        <div className="pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {TRUST_PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={pillar.number}
                  onClick={() => setActiveIdx(idx)}
                  className="relative cursor-pointer group pt-4 focus:outline-none"
                >
                  {/* Horizontal Divider Line with Active Green Sliding Bar */}
                  <div className="absolute -top-4 left-0 right-0 h-[2px] bg-stone-200">
                    {isActive && (
                      <motion.div
                        layoutId="trust-active-indicator"
                        className="h-[3px] bg-[#70B33F] -top-[1px] relative rounded-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </div>

                  {/* Header Row: Green Number Pill + Title */}
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold font-mono transition-colors",
                        isActive
                          ? "bg-[#70B33F] text-white"
                          : "bg-[#70B33F]/20 text-[#3d691c] group-hover:bg-[#70B33F]/30"
                      )}
                    >
                      {pillar.number}
                    </span>
                    <h3 className="font-semibold text-sm sm:text-[15px] text-[#1C130C] group-hover:text-[#70B33F] transition-colors">
                      {pillar.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-2.5 text-xs sm:text-[13px] text-[#1C130C]/65 leading-relaxed">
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

export default TrustSection;
