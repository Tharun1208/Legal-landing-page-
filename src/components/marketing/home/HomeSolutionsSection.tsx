"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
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
  proofTitle: string;
  proofBadge: string;
  proofItems: { label: string; value: string; status?: "success" | "warning" | "neutral" }[];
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
    proofTitle: "Chamber Operations Summary",
    proofBadge: "Real-time",
    proofItems: [
      { label: "Active matters", value: "124" },
      { label: "Critical deadlines", value: "08", status: "warning" },
      { label: "Hearings this week", value: "32" },
      { label: "Matters at risk", value: "00", status: "success" },
      { label: "Advocates & team", value: "28 active" },
    ],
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
    proofTitle: "Matter Docket: Aarav v. State",
    proofBadge: "Court Hall 4",
    proofItems: [
      { label: "Next hearing", value: "Tomorrow Â· 10:30 AM" },
      { label: "Bench", value: "High Court of Delhi Â· Division Bench II" },
      { label: "Current action", value: "Prepare rejoinder arguments", status: "warning" },
      { label: "Client notified", value: "Verified at 09:15 AM", status: "success" },
    ],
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
    proofTitle: "Associate Desk Queue",
    proofBadge: "3 pending today",
    proofItems: [
      { label: "Draft rejoinder", value: "Arb. 412/2026 Â· Due 2:00 PM", status: "warning" },
      { label: "Court index", value: "Annexures A through G verified", status: "success" },
      { label: "Cause list check", value: "Item #14 called on stage 2" },
      { label: "Precedent notes", value: "Added to matter archive" },
    ],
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
    proofTitle: "Client Portal Preview",
    proofBadge: "Enterprise View",
    proofItems: [
      { label: "Matter reference", value: "Arb. Petition 88/2026" },
      { label: "Next court date", value: "April 18, 2026" },
      { label: "Current stage", value: "Evidence & Cross-examination" },
      { label: "Latest order", value: "Certified copy uploaded", status: "success" },
    ],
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
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#1c130c] border-b border-stone-200 font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a6a35]">
            Tailored Role Lenses
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1c130c]">
            Built for the way your firm works.
          </h2>

          <p className="text-sm sm:text-base text-[#1c130c]/70 leading-relaxed max-w-2xl mx-auto">
            Give every person the right context without making them learn a different system. One connected matter viewed through four tailored role lenses.
          </p>

          {/* 4 Tabs with 5-Second Automatic Rotation & Animated Progress */}
          <div className="inline-flex items-center gap-1.5 p-1.5 bg-[#FAF9F7] border border-stone-200 rounded-full flex-wrap justify-center mt-6 shadow-xs relative">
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
                      : "text-[#1c130c]/70 hover:text-[#1c130c] hover:bg-stone-200/60"
                  }`}
                >
                  {/* Sliding active pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeHomeSolutionsTab"
                      className="absolute inset-0 bg-[#1c130c] rounded-full z-0"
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
                      className="absolute bottom-0 left-0 h-[2px] bg-[#9a6a35] z-10"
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
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF9F7] border border-stone-200/90 rounded-xl p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
          >
            {/* Left Column: Role Details with TextReveal on Headline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-semibold uppercase tracking-wider text-[#9a6a35]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9a6a35]" />
                <span>{selectedRole.roleTitle}</span>
              </div>

              {/* Prestige UI TextReveal applied directly to the Card Headline */}
              <TextReveal
                key={selectedRole.headline}
                as="h3"
                text={selectedRole.headline}
                className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#1c130c]"
              />

              <p className="text-sm sm:text-base text-[#1c130c]/75 leading-relaxed max-w-xl">
                {selectedRole.description}
              </p>

              {/* Checklist of highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedRole.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#1c130c]/85 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#9a6a35] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1c130c] hover:text-[#9a6a35] transition-colors group"
                >
                  <span>See complete role workflow</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: Live Data Proof Mockup */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <span className="font-serif text-sm font-semibold text-[#1c130c]">
                    {selectedRole.proofTitle}
                  </span>
                  <span className="px-2 py-0.5 bg-stone-100 text-[#9a6a35] rounded-full text-[10px] font-semibold tracking-wide uppercase">
                    {selectedRole.proofBadge}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {selectedRole.proofItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 px-3 rounded bg-[#FAF9F7] border border-stone-100"
                    >
                      <span className="text-stone-600">{item.label}</span>
                      <span
                        className={`font-semibold ${
                          item.status === "warning"
                            ? "text-amber-700"
                            : item.status === "success"
                            ? "text-emerald-700"
                            : "text-[#1c130c]"
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-stone-500 border-t border-stone-100">
                  <span>Matter: Arb. No. 412 / 2026</span>
                  <span className="text-emerald-700 flex items-center gap-1 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    eCourts Synced
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default HomeSolutionsSection;
