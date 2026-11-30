"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { TestimonialsFilm } from "@/components/prestigeui/testimonials-film";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface RoleTab {
  id: string;
  tabLabel: string;
  roleBadge: string;
  title: string;
  description: string;
  points: string[];
  imageSrc: string;
  imageAlt: string;
  captionTitle: string;
  captionLocation: string;
}

const ROLES: RoleTab[] = [
  {
    id: "partner",
    tabLabel: "MANAGING PARTNERS",
    roleBadge: "Managing Partners",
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
    imageSrc: "/images/solutions/lawyers_client.jpg",
    imageAlt: "Indian Law Firm Managing Partners in Chamber Strategy Meeting",
    captionTitle: "Chamber Leadership & Partner Governance",
    captionLocation: "Executive Caseload & High-Stakes Matter Monitoring",
  },
  {
    id: "advocate",
    tabLabel: "ADVOCATES & COUNSEL",
    roleBadge: "Advocates & Lead Counsel",
    title: "Keep the matter moving.",
    description:
      "Focus on courtroom advocacy, precedent strategy, and client advisory without losing hours searching through scattered attachments or message threads.",
    points: [
      "Centralized matter workspace with instant file retrieval",
      "Court hearing preparation checklists and cause list alerts",
      "Integrated legal research notes and indexed case law",
      "Direct team chat and verified client communication updates",
    ],
    imageSrc: "/images/solutions/role_advocate.jpg",
    imageAlt: "Indian Advocate in Black Coat with High Court Case Petition File",
    captionTitle: "Senior Advocate Chamber · High Court Practice",
    captionLocation: "Courtroom Advocacy & Oral Argument Dossiers",
  },
  {
    id: "associate",
    tabLabel: "ASSOCIATES & INTERNS",
    roleBadge: "Associates & Interns",
    title: "Know exactly what is assigned.",
    description:
      "Provide junior advocates, researchers, and interns with clear matter-scoped tasks, deadline visibility, and supervisor guidance without granting access to confidential firm billing or partner records.",
    points: [
      "Role-scoped access: research, draft filings, and task checklists",
      "Integrated AI document reading and OCR entity extraction",
      "Precedent indexing and supervisor review workflows",
      "Clear procedural deadlines preventing registry rejections",
    ],
    imageSrc: "/images/solutions/role_associate.jpg",
    imageAlt: "Legal Associates Reviewing Indian Pleadings and Agreements at Chamber Desk",
    captionTitle: "Chamber Drafting & Case Research Desk",
    captionLocation: "Statutory Limitation, Precedent Research & Evidence Indexing",
  },
  {
    id: "client",
    tabLabel: "CLIENTS & LITIGANTS",
    roleBadge: "Clients & Litigants",
    title: "Give clients visibility, not complexity.",
    description:
      "Reduce anxious phone calls and repetitive status emails. Grant clients a calm, authenticated portal showing only their active matters, next hearings, and authorized documents.",
    points: [
      "Dedicated, four-tab clean portal: Matters, Hearings, Documents, Messages",
      "Real-time visibility into next court dates and counsel status notes",
      "Secure download of approved pleadings and interim court orders",
      "Direct privileged communication without WhatsApp leakage",
    ],
    imageSrc: "/images/solutions/role_client.jpg",
    imageAlt: "Lawyer and Corporate Litigant Consultation in Legal Chamber with Scales of Justice",
    captionTitle: "Corporate Litigant Advisory Consultation",
    captionLocation: "Real-Time Hearing Dates & Privileged Case Communications",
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
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Solutions Hero & Interactive Role Line Switching Section */}
        <section
          className="relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#D8DDD9]"
          style={{
            backgroundImage: "url('/images/solutions-hero-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/45 pointer-events-none" aria-hidden="true" />
          <Container className="relative z-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5 mb-12 sm:mb-16"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Solutions / Built for Indian Law Firms
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-white">
                Built for the way your firm works.
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
                Give every person the right context without making them learn a different system. One matter viewed through four tailored role lenses.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* 1.5 Interactive Role Line Switching Section */}
        <section className="py-16 sm:py-20 border-b border-[#D8DDD9] bg-white">
          <Container>
            {/* ── Top Line Switching Tabs Bar ── */}
            <div className="relative mb-10 sm:mb-14">
              <div className="relative w-full border-t border-[#D8DDD9]">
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
                            className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-[#17324D] z-10 flex items-center justify-center"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          >
                            <span className="relative flex size-2.5 items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B48652] opacity-40" />
                              <span className="relative inline-flex size-2 rounded-full bg-[#17324D] border-2 border-white shadow-xs" />
                            </span>
                          </motion.div>
                        )}

                        <motion.span
                          whileHover={{ scale: 1.02 }}
                          className={cn(
                            "block text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200",
                            isActive
                              ? "text-[#17324D] font-bold"
                              : "text-[#657078] group-hover:text-[#111820]"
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
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                    {activeRole.roleBadge}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#111820] leading-tight">
                    {activeRole.title}
                  </h2>
                  <p className="text-[#657078] text-sm sm:text-base leading-relaxed">
                    {activeRole.description}
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#111820] pt-1">
                    {activeRole.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B48652] mt-2 shrink-0" />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      href="/auth/signup"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#17324D] text-white text-xs sm:text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm group cursor-pointer"
                    >
                      <span>Start free workspace</span>
                      <ArrowRight className="size-3.5 text-white transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-[#111820] text-[#111820] hover:bg-[#E8EFF3] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      Request a demo
                    </Link>
                  </div>
                </div>

                {/* Right Column: Authentic Indian Legal Photography (Topic-Linked & Non-AI) */}
                <div className="lg:col-span-7">
                  <div className="group relative rounded-2xl overflow-hidden border border-[#D8DDD9] bg-white shadow-xl">
                    <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={activeRole.imageSrc}
                        alt={activeRole.imageAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Editorial scrim for caption clarity */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111820]/85 via-transparent to-black/10" />

                      {/* Editorial Topic & Indian Context Overlay */}
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white flex items-center justify-between">
                        <div>
                          <p className="font-serif text-base sm:text-lg font-medium text-white drop-shadow-sm">
                            {activeRole.captionTitle}
                          </p>
                          <p className="text-[11px] sm:text-xs text-white/80 font-mono mt-0.5 drop-shadow-xs">
                            {activeRole.captionLocation}
                          </p>
                        </div>
                        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-mono text-white/90">
                          Authentic Indian Legal Practice
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Container>
        </section>

        {/* Testimonials Film Section (Authentic Indian legal photography & chambers) */}
        <TestimonialsFilm />

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
