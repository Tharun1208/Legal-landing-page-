"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { IllustrationRouter } from "@/components/prestigeui/illustration-router";
import { ArticleCard } from "@/components/prestigeui/article-card";

const framerEase = [0.22, 1, 0.36, 1] as const;

const PRINCIPLES = [
  {
    href: "/platform",
    category: "Architecture",
    readingTime: "4 min read",
    title: "Built around the matter",
    excerpt: "The matter stays at the centre so the surrounding work does not become scattered across message threads, inboxes, and paper diaries.",
    image: { src: "/images/landing/practices/courtroom.webp", alt: "Courtroom chamber" },
    author: { name: "Adv. Rajeshwar Rao", avatar: "/images/landing/partners/avatar1.webp" },
    date: "Core Principle 01",
    dateTime: "2026-11-01",
  },
  {
    href: "/platform",
    category: "Operations",
    readingTime: "3 min read",
    title: "Clarity over noise",
    excerpt: "Important court decisions, statutory deadlines, and next actions remain visible at a glance without clutter or distraction.",
    image: { src: "/images/landing/practices/conference.webp", alt: "Law conference discussion" },
    author: { name: "Senior Counsel Venkatramani", avatar: "/images/landing/partners/avatar2.webp" },
    date: "Core Principle 02",
    dateTime: "2026-11-05",
  },
  {
    href: "/platform",
    category: "Governance",
    readingTime: "5 min read",
    title: "Professional control",
    excerpt: "Strict multi-role permissions, confidential matter isolation, and client view limits are fundamentally built into the architecture.",
    image: { src: "/images/landing/practices/practice_corporate.webp", alt: "Corporate legal counsel" },
    author: { name: "Adv. Anand Singhania", avatar: "/images/landing/partners/avatar3.webp" },
    date: "Core Principle 03",
    dateTime: "2026-11-10",
  },
  {
    href: "/platform",
    category: "Court Sync",
    readingTime: "6 min read",
    title: "Built for real court work",
    excerpt: "Every workflow reflects how Indian litigation chambers and corporate practices actually operate—including CNR tracking and cause lists.",
    image: { src: "/images/landing/practices/practice_trials.webp", alt: "Trial advocacy workspace" },
    author: { name: "Adv. Meera Deshmukh", avatar: "/images/landing/partners/avatar4.webp" },
    date: "Core Principle 04",
    dateTime: "2026-11-15",
  },
];

const BELIEFS = [
  "Important court deadlines should never depend on individual human memory.",
  "Clients deserve calm visibility into their case progress without unnecessary complexity.",
  "Every associate and intern should know what needs attention next on their desk.",
  "Sensitive and high-stakes matters require clear, auditable access boundaries.",
  "Software must support and empower advocate craftsmanship, never compromise it.",
];

