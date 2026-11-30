"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface PricingPlan {
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  period: string;
  cta: string;
  href: string;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    tagline: "For solo advocates and small boutique practices.",
    monthlyPrice: "₹2,499",
    annualPrice: "₹1,999",
    period: "per user / month",
    cta: "Start free trial",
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
    monthlyPrice: "₹9,999",
    annualPrice: "₹7,999",
    period: "per user / month",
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
  {
    name: "Custom",
    tagline: "For large chambers and enterprises needing bespoke deployment and SLAs.",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    period: "tailored to your firm",
    cta: "Contact sales",
    href: "/contact",
    popular: false,
    features: [
      "Everything in Enterprise",
      "Dedicated private cloud or on-prem options",
      "Custom API & legacy ERP integrations",
      "Unlimited workspaces & matter archives",
      "24/7 dedicated engineering & legal support",
    ],
  },
];

interface PricingCardsSectionProps {
  kicker?: string;
  title?: string;
  subtitle?: string;
  className?: string;
  bgLight?: boolean;
}

export function PricingCardsSection({
  kicker = "Pricing / Transparent & Matter-Centric",
  title = "Start small. Bring the firm in when you’re ready.",
  subtitle = "Simple, transparent, and matter-centric pricing for modern Indian law practices.",
  className = "",
  bgLight = true,
}: PricingCardsSectionProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      className={`py-20 lg:py-24 border-b border-[#D8DDD9] font-sans ${
        bgLight ? "bg-white" : "bg-[#F6F5F0]"
      } ${className}`}
    >
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            <Sparkles className="size-3 text-[#B48652]" />
            <span>{kicker}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal leading-[1.1] text-[#111820] tracking-tight">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-[#657078] max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          {/* Billing Interval Switcher */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 bg-[#F6F5F0] border border-[#D8DDD9] p-1.5 rounded-full shadow-2xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  !annual
                    ? "bg-[#17324D] text-white font-semibold shadow-xs"
                    : "text-[#657078] hover:text-[#111820]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  annual
                    ? "bg-[#17324D] text-white font-semibold shadow-xs"
                    : "text-[#657078] hover:text-[#111820]"
                }`}
              >
                <span>Annual</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#B48652] text-white font-semibold">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.1, duration: 0.85, ease: framerEase }}
              className={`rounded-2xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-[#17324D] text-white border-2 border-[#17324D] shadow-2xl relative lg:-translate-y-2"
                  : "bg-white text-[#111820] border border-[#D8DDD9] shadow-xs hover:border-[#17324D]/40 hover:shadow-md"
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3
                    className={`font-serif text-2xl sm:text-3xl font-normal tracking-tight ${
                      plan.popular ? "text-white" : "text-[#111820]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#B48652] text-white shadow-2xs">
                      Most Popular
                    </span>
                  )}
                </div>

                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    plan.popular ? "text-white/80" : "text-[#657078]"
                  }`}
                >
                  {plan.tagline}
                </p>

                <div className="pt-2">
                  <div className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-none tracking-tight">
                    {annual ? plan.annualPrice : plan.monthlyPrice}
                  </div>
                  <div
                    className={`text-xs mt-1.5 ${
                      plan.popular ? "text-white/70" : "text-[#657078]"
                    }`}
                  >
                    {plan.period}
                  </div>
                </div>

                <ul className="space-y-3 pt-5 border-t border-current/15 text-xs sm:text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="size-4 mt-0.5 shrink-0 text-[#B48652]" />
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
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg text-xs sm:text-sm font-semibold transition-all shadow-sm group cursor-pointer ${
                    plan.popular
                      ? "bg-white text-[#17324D] hover:bg-[#F6F5F0] hover:shadow-md"
                      : "bg-[#17324D] text-white hover:bg-[#10263B]"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight
                    className={`size-3.5 transition-transform group-hover:translate-x-1 ${
                      plan.popular ? "text-[#B48652]" : "text-white"
                    }`}
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust & Feature Comparison Link */}
        <div className="mt-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs text-[#657078]">
            <ShieldCheck className="size-3.5 text-[#B48652]" />
            <span>14-day free trial on all plans · No credit card required · Cancel anytime</span>
          </div>
          <div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17324D] hover:text-[#B48652] transition-colors"
            >
              <span>Need a detailed breakdown? Compare all plan features</span>
              <ArrowRight className="size-3 text-[#B48652]" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default PricingCardsSection;
