"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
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
    headline: "Manage your cases and upcoming hearings.",
    description:
      "View every case, its next hearing date, latest court order and important updates in one place. Keep your case information organized and accessible.",
    highlights: [
      "Track cases, clients, advocates and case stages.",
      "Manage hearing schedules with reminders.",
      "Keep court orders, filings and notes together.",
    ],
    dashboardComponent: CaseManagementDashboard,
  },
  {
    id: "home-papers",
    categoryLabel: "AI · PAPERS & TRANSLATION",
    headline: "Upload a document. Get an English translation.",
    description:
      "LegalX uses OCR technology to read scanned papers, extract their text and translate regional-language legal documents into English. Making even handwritten and difficult-to-read documents easier to understand.",
    highlights: [
      "Works with scanned papers, photographs and photocopies.",
      "Translates Kannada, Hindi and other regional languages into English.",
      "Extracts searchable text from uploaded documents.",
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
    headline: "Dedicated Client Portal",
    description:
      "Give every client a dedicated space to access case updates, view and download shared documents, track hearing dates, and communicate directly with their advocate.",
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
              "lg:col-span-5 text-left order-1",
              isEven ? "lg:order-1" : "lg:order-2"
            )}
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] block mb-3">
                {feature.categoryLabel}
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal leading-[1.12] tracking-tight text-[#111820]">
                {feature.headline}
              </h2>

              <p className="mt-6 text-sm sm:text-[15.5px] text-[#657078] leading-relaxed font-normal">
                {feature.description}
              </p>
            </div>

            {/* Three Feature Highlights */}
            <div className="mt-3 space-y-2.5">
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

            {/* Action Button */}
            <div className="mt-4 flex items-center">
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center gap-2 h-11 bg-[#17324D] hover:bg-[#10263B] text-white text-sm font-medium px-6 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap group"
              >
                <span>Start free</span>
                <ArrowRight className="size-4 text-white shrink-0 transition-transform group-hover:translate-x-0.5" />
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
        className="text-center max-w-3xl mx-auto px-6 pb-12 sm:pb-14"
      >
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] mb-3">
          What you get
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-tight text-[#111820]">
          Your whole day, in one app.
        </h2>
        <p className="mt-6 text-base sm:text-lg text-[#657078] leading-relaxed">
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
            {/* Pillar 1: Access based on your role */}
            <div className="p-6 sm:p-7 flex flex-col justify-start space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["Head", "Associate", "Junior / Intern"] as const).map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center justify-center px-2.5 py-1 rounded-full border border-[#D8DDD9] bg-white text-[10.5px] font-medium text-[#111820]/80 shadow-xs whitespace-nowrap cursor-default"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                  Access based on your role.
                </h3>
                <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                  Control who can view, manage and access cases, documents and client information across your firm.
                </p>
              </div>
            </div>

            {/* Pillar 2: Never miss an upcoming hearing */}
            <div className="p-6 sm:p-7 flex flex-col justify-start space-y-3">
              <div className="flex items-center">
                <div className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 text-[11px] font-medium text-[#111820]/80 shadow-xs cursor-default">
                  <Bell className="size-3.5 text-[#B48652] shrink-0" aria-hidden="true" />
                  <span className="truncate">Tomorrow · Court Hall 4 · 10:30 AM</span>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                  Never miss an upcoming hearing.
                </h3>
                <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                  Get timely reminders for upcoming hearings, important dates and case deadlines so your team stays prepared.
                </p>
              </div>
            </div>

            {/* Pillar 3: Keep all your schedules in sync */}
            <div className="p-6 sm:p-7 flex flex-col justify-start space-y-3">
              <div className="flex items-center">
                <div className="flex h-8 items-center gap-1.5 rounded-[6px] border border-[#D8DDD9] bg-white px-2 text-[10.5px] font-medium text-[#111820]/80 shadow-xs max-w-full cursor-default">
                  <CalendarDays className="size-3.5 text-[#B48652] shrink-0" aria-hidden="true" />
                  <span className="truncate">LegalX Scheduler · Google Calendar</span>
                  <span className="bg-stone-100 text-stone-600 text-[9.5px] px-1.5 py-0.5 rounded font-mono shrink-0">
                    Synced
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                  Keep all your schedules in sync.
                </h3>
                <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                  Manage court hearings, client meetings and video calls through LegalX Scheduler. Sync with Google Calendar and Outlook to keep every appointment organized.
                </p>
              </div>
            </div>

            {/* Pillar 4: Every action has a record */}
            <div className="p-6 sm:p-7 flex flex-col justify-start space-y-3">
              <div className="rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 py-2 text-[10.5px] text-[#111820]/80 shadow-xs cursor-default space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#111820] truncate">
                    Document downloaded
                  </span>
                  <span className="text-[10px] text-emerald-700 font-medium shrink-0 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Recorded
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#657078] truncate">
                    Maya Sharma · Case #1024
                  </span>
                  <span className="text-[9.5px] text-stone-400 tabular-nums shrink-0">
                    Today, 10:42 AM
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                  Every action has a record.
                </h3>
                <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                  Track document access, uploads, downloads, permission changes and important activity across your firm.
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