export default function CompanyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Company Hero */}
        <section className="relative overflow-hidden min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-center border-b border-[#D8DDD9] bg-[#111820] py-20 lg:py-24">
          {/* Background Image & Atmospheric Legal Lighting */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/company/hero_bg.jpg"
              alt="Statue of Justice, Indian Courtroom and Constitution of India"
              className="w-full h-full object-cover object-[82%_top] sm:object-[86%_top] lg:object-[88%_15%] select-none"
            />
            {/* Directional gradient protecting copy legibility on the left while revealing the courtroom on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#111820]/95 via-[#111820]/70 sm:via-[#111820]/45 to-transparent w-full lg:w-[70%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111820]/60 via-transparent to-[#111820]/30" />
          </div>

          <Container className="relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-2xl space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                Company &amp; Purpose / Zobay Legal
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.06] tracking-tight text-white drop-shadow-sm">
                Legal work should feel connected.
              </h1>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl font-normal drop-shadow-sm">
                Zobay Legal helps law firms spend less time searching, switching, and asking for updates—and more time moving matters forward.
              </p>
              <div className="pt-2 text-xs text-white/70 font-medium flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#B48652]" />
                <span>A product by Zobay · Built for the work around every matter.</span>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 2. Why Zobay Legal Exists */}
        <section className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-60px" }}
                transition={{ duration: 0.8, ease: framerEase }}
                className="lg:col-span-5 space-y-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  Our Purpose
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Make the work around the law easier to see.
                </h2>
                <p className="text-[#111820]/70 text-base leading-relaxed">
                  Every legal matter is more than just a case number. It encompasses clients, advocates, appearance dates, statutory limitation periods, evidentiary documents, client correspondence, and next actions.
                </p>
                <p className="text-sm text-stone-600 leading-relaxed">
                  When these elements live in separate places—spreadsheets, notebooks, WhatsApp, and hard drives—practitioners waste time coordinating instead of practicing law. Zobay Legal brings all of it into one clear, connected record.
                </p>
              </motion.div>

              {/* Visual Proof: Prestige UI IllustrationRouter (The Connected Matter Structure) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.15, ease: framerEase }}
                className="lg:col-span-7 flex justify-center"
              >
                <IllustrationRouter />
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 3. Product Principles */}
        <section className="py-20 border-b border-[#D8DDD9] bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-4 mb-14"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                Core Architecture
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                Product principles that guide our design.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {PRINCIPLES.map((p, idx) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-40px" }}
                  transition={{ duration: 0.7, delay: idx * 0.1, ease: framerEase }}
                  className="h-full"
                >
                  <ArticleCard {...p} />
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* 4. Zobay Relationship */}
        <section className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto border border-[#D8DDD9] rounded-md bg-white p-8 sm:p-12 space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  Brand Architecture
                </span>
                <h2 className="font-serif text-3xl font-normal text-[#111820]">
                  A focused legal product by Zobay.
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-xs">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-40px" }}
                  transition={{ duration: 0.6, delay: 0.1, ease: framerEase }}
                  className="p-4 bg-stone-50 rounded border border-[#D8DDD9] space-y-1.5"
                >
                  <strong className="text-sm font-semibold text-[#111820] block font-serif">Zobay</strong>
                  <p className="text-stone-600 leading-relaxed">
                    Parent brand and technology foundation providing enterprise infrastructure, security controls, and long-term engineering commitment.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-40px" }}
                  transition={{ duration: 0.6, delay: 0.2, ease: framerEase }}
                  className="p-4 bg-stone-50 rounded border border-[#D8DDD9] space-y-1.5"
                >
                  <strong className="text-sm font-semibold text-[#111820] block font-serif">Zobay Legal</strong>
                  <p className="text-stone-600 leading-relaxed">
                    Dedicated legal practice-management workspace engineered specifically for the jurisdictional realities of Indian law firms.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 5. Product Beliefs */}
        <section className="py-20 border-b border-[#D8DDD9] bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  Our Convictions
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  What we believe about legal software.
                </h2>
              </div>

              <div className="space-y-4">
                {BELIEFS.map((b, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ margin: "-30px" }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: framerEase }}
                    className="p-4 border border-[#D8DDD9] rounded bg-[#F6F5F0] flex items-start gap-3.5 text-xs text-[#111820]/85 leading-relaxed font-medium"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#17324D] text-white flex items-center justify-center text-[10px] shrink-0 font-bold">
                      {idx + 1}
                    </span>
                    <span>{b}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 6. Contact and Demo */}
        <section id="contact" className="py-20 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto border border-[#D8DDD9] rounded-md bg-white p-8 sm:p-12 text-center space-y-6"
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  Get In Touch
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Talk to the team.
                </h2>
                <p className="text-xs sm:text-sm text-[#111820]/70 max-w-md mx-auto leading-relaxed">
                  For product questions, chamber onboarding, guided platform demos, or enterprise requirements, reach out to our team:
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-6">
                <a
                  href="mailto:support.legal@zobay.in"
                  className="inline-flex items-center gap-2 text-base sm:text-lg font-serif font-semibold text-[#111820] hover:text-[#B48652] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#B48652]" />
                  <span>support.legal@zobay.in</span>
                </a>
                <a
                  href="tel:+919845066216"
                  className="inline-flex items-center gap-2 text-base sm:text-lg font-serif font-semibold text-[#111820] hover:text-[#B48652] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#B48652]" />
                  <span>+91 98450 66216</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <Link
                  href="/login?mode=signup"
                  className="inline-flex items-center gap-2 bg-[#17324D] text-white px-6 py-3 rounded-md text-xs font-medium hover:bg-[#10263B] transition-colors"
                >
                  Start free workspace
                </Link>
                <a
                  href="mailto:support.legal@zobay.in"
                  className="inline-flex items-center gap-2 border border-[#D8DDD9] text-[#111820] px-6 py-3 rounded-md text-xs font-medium hover:border-[#111820]/40 transition-colors"
                >
                  Request a demo
                </a>
              </div>
            </motion.div>
          </Container>
        </section>

        
        
        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
