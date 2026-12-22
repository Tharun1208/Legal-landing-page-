"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PreFooterCTA } from "@/components/marketing/layout/PreFooterCTA";
import { Container } from "@/components/marketing/common/Container";
import { PrestigeBannerBackdrop } from "@/components/marketing/common/PrestigeBannerBackdrop";
import { PricingCompare } from "@/components/prestigeui/pricing-compare";

const framerEase = [0.22, 1, 0.36, 1] as const;

const PRICING_FAQS = [
  {
    q: "Is Free really free?",
    a: "Yes. You can add unlimited cases and clients, store unlimited documents, track every hearing and work with your team, for as long as you like. Free has a limit on the number of team members. AI credits, the client portal and client chat are on the paid plans.",
  },
  {
    q: "What are AI credits?",
    a: "AI credits are used each time AI does a job for you: reading and translating a scanned paper, bringing in live court updates, or checking a case by its CNR number. Professional includes credits, and Firm includes more.",
  },
  {
    q: "Is my data used to train AI?",
    a: "No. Your client files are not used to train AI. Every firm has its own private space, your data is stored in India, and every view and download is recorded.",
  },
  {
    q: "Do my clients have to pay?",
    a: "No. Clients never take up a paid seat. On the paid plans you invite them into the same app, they log in once, and they see only what you choose to share.",
  },
  {
    q: "Is there a free trial for the paid plans?",
    a: "Yes. Professional and Firm come with a 14-day free trial. You do not need a credit card to start.",
  },
  {
    q: "How does per-user pricing work?",
    a: "You pay for each person who works in your firm, such as partners, advocates, associates and clerks. You can add or remove people at any time, and billing adjusts for the days left in the month.",
  },
  {
    q: "Do you give GST invoices?",
    a: "Yes. Every payment comes with a GST invoice in your firm's name, with your address and GSTIN, sent to your billing contact.",
  },
  {
    q: "Can I upgrade, downgrade or cancel any time?",
    a: "Yes. You can move between plans from your firm settings whenever you like, and you can cancel any time without any penalty. Your cases stay yours.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">

      <main className="flex-1">
        {/* 1. Pricing Hero */}
        <section
          suppressHydrationWarning
          className="relative overflow-hidden pt-20 lg:pt-24 pb-12"
        >
          {/* Animated Editorial Backdrop (pass mode="photo" to revert to /images/pricing-hero-bg.jpg) */}
          <PrestigeBannerBackdrop
            mode="photo"
            variant="horizon-mesh"
            photoSrc="/images/pricing-hero-bg.jpg"
            photoAlt="Zobay Legal pricing banner"
          />
          <Container className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto text-center space-y-5"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Pricing / Simple and fair
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-tight text-white">
                Start free. Add AI and your clients when you are ready.
              </h1>
              <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
                Free for your cases, hearings and team. Pay only when you want AI and the client portal.
              </p>

              {/* Billing Toggle */}
              <div className="pt-2">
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

        {/* Feature Comparison Table (Prestige UI PricingCompare) */}
        <PricingCompare annual={annual} />

        {/* 4. Pricing-Specific FAQ Accordion */}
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
                Pricing questions
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
                Pricing questions, answered.
              </h2>
              <p className="text-sm sm:text-base text-[#657078]">
                Plain answers about Free, AI credits, your clients and billing.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-3">
              {PRICING_FAQS.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: framerEase }}
                  className="border border-[#D8DDD9] rounded-lg bg-[#F6F5F0] overflow-hidden shadow-xs transition-colors"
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
                    <div className="px-6 pb-5 text-xs text-[#657078] leading-relaxed border-t border-[#D8DDD9] pt-3 bg-white">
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

    </div>
  );
}
