"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TextReveal } from "@/components/prestigeui/text-reveal";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface RoleData {
  id: string;
  tabLabel: string;
  roleTitle: string;
  headline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const ROLES: RoleData[] = [
  {
    id: "partner",
    tabLabel: "Managing Partners",
    roleTitle: "For Managing Partners",
    headline: "See the firm without chasing updates.",
    description:
      "Maintain a single birdâ€™s-eye view across active litigation and advisory matters, high-stakes limitation deadlines, and associate capacity without needing another status meeting.",
    highlights: [
      "Firm-wide matter status overview",
      "Critical limitation period tracking",
      "Workload & associate distribution",
      "Confidential matter isolation & audit log",
    ],
    image: "/images/role-partner.jpg",
    imageAlt: "Managing partner reviewing firm-wide matter overview on a tablet",
  },
  {
    id: "counsel",
    tabLabel: "Advocates & Counsel",
    roleTitle: "For Advocates & Lead Counsel",
    headline: "Keep the matter moving.",
    description:
      "Everything needed for your next court appearance is indexed under the matter: daily cause list listings, tagged evidence, precedents, and immediate client updates.",
    highlights: [
      "Connected matter docket & timeline",
      "Automated eCourts listing sync",
      "Bilingual OCR-indexed evidence search",
      "Direct client status broadcast",
    ],
    image: "/images/role-counsel.jpg",
    imageAlt: "Lead advocate reviewing case dockets and court schedule in chambers",
  },
  {
    id: "associate",
    tabLabel: "Associates & Interns",
    roleTitle: "For Associates & Interns",
    headline: "Know what needs attention next.",
    description:
      "Replace lost WhatsApp threads and ambiguous notes with prioritized task queues, shared legal research briefs, and clear court filing deadlines.",
    highlights: [
      "Priority task queues with due dates",
      "Document drafting & version logs",
      "Court hall listing checklists",
      "Shared legal research folders",
    ],
    image: "/images/role-associate.jpg",
    imageAlt: "Legal associate working on prioritized research briefs and task queues",
  },
  {
    id: "client",
    tabLabel: "Clients & In-House",
    roleTitle: "For Clients & Litigants",
    headline: "Clear status without the phone calls.",
    description:
      "A dedicated, professional Client Portal giving business leaders and litigants transparent progress, court orders, and hearing datesâ€”without exposing confidential internal drafts.",
    highlights: [
      "Dedicated client portal view",
      "Automated hearing & order notices",
      "Direct document exchange",
      "Privilege & draft protection",
    ],
    image: "/images/role-client.jpg",
    imageAlt: "In-house counsel reviewing matter progress on the client portal",
  },
];

export function HomeSolutionsSection() {
  const [activeTab, setActiveTab] = useState<string>("partner");
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const selectedRole = ROLES.find((r) => r.id === activeTab) || ROLES[0];

  // Automatic tab rotation every 5 seconds (5000ms)
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setActiveTab((prev) => {
        const currentIndex = ROLES.findIndex((r) => r.id === prev);
        const nextIndex = (currentIndex + 1) % ROLES.length;
        return ROLES[nextIndex].id;
      });
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, activeTab]);

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (timerRef.current) clearInterval(timerRef.current);
    // Pause auto-rotation on manual user interaction
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] text-[#111820] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-14"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            Tailored Role Lenses
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
            Built for the way your firm works.
          </h2>

          <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Give every person the right context without making them learn a different system. One connected matter viewed through four tailored role lenses.
          </p>

          {/* 4 Tabs with 5-Second Automatic Rotation & Animated Progress */}
          <div className="inline-flex items-center gap-1 p-1.5 bg-white border border-[#D8DDD9] rounded-full flex-nowrap overflow-x-auto max-w-full whitespace-nowrap mt-6 shadow-xs relative">
            {ROLES.map((role) => {
              const isActive = activeTab === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleTabClick(role.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? "text-white shadow-xs font-semibold"
                      : "text-[#657078] hover:text-[#111820] hover:bg-[#F6F5F0]"
                  }`}
                >
                  {/* Sliding active pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeHomeSolutionsTab"
                      className="absolute inset-0 bg-[#17324D] rounded-full z-0"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}

                  {/* 5-second countdown progress indicator */}
                  {isActive && !isPaused && (
                    <motion.div
                      key={`progress-${activeTab}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-[2px] bg-[#B48652] z-10"
                    />
                  )}

                  <span className="relative z-10">{role.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dynamic Role Showcase Card with Smooth Tab Cross-Fade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRole.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: framerEase }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#D8DDD9] rounded-lg p-8 sm:p-12 shadow-sm"
          >
            {/* Left Column: Role Details with TextReveal on Headline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                <span>{selectedRole.roleTitle}</span>
              </div>

              {/* Prestige UI TextReveal applied directly to the Card Headline */}
              <TextReveal
                key={selectedRole.headline}
                as="h3"
                text={selectedRole.headline}
                className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#111820]"
              />

              <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl">
                {selectedRole.description}
              </p>

              {/* Checklist of highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedRole.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#111820] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#B48652] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#111820] hover:text-[#B48652] transition-colors group"
                >
                  <span>See complete role workflow</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: Role Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#D8DDD9] bg-[#F6F5F0] shadow-xs">
                <Image
                  src={selectedRole.image}
                  alt={selectedRole.imageAlt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default HomeSolutionsSection;
