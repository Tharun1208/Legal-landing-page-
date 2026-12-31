"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, Building2, FolderPlus, Users2, ArrowRight } from "lucide-react";
import { FeaturesSteps, type FeaturesStepsItem } from "@/components/prestigeui/features-steps";

const framerEase = [0.22, 1, 0.36, 1] as const;

const STEPS: FeaturesStepsItem[] = [
  {
    id: "account",
    icon: UserPlus,
    title: "Create your account",
    description: "Start free in under 60 seconds with your chamber or firm email. No credit card required.",
    features: ["Instant chamber setup", "Free 14-day trial on all plans"],
    time: "About 1 minute",
  },
  {
    id: "firm",
    icon: Building2,
    title: "Set up your firm",
    description: "Configure your practice areas, High Court & District Court jurisdictions, and case naming codes.",
    features: ["Court jurisdictions", "Custom chamber taxonomy"],
    time: "About 2 minutes",
  },
  {
    id: "matter",
    icon: FolderPlus,
    title: "Add your first case",
    description: "Enter your case title, CNR or police station reference, and upload initial pleadings or vakalatnama.",
    features: ["Automated eCourts binding", "Instant timeline generation"],
    time: "About 2 minutes",
  },
  {
    id: "team",
    icon: Users2,
    title: "Invite your team",
    description: "Assign partners, associates, and litigation clerks with strict role-based access control and audit trails.",
    features: ["Granular role isolation", "Client portal ready to invite"],
    time: "About 1 minute",
  },
];

export function HomeGetStartedSection() {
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
            Get started
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
            Your workspace can be ready in minutes.
          </h2>

          <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl mx-auto">
            No installation, no consultants, no weeks of training. Add the cases you are working on today and invite your team when you are ready.
          </p>
        </motion.div>

        {/* 4-Step Interactive Onboarding Rail with Micro-Animations */}
        <FeaturesSteps steps={STEPS} className="mb-10" />

        {/* Action Strip & Migration Support Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -2 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="bg-white border border-[#D8DDD9] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B48652]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B48652] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B48652]" />
              </span>
              <span>We move your data for you, free</span>
            </div>
            <p className="text-xs sm:text-sm text-[#657078] max-w-xl leading-relaxed">
              Using Excel diaries, WhatsApp groups or another legal app today? Our team moves your cases, contacts and hearing dates over for you, at no cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 bg-[#17324D] text-white px-5 py-2.5 rounded-md text-xs font-semibold hover:bg-[#10263B] transition-all hover:gap-2.5 shadow-sm group"
            >
              <span>Start free workspace</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://play.google.com/store/apps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 border border-[#111820] text-[#111820] rounded-md text-xs font-medium hover:bg-[#E8EFF3] transition-colors"
            >
              Download app
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HomeGetStartedSection;
