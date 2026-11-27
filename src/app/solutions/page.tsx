"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { FeaturesTabs } from "@/components/prestigeui/features-tabs";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface RoleTab {
  id: string;
  tabLabel: string;
  roleBadge: string;
  title: string;
  description: string;
  points: string[];
  windowTitle: string;
  windowTag: string;
  tagDotColor: string;
  imageSrc: string;
  imageAlt: string;
}

const ROLES: RoleTab[] = [
  {
    id: "partner",
    tabLabel: "MANAGING PARTNERS",
    roleBadge: "Role 01 / Managing Partners",
    title: "See the firm without chasing updates.",
    description:
      "Gain complete visibility across active litigation, transactional files, critical deadlines, lawyer workload balance, and client engagement health in one clear executive view.",
    points: [
      "Firm-wide matter overview across all practice areas",
      "Critical court limitation and filing deadlines tracker",
      "Workload distribution to prevent advocate burnout",
      "Matter risk alerts and high-stakes case monitoring",
      "Multi-role user and security permission administration",
    ],
    windowTitle: "Zobay Legal · Managing Partner Dashboard",
    windowTag: "Executive View",
    tagDotColor: "bg-emerald-500",
    imageSrc: "/images/landing/for-law-firms-dashboard.jpg",
    imageAlt: "Managing Partner Executive Dashboard - Practice Oversight & Firm Metrics",
  },
  {
    id: "advocate",
    tabLabel: "ADVOCATES & COUNSEL",
    roleBadge: "Role 02 / Advocates & Lead Counsel",
    title: "Keep the matter moving.",
    description:
      "Focus on courtroom advocacy, precedent strategy, and client advisory without losing hours searching through scattered attachments or message threads.",
    points: [
      "Centralized matter workspace with instant file retrieval",
      "Court hearing preparation checklists and cause list alerts",
      "Integrated legal research notes and indexed case law",
      "Direct team chat and verified client communication updates",
    ],
    windowTitle: "Zobay Legal · High Court Hearing Docket",
    windowTag: "Live Cause List",
    tagDotColor: "bg-emerald-500",
    imageSrc: "/images/platform/hearings-preview.jpg",
    imageAlt: "Advocate & Counsel Hearing Docket - High Court Cause List & Milestone Preparation",
  },
  {
    id: "associate",
    tabLabel: "ASSOCIATES & INTERNS",
    roleBadge: "Role 03 / Associates & Interns",
    title: "Know exactly what is assigned.",
    description:
      "Provide junior advocates, researchers, and interns with clear matter-scoped tasks, deadline visibility, and supervisor guidance without granting access to confidential firm billing or partner records.",
    points: [
      "Role-scoped access: research, draft filings, and task checklists",
      "Integrated AI document reading and OCR entity extraction",
      "Precedent indexing and supervisor review workflows",
      "Clear procedural deadlines preventing registry rejections",
    ],
    windowTitle: "Zobay Legal · Case Law Research & OCR",
    windowTag: "High Court Synthesis",
    tagDotColor: "bg-blue-500",
    imageSrc: "/images/platform/documents-preview.jpg",
    imageAlt: "Associate Legal Research & Document Management - OCR Extraction & Filing Workspace",
  },
  {
    id: "client",
    tabLabel: "CLIENTS & LITIGANTS",
    roleBadge: "Role 04 / Clients & Litigants",
    title: "Give clients visibility, not complexity.",
    description:
      "Reduce anxious phone calls and repetitive status emails. Grant clients a calm, authenticated portal showing only their active matters, next hearings, and authorized documents.",
    points: [
      "Dedicated, four-tab clean portal: Matters, Hearings, Documents, Messages",
      "Real-time visibility into next court dates and counsel status notes",
      "Secure download of approved pleadings and interim court orders",
      "Direct privileged communication without WhatsApp leakage",
    ],
    windowTitle: "Zobay Legal · Client Portal Workspace",
    windowTag: "Privileged Counsel View",
    tagDotColor: "bg-emerald-500",
    imageSrc: "/images/landing/for-in-house-portal.jpg",
    imageAlt: "Client Portal & Litigant Workspace - Case Milestones, Hearing Dates & Secure Orders",
  },
];

