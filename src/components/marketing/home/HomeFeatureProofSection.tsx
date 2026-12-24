"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, Bell, CalendarDays } from "lucide-react";
import { cn } from "@/utils/cn";
import {
  DASHBOARD_CONTAINER,
  CaseManagementDashboard,
  DocumentOcrDashboard,
  LegalIntelligenceDashboard,
  CommunicationDashboard,
} from "../features/LegalXFeaturesShowcase";

const framerEase = [0.22, 1, 0.36, 1] as const;

const ROLE_DESCRIPTIONS: Record<"Partner" | "Associate" | "Clerk", string> = {
  Partner: "Full visibility across all firm cases, billing, client portals, and team permissions.",
  Associate: "Access to assigned cases, hearing prep, document drafts, and case notes.",
  Clerk: "Cause lists, filing deadlines, and court hall schedules without sensitive client data.",
};

interface CoreFeatureItem {
  id: string;
  categoryLabel: string;
  headline: string;
  description: string;
  highlights: string[];
  dashboardComponent: React.ComponentType;
}

const CORE_FEATURES: CoreFeatureItem[] = [
  {
    id: "home-cases",
    categoryLabel: "CASES & HEARINGS",
    headline: "Today's hearings, ready before you leave home.",
    description:
      "Every case, its next date and its last order in one list. Your day is on the screen before you reach court.",
    highlights: [
      "Every case with its client, advocate and stage.",
      "A calendar of every hearing, with reminders.",
      "Orders and notes kept inside the case.",
    ],
    dashboardComponent: CaseManagementDashboard,
  },
  {
    id: "home-papers",
    categoryLabel: "AI · PAPERS & TRANSLATION",
    headline: "Upload a scan. Read it in English.",
    description:
      "Scanned petitions, old orders and handwritten Kannada records become searchable text. AI reads and translates them, and files them in the right case.",
    highlights: [
      "Works on photos and scans, even poor photocopies.",
      "Kannada, Hindi and other languages into English.",
      "Search inside every page of every paper.",
    ],
    dashboardComponent: DocumentOcrDashboard,
  },
  {
    id: "home-live",
    categoryLabel: "AI · LIVE COURT UPDATES",
    headline: "Know the moment your case moves.",
    description:
      "Type a CNR number and AI brings in the live status, new orders and next dates from eCourts. No more refreshing court websites.",
    highlights: [
      "Live status and proceedings for any case.",
      "New orders and judgments land inside your case.",
      "Get told when your case is listed.",
    ],
    dashboardComponent: LegalIntelligenceDashboard,
  },
  {
    id: "home-portal",
    categoryLabel: "CLIENT PORTAL",
    headline: "Client portal access built in.",
    description:
      "Your client logs in to the same app and sees only what you share: next dates, orders and files. You chat inside the case, in one place.",
    highlights: [
      "Invite clients from inside the case.",
      "Chat and share documents securely.",
      "One login for you and your client.",
    ],
    dashboardComponent: CommunicationDashboard,
  },
];

interface StackedFeatureCardProps {
  feature: CoreFeatureItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isDesktop: boolean;
}

