"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { TrustSecuritySection } from "@/components/marketing/home/TrustSecuritySection";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { IllustrationRouter } from "@/components/prestigeui/illustration-router";

const framerEase = [0.22, 1, 0.36, 1] as const;

const BELIEFS = [
  "Important court deadlines should never depend on individual human memory.",
  "Clients deserve calm visibility into their case progress without unnecessary complexity.",
  "Every associate and intern should know what needs attention next on their desk.",
  "Sensitive and high-stakes matters require clear, auditable access boundaries.",
  "Software must support and empower advocate craftsmanship, never compromise it.",
];

export default function CompanyPage() {
  const [submitted, setSubmitted] = useState(false);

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

        {/* 3. Trust & Security */}
        <TrustSecuritySection />

        {/* 4. Contact and Demo */}
        <section id="contact" className="py-20 border-t border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-5xl mx-auto border border-[#D8DDD9] rounded-md bg-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Side: Contact Details */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                    Get In Touch
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                    Talk to the team.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#111820]/70 leading-relaxed">
                    For product questions, chamber onboarding, guided platform demos, or enterprise requirements, reach out to our team:
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-4">
                  <a
                    href="mailto:support.legal@zobay.in"
                    className="inline-flex items-center gap-2.5 text-sm sm:text-base font-serif font-semibold text-[#111820] hover:text-[#B48652] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#B48652] shrink-0" />
                    <span>support.legal@zobay.in</span>
                  </a>
                  <a
                    href="tel:+919845066216"
                    className="inline-flex items-center gap-2.5 text-sm sm:text-base font-serif font-semibold text-[#111820] hover:text-[#B48652] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B48652] shrink-0" />
                    <span>+91 98450 66216</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/login?mode=signup"
                    className="inline-flex items-center gap-2 bg-[#17324D] text-white px-5 py-2.5 rounded-md text-xs font-medium hover:bg-[#10263B] transition-colors"
                  >
                    <span>Start free workspace</span>
                    <ArrowRight className="size-3.5 text-white" />
                  </Link>
                  <a
                    href="mailto:support.legal@zobay.in"
                    className="inline-flex items-center gap-2 border border-[#D8DDD9] text-[#111820] px-5 py-2.5 rounded-md text-xs font-medium hover:border-[#111820]/40 transition-colors"
                  >
                    Request a demo
                  </a>
                </div>
              </div>

              {/* Right Side: Contact Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-md border border-[#D8DDD9] bg-[#F6F5F0] p-8 text-center space-y-3">
                    <CheckCircle2 className="size-8 text-[#2F7D59] mx-auto" />
                    <h3 className="font-serif text-xl text-[#111820]">
                      Message received
                    </h3>
                    <p className="text-xs sm:text-sm text-[#657078] max-w-sm mx-auto">
                      Thank you for reaching out. Our chamber onboarding team will respond shortly.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4 rounded-md border border-[#D8DDD9] bg-[#F6F5F0] p-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="company-name" className="block text-xs font-medium text-[#111820]">
                          Full name
                        </label>
                        <input
                          id="company-name"
                          type="text"
                          required
                          placeholder="Adv. Aarav Mehta"
                          className="w-full rounded-md border border-[#D8DDD9] bg-white px-3 py-2 text-xs sm:text-sm text-[#111820] placeholder:text-[#657078]/60 focus:border-[#17324D] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="company-email" className="block text-xs font-medium text-[#111820]">
                          Work email
                        </label>
                        <input
                          id="company-email"
                          type="email"
                          required
                          placeholder="aarav@chambers.in"
                          className="w-full rounded-md border border-[#D8DDD9] bg-white px-3 py-2 text-xs sm:text-sm text-[#111820] placeholder:text-[#657078]/60 focus:border-[#17324D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="company-firm" className="block text-xs font-medium text-[#111820]">
                        Chamber or firm name
                      </label>
                      <input
                        id="company-firm"
                        type="text"
                        placeholder="Mehta & Associates"
                        className="w-full rounded-md border border-[#D8DDD9] bg-white px-3 py-2 text-xs sm:text-sm text-[#111820] placeholder:text-[#657078]/60 focus:border-[#17324D] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="company-message" className="block text-xs font-medium text-[#111820]">
                        How can we help?
                      </label>
                      <textarea
                        id="company-message"
                        rows={4}
                        required
                        placeholder="Tell us about your practice, team size, or demo request..."
                        className="w-full rounded-md border border-[#D8DDD9] bg-white px-3 py-2 text-xs sm:text-sm text-[#111820] placeholder:text-[#657078]/60 focus:border-[#17324D] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#17324D] text-white px-6 py-2.5 rounded-md text-xs sm:text-sm font-medium hover:bg-[#10263B] transition-colors cursor-pointer"
                    >
                      <span>Send message</span>
                      <ArrowRight className="size-3.5 text-white" />
                    </button>
                  </form>
                )}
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