export default function SolutionsPage() {
  const [activeRoleId, setActiveRoleId] = useState<string>("partner");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (ROLES.some((r) => r.id === hash)) {
        setActiveRoleId(hash);
      }
    }
  }, []);

  const activeRole = ROLES.find((r) => r.id === activeRoleId) || ROLES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1C130C] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Solutions Hero & Interactive Role Line Switching Section */}
        <section className="py-16 sm:py-20 lg:py-24 border-b border-[#1C130C]/10 bg-white">
          <Container>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5 mb-12 sm:mb-16"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6A35]">
                Solutions / Built for Indian Law Firms
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-[#1C130C]">
                Built for the way your firm works.
              </h1>
              <p className="text-base sm:text-lg text-[#1C130C]/75 leading-relaxed max-w-2xl mx-auto">
                Give every person the right context without making them learn a different system. One matter viewed through four tailored role lenses.
              </p>
            </motion.div>

            {/* ── Top Line Switching Tabs Bar (Exact match to FeaturesTabs) ── */}
            <div className="relative mb-10 sm:mb-14">
              <div className="relative w-full border-t border-slate-200">
                <div className="grid grid-cols-2 sm:grid-cols-4">
                  {ROLES.map((role) => {
                    const isActive = role.id === activeRoleId;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setActiveRoleId(role.id)}
                        className="group relative pt-4 pb-3 text-center focus:outline-none cursor-pointer"
                      >
                        {isActive && (
                          <motion.div
                            layoutId="solutions-role-tracker"
                            className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-slate-900 z-10 flex items-center justify-center"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          >
                            <span className="relative flex size-2.5 items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-40" />
                              <span className="relative inline-flex size-2 rounded-full bg-slate-900 border-2 border-white shadow-xs" />
                            </span>
                          </motion.div>
                        )}

                        <motion.span
                          whileHover={{ scale: 1.02 }}
                          className={cn(
                            "block text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200",
                            isActive
                              ? "text-slate-900 font-bold"
                              : "text-slate-400 group-hover:text-slate-700"
                          )}
                        >
                          {role.tabLabel}
                        </motion.span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── 2-Column Content Display with AnimatePresence Line Transition ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: framerEase }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Heading, Narrative, Bullets, CTAs */}
                <div className="lg:col-span-5 space-y-5 text-left">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6A35]">
                    {activeRole.roleBadge}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1C130C] leading-tight">
                    {activeRole.title}
                  </h2>
                  <p className="text-[#1C130C]/70 text-sm sm:text-base leading-relaxed">
                    {activeRole.description}
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#1C130C]/85 pt-1">
                    {activeRole.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9A6A35] mt-2 shrink-0" />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      href="/auth/signup"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1B38] text-white text-xs sm:text-sm font-medium hover:bg-[#1a2d54] transition-all shadow-sm group cursor-pointer"
                    >
                      <span>Start free workspace</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-slate-300 text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-100 transition-colors"
                    >
                      Request a demo
                    </Link>
                  </div>
                </div>

                {/* Right Column: Exact #B8D3E5 Canvas and Window Chrome */}
                <div className="lg:col-span-7">
                  <div className="relative w-full rounded-2xl bg-[#B8D3E5] p-3.5 sm:p-5 select-none shadow-sm overflow-hidden flex items-center justify-center">
                    <div className="relative w-full rounded-xl bg-white border border-slate-200/90 shadow-lg overflow-hidden text-left flex flex-col group">
                      {/* Window Top Bar Chrome */}
                      <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2 sm:py-2.5 bg-white text-xs shrink-0">
                        <div className="flex items-center gap-2">
                          <span className={cn("size-2 rounded-full animate-pulse", activeRole.tagDotColor)} />
                          <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
                            {activeRole.windowTitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {activeRole.windowTag}
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                        <img
                          src={activeRole.imageSrc}
                          alt={activeRole.imageAlt}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Container>
        </section>

        {/* 2. Indian Law Firm Workflows with Prestige FeaturesTabs ("Local court context. Clear product experience.") */}
        <FeaturesTabs />

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