function StackedFeatureCard({
  feature,
  index,
  total,
  progress,
  isDesktop,
}: StackedFeatureCardProps) {
  const DashboardComponent = feature.dashboardComponent;
  const isEven = index % 2 === 0;

  // Target scale shrinks progressively for older cards underneath the stack
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  return (
    <div
      id={feature.id}
      className="lg:sticky scroll-mt-24 mb-8 sm:mb-12 lg:mb-20 last:mb-0"
      style={
        isDesktop
          ? {
              top: `calc(92px + ${index * 16}px)`,
              zIndex: index + 1,
            }
          : undefined
      }
    >
      <motion.div
        style={{
          scale: isDesktop ? scale : 1,
          transformOrigin: "top center",
        }}
        className={cn(
          "rounded-2xl sm:rounded-3xl border border-[#D8DDD9] shadow-[0_14px_40px_-14px_rgba(17,24,32,0.12)] p-6 sm:p-8 lg:p-12 transition-colors",
          isEven ? "bg-white" : "bg-[#FAF9F6]"
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Column */}
          <div
            className={cn(
              "lg:col-span-5 space-y-5 text-left order-1",
              isEven ? "lg:order-1" : "lg:order-2"
            )}
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] block">
                {feature.categoryLabel}
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal leading-[1.12] tracking-tight text-[#111820]">
                {feature.headline}
              </h2>

              <p className="text-sm sm:text-[15.5px] text-[#657078] leading-relaxed font-normal">
                {feature.description}
              </p>
            </div>

            {/* Three Feature Highlights */}
            <div className="space-y-2.5 pt-1">
              {feature.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-[13.5px] text-slate-800"
                >
                  <span className="size-2 rounded-full bg-[#B48652] shrink-0 mt-1.5" />
                  <span className="leading-snug">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto sm:min-w-[156px] h-10 bg-[#17324D] hover:bg-[#102438] text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 rounded-lg shadow-2xs transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Start free</span>
                <ArrowRight className="size-3.5 text-white shrink-0" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto sm:min-w-[156px] h-10 border border-[#D8DDD9] hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold px-3 sm:px-5 rounded-lg transition-all cursor-pointer whitespace-nowrap"
              >
                <span>See all features</span>
              </Link>
            </div>
          </div>

          {/* Dashboard Card Column */}
          <div
            className={cn(
              "lg:col-span-7 relative group order-2",
              isEven ? "lg:order-2" : "lg:order-1"
            )}
          >
            <div className={DASHBOARD_CONTAINER}>
              <DashboardComponent />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function HomeFeatureProofSection() {
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const [activeRole, setActiveRole] = useState<"Partner" | "Associate" | "Clerk">("Partner");
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-[#F6F5F0] pt-20 lg:pt-24 pb-16 lg:pb-24 border-b border-[#D8DDD9] font-sans">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: framerEase }}
          className="text-center max-w-3xl mx-auto px-6 pb-12 sm:pb-14 space-y-3"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            What you get
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-tight text-[#111820]">
            Your whole day, in one app.
          </h2>
          <p className="text-base sm:text-lg text-[#657078] leading-relaxed">
            Cases, hearings, papers and clients together. Start free, and add AI and your clients when you are ready.
          </p>
        </motion.div>

        <div
          id="core-features"
          ref={stackContainerRef}
          className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 relative pb-8"
        >
          {CORE_FEATURES.map((feature, index) => (
            <StackedFeatureCard
              key={feature.id}
              feature={feature}
              index={index}
              total={CORE_FEATURES.length}
              progress={scrollYProgress}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      {/* 4-Pillar Feature Strip */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 lg:mt-12">
          <div className="overflow-hidden rounded-lg border border-[#D8DDD9] bg-white shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8DDD9] bg-[#F6F5F0]/60">
              {/* Pillar 1: Access for each person */}
              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="flex h-8 items-center">
                  <div className="flex h-8 items-center overflow-hidden rounded-[6px] border border-[#D8DDD9] bg-white p-0.5 text-[11px] font-medium shadow-xs relative">
                    {(["Partner", "Associate", "Clerk"] as const).map((role) => {
                      const isActive = activeRole === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setActiveRole(role)}
                          className={cn(
                            "relative z-10 h-full min-h-0 inline-flex items-center justify-center px-2.5 rounded-[4px] transition-colors cursor-pointer",
                            isActive
                              ? "text-white font-semibold"
                              : "text-[#111820]/60 hover:text-[#111820]"
                          )}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="home-pillar-role-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                              className="absolute inset-0 bg-[#17324D] rounded-[4px]"
                            />
                          )}
                          <span className="relative z-20">{role}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Access for each person
                  </h3>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeRole}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: framerEase }}
                      className="mt-1.5 text-xs text-[#657078] leading-relaxed"
                    >
                      {ROLE_DESCRIPTIONS[activeRole]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Pillar 2: Reminders for every hearing */}
              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="flex h-8 items-center">
                  <div className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 text-[11px] font-medium text-[#111820]/80 shadow-xs cursor-default">
                    <Bell className="size-3.5 text-[#B48652]" aria-hidden="true" />
                    <span>Tomorrow · Hall 4 · 10:30 AM</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Reminders for every hearing
                  </h3>
                  <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                    A nudge the day before, so nobody is caught out.
                  </p>
                </div>
              </div>

              {/* Pillar 3: Works with your calendar */}
              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="flex h-8 items-center">
                  <div className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 text-[11px] font-medium text-[#111820]/80 shadow-xs cursor-default">
                    <CalendarDays className="size-3.5 text-[#B48652]" aria-hidden="true" />
                    <span>Google · Outlook</span>
                    <span className="bg-stone-100 text-stone-600 text-[10px] px-1.5 py-0.5 rounded font-mono">
                      Synced
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Scheduler for hearing follow-ups.
                  </h3>
                  <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                    Your hearings show up in Google and Outlook calendars too.
                  </p>
                </div>
              </div>

              {/* Pillar 4: Every view is recorded */}
              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="flex h-8 items-center">
                  <div className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2 text-[11px] text-[#111820]/80 shadow-xs max-w-full truncate cursor-default">
                    <div className="relative inline-flex">
                      <div className="inline-grid shrink-0 place-items-center font-medium tracking-tight select-none shadow-xs bg-[#111820]/10 text-[#111820] size-5 rounded text-[8px]">
                        MS
                      </div>
                    </div>
                    <span className="truncate">
                      <strong className="font-semibold text-[#111820]">Maya</strong> logged Vakalatnama
                    </span>
                    <span className="text-[10px] text-stone-400 tabular-nums ml-auto shrink-0 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      2m
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Every view is recorded
                  </h3>
                  <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                    See who opened or downloaded which paper, and when.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#B48652] transition-colors group"
            >
              <span>See every feature</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
    </section>
  );
}

export default HomeFeatureProofSection;
