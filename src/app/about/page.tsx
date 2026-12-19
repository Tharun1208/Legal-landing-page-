"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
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

      <main className="flex-1">
        {/* 1. Company Hero */}
        <section className="relative overflow-hidden lg:min-h-[720px] flex items-center border-b border-[#D8DDD9] bg-[#111820] py-20 lg:py-24">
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
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                About Us / Zobay Legal
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.06] tracking-tight text-white drop-shadow-sm">
                Built so advocates can get back to the law.
              </h1>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl font-normal drop-shadow-sm">
                Zobay Legal helps law firms spend less time chasing dates, papers and updates, and more time on their cases and their clients.
              </p>
              <div className="pt-2 text-xs text-white/70 font-medium flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#B48652]" />
                <span>A product of Zobay · Built for Indian courts and chambers</span>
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
                  Our story
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111820]">
                  Your day shouldn&apos;t go to chasing.
                </h2>
                <p className="text-[#111820]/70 text-base leading-relaxed">
                  Every case is more than a case number. It is clients, advocates, hearing dates, limitation periods, papers, phone calls and next steps.
                </p>
                <p className="text-sm text-stone-600 leading-relaxed">
                  When all of this lives in diaries, spreadsheets, WhatsApp groups and hard drives, advocates spend their day coordinating instead of practising. Zobay Legal brings it into one place, and uses AI to do the reading and the chasing.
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

        {/* 3. Where we are headed */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Where we are headed
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
                A calmer day for every advocate.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: framerEase }}
                className="rounded-lg border border-[#D8DDD9] bg-[#F6F5F0] p-8 sm:p-10 shadow-xs space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                  <span>Our mission</span>
                </div>
                <p className="font-serif text-2xl sm:text-[26px] leading-[1.3] text-[#111820]">
                  To give every advocate in India a calmer working day.
                </p>
                <p className="text-sm text-[#657078] leading-relaxed">
                  We take the chasing, the reading and the reminding off your desk, so your time goes to your clients and your cases.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.08, ease: framerEase }}
                className="rounded-lg border border-[#D8DDD9] bg-[#F6F5F0] p-8 sm:p-10 shadow-xs space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                  <span>Our vision</span>
                </div>
                <p className="font-serif text-2xl sm:text-[26px] leading-[1.3] text-[#111820]">
                  A legal system where no hearing is missed and no client has to phone to ask.
                </p>
                <p className="text-sm text-[#657078] leading-relaxed">
                  No paper goes unread and no date slips through, starting with the chambers and law firms of India.
                </p>
              </motion.div>
            </div>

            <div className="mt-8 max-w-5xl mx-auto overflow-hidden rounded-lg border border-[#D8DDD9] bg-white shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D8DDD9] bg-[#F6F5F0]/60">
                <div className="p-6 sm:p-7 space-y-1.5">
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Simple on day one
                  </h3>
                  <p className="text-xs text-[#657078] leading-relaxed">
                    If your clerk cannot use it in an afternoon, we have not finished building it.
                  </p>
                </div>
                <div className="p-6 sm:p-7 space-y-1.5">
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Private by default
                  </h3>
                  <p className="text-xs text-[#657078] leading-relaxed">
                    Your client files stay yours. Every firm has its own space, and AI never learns from it.
                  </p>
                </div>
                <div className="p-6 sm:p-7 space-y-1.5">
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    Built for Indian courts
                  </h3>
                  <p className="text-xs text-[#657078] leading-relaxed">
                    CNR numbers, vakalatnamas, Kannada and Hindi papers. We start from how Indian chambers actually work.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 3.5 The Zobay family */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                The Zobay family
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
                Zobay Legal is part of Zobay.
              </h2>
              <p className="text-sm sm:text-base text-[#657078] leading-relaxed">
                Zobay builds simple, AI-powered software for the way Indian businesses work. Zobay Legal is the first product for law firms, and more are on the way.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, ease: framerEase }}
                className="rounded-xl border border-[#D8DDD9] bg-white p-6 shadow-xs hover:shadow-sm transition-shadow space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl text-[#111820]">Zobay Legal</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]">
                    You are here
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#657078] leading-relaxed">
                  The AI workspace for law firms and advocates: cases, hearings, papers and clients in one place.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.08, ease: framerEase }}
                className="rounded-xl border border-[#D8DDD9] bg-white p-6 shadow-xs hover:shadow-sm transition-shadow space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl text-[#111820]">Zobay Ledgers</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border bg-[#F6F5F0] text-[#B48652] border-[#D8DDD9]">
                    Coming soon
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#657078] leading-relaxed">
                  Accounts and billing, made simple for Indian businesses.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.16, ease: framerEase }}
                className="rounded-xl border border-[#D8DDD9] bg-white p-6 shadow-xs hover:shadow-sm transition-shadow space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl text-[#111820]">Zobay Voice</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border bg-[#F6F5F0] text-[#B48652] border-[#D8DDD9]">
                    Coming soon
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#657078] leading-relaxed">
                  Voice tools that help your business talk to customers.
                </p>
              </motion.div>
            </div>
          </Container>
        </section>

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
      </main>

    </div>
  );
}
