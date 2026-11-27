"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { TrustSection } from "@/components/marketing/home/TrustSection";
import { Container } from "@/components/marketing/common/Container";
import { FeaturesSteps } from "@/components/prestigeui/features-steps";
import { PricingCompare } from "@/components/prestigeui/pricing-compare";

const framerEase = [0.22, 1, 0.36, 1] as const;

const PLANS = [
  {
    name: "Starter",
    tagline: "For solo advocates and small boutique practices.",
    monthlyPrice: "₹2,499",
    annualPrice: "₹1,999",
    period: "per user / month",
    cta: "Start free",
    href: "/auth/signup?plan=starter",
    popular: false,
    features: [
      "Cases & matters workspace",
      "Clients & relationships directory",
      "Hearings & deadlines calendar",
      "Documents and folder storage",
      "Basic Client Portal access",
      "Email & community support",
    ],
  },
  {
    name: "Professional",
    tagline: "For growing law firms needing court synchronization and OCR intelligence.",
    monthlyPrice: "₹4,999",
    annualPrice: "₹3,999",
    period: "per user / month",
    cta: "Start free trial",
    href: "/auth/signup?plan=professional",
    popular: true,
    features: [
      "Everything in Starter",
      "Team permissions & member chat",
      "eCourts CNR synchronization & cause lists",
      "OCR text extraction & legal intelligence",
      "Advanced matter workflows & task delegation",
      "Dedicated Client Portal for all clients",
      "Priority advocate support & onboarding",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For multi-office firms, chambers, and in-house legal departments.",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    period: "tailored to your firm",
    cta: "Book a demo",
    href: "/contact",
    popular: false,
    features: [
      "Everything in Professional",
      "Custom onboarding & data migration support",
      "Advanced firm administration & full audit logs",
      "Custom CNR & document integrations",
      "Firm-level security & bespoke SLA",
      "Dedicated account manager",
    ],
  },
];

const FAQS = [
  {
    q: "Can I start without a demo?",
    a: "Yes. You can start a free 14-day workspace instantly without speaking to anyone or providing credit card details.",
  },
  {
    q: "Can I invite my team later?",
    a: "Absolutely. Many managing partners set up their first matter first, test the workflow, and then invite associates, clerks, and clients when ready.",
  },
  {
    q: "Can clients use the platform?",
    a: "Yes. Clients receive their own simplified Client Portal where they can view only their active matters, next hearings, shared documents, and counsel notes.",
  },
  {
    q: "Can I move from Starter to Professional?",
    a: "Yes. You can upgrade or adjust your plan at any time directly from firm settings with immediate access to eCourts sync and OCR features.",
  },
  {
    q: "Do you help migrate existing matters?",
    a: "Yes. We provide automated spreadsheet import tools, and our enterprise onboarding team assists larger firms with historical case file migration.",
  },
  {
    q: "Is eCourts included in every plan?",
    a: "eCourts automated CNR synchronization and live daily cause-list monitoring are included starting on the Professional plan.",
  },
  {
    q: "Can I talk to someone before starting?",
    a: "Of course. Contact our practice advisors at support.legal@zobay.in or call +91 98450 66216 to review your firm's specific docket requirements.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Pricing Hero */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-5"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Pricing / Transparent &amp; Matter-Centric
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#111820]">
                Start small. Bring the firm in when you’re ready.
              </h1>
              <p className="text-base sm:text-lg text-[#657078] max-w-xl mx-auto leading-relaxed">
                Choose the right starting point for your firm. Every plan is built around matters, people, and client visibility.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 bg-[#17324D] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[#10263B] transition-colors shadow-sm"
                >
                  Start free
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-[#111820] text-[#111820] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#E8EFF3] transition-colors"
                >
                  Book a demo
                </Link>
              </div>

              {/* Billing Toggle */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 bg-white border border-[#D8DDD9] p-1.5 rounded-full shadow-xs">
                  <button
                    type="button"
                    onClick={() => setAnnual(false)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      !annual ? "bg-[#17324D] text-white font-semibold" : "text-[#657078] hover:text-[#111820]"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnual(true)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                      annual ? "bg-[#17324D] text-white font-semibold" : "text-[#657078] hover:text-[#111820]"
                    }`}
                  >
                    Annual
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#B48652] text-white font-semibold">
                      -20%
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 2. Pricing Plans */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {PLANS.map((plan, idx) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: idx * 0.1, duration: 0.85, ease: framerEase }}
                  className={`rounded-lg p-8 flex flex-col justify-between transition-all ${
                    plan.popular
                      ? "bg-[#17324D] text-white border border-[#17324D] shadow-xl"
                      : "bg-[#F6F5F0] text-[#111820] border border-[#D8DDD9] shadow-xs"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2
                        className={`font-serif text-2xl font-normal ${
                          plan.popular ? "!text-white" : "text-[#111820]"
                        }`}
                      >
                        {plan.name}
                      </h2>
                      {plan.popular && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#B48652] text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className={`text-sm ${plan.popular ? "text-white/80" : "text-[#657078]"}`}>
                      {plan.tagline}
                    </p>

                    <div className="pt-2">
                      <div className="font-serif text-4xl font-normal">
                        {annual ? plan.annualPrice : plan.monthlyPrice}
                      </div>
                      <div className={`text-xs mt-1 ${plan.popular ? "text-white/70" : "text-[#657078]"}`}>
                        {plan.period}
                      </div>
                    </div>

                    <ul className="space-y-3 pt-4 border-t border-current/10 text-sm">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#B48652]" />
                          <span className={plan.popular ? "text-white/90" : "text-[#111820]"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Link
                      href={plan.href}
                      className={`w-full inline-flex items-center justify-center py-3 px-5 rounded-md text-sm font-medium transition-colors ${
                        plan.popular
                          ? "bg-white text-[#17324D] hover:bg-[#F6F5F0] font-semibold shadow-sm"
                          : "bg-[#17324D] text-white hover:bg-[#10263B]"
                      }`}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. Feature Comparison Table (Prestige UI PricingCompare) */}
        <PricingCompare />

        {/* 4. Fast Setup Rail */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Instant Chamber Setup
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
                Your first workspace can be ready in minutes.
              </h2>
              <p className="text-sm sm:text-base text-[#657078]">
                No complex enterprise onboarding cycles. Start practicing immediately.
              </p>
            </motion.div>

            <FeaturesSteps
              className="mx-auto max-w-5xl"
              steps={[
                {
                  id: "account",
                  title: "Create your account",
                  description: "Sign up with your practice email in seconds.",
                  time: "About 1 minute",
                },
                {
                  id: "firm",
                  title: "Set up your firm",
                  description: "Configure your chamber name and practice details.",
                  time: "About 2 minutes",
                },
                {
                  id: "matter",
                  title: "Add your first matter",
                  description: "Enter case title, forum, and connect CNR numbers.",
                  time: "About 2 minutes",
                },
                {
                  id: "team",
                  title: "Invite your team",
                  description: "Add colleagues with appropriate access levels.",
                  time: "About 1 minute",
                },
              ]}
            />
          </Container>
        </section>

        {/* 5. FAQ Accordion */}
        <section className="py-20 lg:py-24 border-b border-[#D8DDD9] bg-[#F6F5F0]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Questions &amp; Clarity
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
                Frequently answered questions.
              </h2>
              <p className="text-sm sm:text-base text-[#657078]">
                Clear answers to common questions about onboarding, plans, and court sync.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-3">
              {FAQS.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: framerEase }}
                  className="border border-[#D8DDD9] rounded-lg bg-white overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-medium text-[#111820] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#657078] transition-transform ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 text-xs text-[#657078] leading-relaxed border-t border-[#D8DDD9] pt-3">
                      {faq.a}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* 6. Expert legal care you can trust */}
        <TrustSection />

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
