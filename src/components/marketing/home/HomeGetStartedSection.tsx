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
    description: "Configure your practice areas, High Court & District Court jurisdictions, and matter naming codes.",
    features: ["Court jurisdictions", "Custom chamber taxonomy"],
    time: "About 2 minutes",
  },
  {
    id: "matter",
    icon: FolderPlus,
    title: "Add your first matter",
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
    <section className="py-20 lg:py-28 bg-[#FAF9F7] text-[#1c130c] border-b border-stone-200 font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-14 sm:mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1c130c]">
            Your first workspace can be ready in minutes.
          </h2>

          <p className="text-sm sm:text-base text-[#1c130c]/70 leading-relaxed max-w-xl mx-auto">
            No complex installations, consultant retainers, or weeks of training. Start with your active matters and invite your team when youâ€™re ready.
          </p>
        </motion.div>

        {/* 4-Step Interactive Onboarding Rail with Micro-Animations */}
        <FeaturesSteps steps={STEPS} className="mb-12" />

        {/* Action Strip & Migration Support Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -2 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm hover:shadow-md hover:border-stone-300 transition-all duration-300"
        >
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9a6a35]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9a6a35] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9a6a35]" />
              </span>
              <span>Complimentary Migration Assistance</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
              Moving from Excel diaries, WhatsApp groups, or another legal CRM? Our team handles matter mapping, contact migration, and cause list imports at zero fee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center gap-2 bg-[#1c130c] text-white px-5 py-3 rounded-[4px] text-xs font-medium hover:bg-black transition-all hover:gap-2.5 shadow-sm group"
            >
              <span>Start free workspace</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/company#contact"
              className="inline-flex items-center px-4 py-3 border border-stone-300 text-[#1c130c] rounded-[4px] text-xs font-medium hover:border-[#1c130c] hover:bg-stone-50 transition-colors"
            >
              Book a guided onboarding
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HomeGetStartedSection;
