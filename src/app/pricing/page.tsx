"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { FeaturesSteps } from "@/components/prestigeui/features-steps";

const framerEase = [0.22, 1, 0.36, 1] as const;

const PLANS = [
  {
    name: "Starter",
    tagline: "For solo advocates and small boutique practices.",
    monthlyPrice: "₹2,499",
    annualPrice: "₹1,999",
    period: "per user / month",
    cta: "Start free",
    href: "/login?mode=signup&plan=starter",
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
    href: "/login?mode=signup&plan=professional",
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
    href: "/company#contact",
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

const COMPARISON_ROWS = [
  { category: "Matter Management", name: "Cases & matters records", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Matter Management", name: "Hierarchical matter tags & priority", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Matter Management", name: "Restricted matter confidentiality", starter: "—", pro: "Included", ent: "Included" },
  { category: "Client Management", name: "Client profiles & linked matters", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Client Management", name: "Interaction timeline & notes", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Hearings & Deadlines", name: "Court calendar & limitation alerts", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Hearings & Deadlines", name: "Assigned tasks & daily docket", starter: "Basic", pro: "Included", ent: "Included" },
  { category: "Documents", name: "Encrypted matter repositories", starter: "10 GB", pro: "100 GB", ent: "Unlimited" },
  { category: "OCR & Intelligence", name: "Scanned document OCR & search", starter: "—", pro: "Included", ent: "Included" },
  { category: "OCR & Intelligence", name: "Entity & clause risk extraction", starter: "—", pro: "Included", ent: "Included" },
  { category: "eCourts", name: "Live CNR synchronization", starter: "—", pro: "Included", ent: "Included" },
  { category: "eCourts", name: "Daily cause list change detection", starter: "—", pro: "Included", ent: "Included" },
  { category: "Client Portal", name: "Branded client self-service portal", starter: "Basic", pro: "Included", ent: "Included" },
  { category: "Permissions", name: "Role-based access & audit trail", starter: "Standard", pro: "Custom roles", ent: "Full RBAC & audit" },
  { category: "Support", name: "Assistance & onboarding", starter: "Standard email", pro: "Priority advocate", ent: "Dedicated manager" },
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
    <div className="min-h-screen flex flex-col bg-white text-[#1C130C] font-general">
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Pricing Hero */}
        <section className="py-20 lg:py-24 border-b border-[#1C130C]/10 bg-[#FAF9F7]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-6"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6A35]">
                Pricing / Transparent & Matter-Centric
              </div>
              <h1 className="font-gambetta text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-[#1C130C]">
                Start small. Bring the firm in when you’re ready.
              </h1>
              <p className="text-base sm:text-lg text-[#1C130C]/75 max-w-xl mx-auto leading-relaxed">
                Choose the right starting point for your firm. Every plan is built around matters, people, and client visibility.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/login?mode=signup"
                  className="inline-flex items-center gap-2 bg-[#1D140E] text-white px-6 py-3.5 rounded-[3px] text-sm font-medium hover:bg-black transition-colors"
                >
                  Start free
                </Link>
                <Link
                  href="/company#contact"
                  className="inline-flex items-center gap-2 border border-[#1C130C]/20 text-[#1C130C] px-6 py-3.5 rounded-[3px] text-sm font-medium hover:border-[#1C130C]/40 transition-colors"
                >
                  Book a demo
                </Link>
              </div>

              {/* Onboarding Strip Visual Proof */}
              <div className="pt-8 max-w-2xl mx-auto">
                <div className="p-4 bg-white border border-[#1C130C]/12 rounded-md grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-stone-600 text-center">
                  <div>01. Create workspace</div>
                  <div>02. Add first matter</div>
                  <div>03. Invite team</div>
                  <div>04. Client Portal</div>
                </div>
              </div>

              {/* Billing Toggle */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 bg-white border border-[#1C130C]/15 p-1 rounded-full">
                  <button
                    type="button"
                    onClick={() => setAnnual(false)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      !annual ? "bg-[#1D140E] text-white" : "text-[#1C130C]/70 hover:text-[#1C130C]"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnual(true)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                      annual ? "bg-[#1D140E] text-white" : "text-[#1C130C]/70 hover:text-[#1C130C]"
                    }`}
                  >
                    Annual
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9A6A35] text-white font-semibold">
                      -20%
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* 2. Pricing Plans */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {PLANS.map((plan, idx) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: idx * 0.1, duration: 0.85, ease: framerEase }}
                  className={`rounded-md p-8 flex flex-col justify-between transition-all ${
                    plan.popular
                      ? "bg-[#141414] text-white border border-[#141414] shadow-2xl"
                      : "bg-[#FAF9F7] text-[#1C130C] border border-[#1C130C]/15"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2
                        className={`font-gambetta text-2xl font-medium ${
                          plan.popular ? "!text-white" : "text-[#1C130C]"
                        }`}
                      >
                        {plan.name}
                      </h2>
                      {plan.popular && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#9A6A35] text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className={`text-sm ${plan.popular ? "text-white/75" : "text-[#1C130C]/65"}`}>
                      {plan.tagline}
                    </p>

                    <div className="pt-2">
                      <div className="font-gambetta text-4xl font-medium">
                        {annual ? plan.annualPrice : plan.monthlyPrice}
                      </div>
                      <div className={`text-xs mt-1 ${plan.popular ? "text-white/60" : "text-[#1C130C]/55"}`}>
                        {plan.period}
                      </div>
                    </div>

                    <ul className="space-y-3 pt-4 border-t border-current/10 text-sm">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#9A6A35]" />
                          <span className={plan.popular ? "text-white/85" : "text-[#1C130C]/80"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Link
                      href={plan.href}
                      className={`w-full inline-flex items-center justify-center py-3 px-5 rounded-[3px] text-sm font-medium transition-colors ${
                        plan.popular
                          ? "bg-white text-[#141414] hover:bg-stone-100"
                          : "bg-[#1D140E] text-white hover:bg-black"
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

        {/* 3. Feature Comparison Table */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-[#FAF9F7]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-4 mb-14"
            >
              <h2 className="font-gambetta text-3xl sm:text-4xl font-normal text-[#1C130C]">
                Compare all features.
              </h2>
              <p className="text-sm sm:text-base text-[#1C130C]/70">
                Detailed module breakdown across Starter, Professional, and Enterprise tiers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
              className="max-w-4xl mx-auto bg-white border border-[#1C130C]/15 rounded-md overflow-hidden shadow-sm"
            >
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1C130C]/10 bg-stone-50 font-semibold text-[#1C130C]">
                    <th className="p-4">Feature & Capability</th>
                    <th className="p-4 text-center">Starter</th>
                    <th className="p-4 text-center text-[#9A6A35]">Professional</th>
                    <th className="p-4 text-center">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/70">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-stone-50/50">
                      <td className="p-3.5 text-stone-700">
                        <span className="block font-medium text-[#1C130C]">{row.name}</span>
                        <span className="text-[10px] text-stone-500">{row.category}</span>
                      </td>
                      <td className="p-3.5 text-center text-stone-600">{row.starter}</td>
                      <td className="p-3.5 text-center font-medium text-[#1C130C] bg-[#9A6A35]/5">{row.pro}</td>
                      <td className="p-3.5 text-center text-stone-600">{row.ent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </Container>
        </section>

        {/* 4. Signup Journey */}
        <section className="py-20 border-b border-[#1C130C]/10 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-4 mb-14"
            >
              <h2 className="font-gambetta text-3xl sm:text-4xl font-normal text-[#1C130C]">
                Your first workspace can be ready in minutes.
              </h2>
              <p className="text-sm sm:text-base text-[#1C130C]/70">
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
        <section className="py-20 border-b border-[#1C130C]/10 bg-[#FAF9F7]">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="text-center max-w-2xl mx-auto space-y-4 mb-14"
            >
              <h2 className="font-gambetta text-3xl sm:text-4xl font-normal text-[#1C130C]">
                Frequently answered questions.
              </h2>
              <p className="text-sm sm:text-base text-[#1C130C]/70">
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
                  className="border border-[#1C130C]/12 rounded-md bg-white overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-medium text-[#1C130C]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-500 transition-transform ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 text-xs text-[#1C130C]/75 leading-relaxed border-t border-stone-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Pre-footer CTA */}
        <PreFooterCTA />
      </main>

      <MarketingFooter />
    </div>
  );
}
