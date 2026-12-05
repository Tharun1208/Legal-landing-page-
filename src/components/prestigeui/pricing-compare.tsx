"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Minus, Sparkles, ArrowRight, ShieldCheck, Zap, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface ComparePlan {
  id: "starter" | "pro" | "enterprise" | "custom";
  name: string;
  tagline: string;
  price: string;
  period: string;
  cta: string;
  href: string;
  popular?: boolean;
}

export interface CompareFeature {
  name: string;
  description?: string;
  starter: boolean | string;
  pro: boolean | string;
  enterprise: boolean | string;
  custom?: boolean | string;
}

export interface CompareGroup {
  name: string;
  features: CompareFeature[];
}

export interface PricingCompareProps {
  annual?: boolean;
  eyebrow?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  plans?: ComparePlan[];
  groups?: CompareGroup[];
  yearlyNote?: string;
  className?: string;
}

export const DEFAULT_COMPARE_PLANS: ComparePlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo advocates and small boutique practices.",
    price: "₹1,999",
    period: "per user / month (billed annually)",
    cta: "Start free",
    href: "/auth/signup?plan=starter",
    popular: false,
  },
  {
    id: "pro",
    name: "Professional",
    tagline: "For growing law firms needing court synchronization and OCR intelligence.",
    price: "₹3,999",
    period: "per user / month (billed annually)",
    cta: "Start free trial",
    href: "/auth/signup?plan=professional",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Firm",
    tagline: "For multi-office firms, chambers, and in-house legal departments.",
    price: "₹7,999",
    period: "per user / month (billed annually)",
    cta: "Book a demo",
    href: "/contact",
    popular: false,
  },
  {
    id: "custom",
    name: "Enterprise",
    tagline: "For large chambers needing bespoke deployment and SLAs.",
    price: "Custom",
    period: "tailored to your firm size",
    cta: "Contact sales",
    href: "/contact",
    popular: false,
  },
];

export const DEFAULT_COMPARE_GROUPS: CompareGroup[] = [
  {
    name: "Matter & Case Management",
    features: [
      {
        name: "Active Matters & Case Records",
        description: "Unlimited case files, petition details, and court jurisdiction logs",
        starter: "Unlimited",
        pro: "Unlimited",
        enterprise: "Unlimited",
      },
      {
        name: "Matter Chronology & Milestone Timeline",
        description: "Unified historical feed of all filings, interim orders, and diary notes",
        starter: true,
        pro: true,
        enterprise: true,
      },
      {
        name: "Confidential Matter Isolation",
        description: "Restrict sensitive matter access strictly to named partners and advocates",
        starter: false,
        pro: true,
        enterprise: true,
      },
      {
        name: "Hierarchical Tags & Urgency Scoring",
        description: "Multi-axis case categorisation by forum, partner, and limitation urgency",
        starter: "Standard",
        pro: "Advanced",
        enterprise: "Custom schemas",
      },
      {
        name: "Custom Client Intake Workflows",
        description: "Standardised matter onboarding forms and conflict-of-interest checks",
        starter: false,
        pro: true,
        enterprise: true,
      },
    ],
  },
  {
    name: "Hearings, Deadlines & eCourts",
    features: [
      {
        name: "National eCourts CNR Sync",
        description: "Automated real-time synchronization with High Courts & District Courts across India",
        starter: false,
        pro: "Daily automated",
        enterprise: "Real-time sync",
      },
      {
        name: "Daily Cause List Change Alerts",
        description: "Instant SMS/email notifications when your matter appears in tomorrow's listing",
        starter: false,
        pro: true,
        enterprise: true,
      },
      {
        name: "Limitation Period Calculators",
        description: "Pre-configured Indian statutory limitation rules with alert escalations",
        starter: "Basic",
        pro: "Comprehensive",
        enterprise: "Custom rulesets",
      },
      {
        name: "Court Hearing Calendar & Diary",
        description: "Centralized firm diary synchronized with Google, Apple, and Outlook calendars",
        starter: true,
        pro: true,
        enterprise: true,
      },
      {
        name: "Daily Advocate Docket",
        description: "Per-lawyer daily morning briefing of appearances and courtroom numbers",
        starter: true,
        pro: true,
        enterprise: true,
      },
    ],
  },
  {
    name: "Documents, OCR & Legal AI",
    features: [
      {
        name: "Encrypted Document Repository",
        description: "AES-256 encrypted storage per matter with folder permissions",
        starter: "10 GB",
        pro: "100 GB",
        enterprise: "Unlimited",
      },
      {
        name: "Scanned PDF OCR & Full-Text Search",
        description: "Instant OCR extraction across bilingual petitions and scanned court orders",
        starter: false,
        pro: true,
        enterprise: "High-volume batch",
      },
      {
        name: "Clause & Precedent Extraction",
        description: "Surface recurring citations, statutory provisions, and winning arguments",
        starter: false,
        pro: true,
        enterprise: "Firm-wide library",
      },
      {
        name: "Automated Document Bundling & Indexing",
        description: "One-click pagination, bookmarks, and court-compliant compilation export",
        starter: "Basic",
        pro: true,
        enterprise: "Dedicated engine",
      },
      {
        name: "Version Control & Document History",
        description: "Restore previous draft versions and trace advocate edits",
        starter: "30 days",
        pro: "Unlimited",
        enterprise: "Immutable audit",
      },
    ],
  },
  {
    name: "Client Collaboration & Portal",
    features: [
      {
        name: "Dedicated Client Portal",
        description: "Branded self-service login for clients to view case progress without calling",
        starter: "Included",
        pro: "Included",
        enterprise: "Included",
      },
      {
        name: "Client Seat Cost",
        description: "Extra cost per client profile or external guest viewer",
        starter: "Free / Unlimited",
        pro: "Free / Unlimited",
        enterprise: "Free / Unlimited",
      },
      {
        name: "Real-Time Matter Status Sharing",
        description: "Selective visibility for next hearing dates, interim orders, and next actions",
        starter: true,
        pro: true,
        enterprise: true,
      },
      {
        name: "Secure Client Document Exchange",
        description: "Clients can upload ID proofs, annexures, and receipts directly to matter files",
        starter: true,
        pro: true,
        enterprise: true,
      },
      {
        name: "Firm-Branded Client Portal Domain",
        description: "Custom subdomain or white-label portal under your firm's web address",
        starter: false,
        pro: "Subdomain",
        enterprise: "Custom domain",
      },
    ],
  },
  {
    name: "Security, Governance & Audit",
    features: [
      {
        name: "Role-Based Access Control (RBAC)",
        description: "Granular permissions for Partners, Senior Advocates, Associates, and Clerks",
        starter: "Standard roles",
        pro: "Custom roles",
        enterprise: "Full policy engine",
      },
      {
        name: "Single Sign-On (SAML / Okta / Azure AD)",
        description: "Enterprise identity provider integration for firm-wide authentication",
        starter: false,
        pro: false,
        enterprise: true,
      },
      {
        name: "Two-Factor Authentication (2FA)",
        description: "TOTP authenticator app enforcement for all firm personnel",
        starter: true,
        pro: true,
        enterprise: "Enforced firm-wide",
      },
      {
        name: "Comprehensive Security Audit Logs",
        description: "Detailed exportable records of file views, downloads, logins, and edits",
        starter: "30 days",
        pro: "1 year",
        enterprise: "Permanent",
      },
      {
        name: "Data Sovereignty (Indian Cloud)",
        description: "All client files, documents, and databases hosted strictly within Indian datacenters",
        starter: true,
        pro: true,
        enterprise: "Dedicated instance",
      },
    ],
  },
  {
    name: "Support, Onboarding & SLAs",
    features: [
      {
        name: "Support Level",
        description: "Direct assistance channels for advocates and chamber managers",
        starter: "Standard email",
        pro: "Priority chat & phone",
        enterprise: "Dedicated manager",
      },
      {
        name: "Onboarding & Data Migration Assistance",
        description: "Assistance importing legacy spreadsheets, Word lists, and existing drive folders",
        starter: "Self-serve guides",
        pro: "Assisted import",
        enterprise: "White-glove migration",
      },
      {
        name: "Uptime SLA Guarantee",
        description: "Guaranteed platform availability backed by formal agreement",
        starter: "99.5%",
        pro: "99.9%",
        enterprise: "99.99% backed",
      },
      {
        name: "Chamber Training Sessions",
        description: "Live workflow walkthroughs for associates, clerks, and front-desk staff",
        starter: "Knowledge base",
        pro: "Quarterly webinar",
        enterprise: "Bespoke on-site",
      },
    ],
  },
];

export function PricingCompare({
  annual = true,
  eyebrow,
  title,
  titleMuted,
  description,
  plans = DEFAULT_COMPARE_PLANS,
  groups = DEFAULT_COMPARE_GROUPS,
  yearlyNote = "Save 20%",
  className,
}: PricingCompareProps) {
  const [activeMobilePlan, setActiveMobilePlan] = useState<"starter" | "pro" | "enterprise" | "custom">("pro");
  const [hoveredPlan, setHoveredPlan] = useState<string | null>("pro");

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g, idx) => [g.name, idx === 0]))
  );

  const toggleGroup = (name: string) => {
    setOpenGroups((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const activePlans = React.useMemo(() => {
    if (plans !== DEFAULT_COMPARE_PLANS) return plans;
    return [
      {
        ...DEFAULT_COMPARE_PLANS[0],
        price: "Free",
        period: annual ? "per user / month (billed annually)" : "per user / month (billed monthly)",
      },
      {
        ...DEFAULT_COMPARE_PLANS[1],
        price: annual ? "₹3,999" : "₹4,999",
        period: annual ? "per user / month (billed annually)" : "per user / month (billed monthly)",
      },
      {
        ...DEFAULT_COMPARE_PLANS[2],
        price: annual ? "₹7,999" : "₹9,999",
        period: annual ? "per user / month (billed annually)" : "per user / month (billed monthly)",
      },
      DEFAULT_COMPARE_PLANS[3],
    ];
  }, [plans, annual]);

  const renderValue = (val: boolean | string, isPro: boolean = false) => {
    if (typeof val === "boolean") {
      return val ? (
        <span className="inline-flex items-center justify-center size-6 rounded-full bg-[#17324D]/5 text-[#17324D]">
          <Check className="size-4 text-[#B48652]" aria-label="Included" />
        </span>
      ) : (
        <span className="inline-flex items-center justify-center size-6 text-[#657078]/40">
          <Minus className="size-3.5" aria-label="Not included" />
        </span>
      );
    }

    return (
      <span
        className={cn(
          "inline-block text-xs font-medium px-2 py-0.5 rounded",
          isPro
            ? "bg-[#17324D]/10 text-[#17324D] font-semibold"
            : "text-[#111820]"
        )}
      >
        {val}
      </span>
    );
  };

  const selectedMobilePlan = activePlans.find((p) => p.id === activeMobilePlan) || activePlans[1];

  return (
    <section suppressHydrationWarning className={cn("border-b border-[#D8DDD9] bg-[#F6F5F0] pt-6 pb-20 lg:pb-24 font-sans relative overflow-hidden", className)}>
      {/* Prestige UI dune horizon subtle radial atmospheric background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(180,134,82,0.08),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Section Header (if provided) */}
        {(title || eyebrow) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="mx-auto mb-12 sm:mb-16 max-w-3xl space-y-3.5 text-center"
          >
            {eyebrow && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] shadow-xs">
                <Sparkles className="size-3 text-[#B48652]" />
                <span>{eyebrow}</span>
              </div>
            )}
            {title && (
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal leading-[1.1] text-[#111820]">
                {title}{" "}
                {titleMuted && <span className="text-[#657078] font-serif font-normal">{titleMuted}</span>}
              </h2>
            )}
            {description && (
              <p className="text-sm sm:text-base text-[#657078] max-w-2xl mx-auto leading-relaxed">
                {description}
              </p>
            )}
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* MOBILE VIEW (< lg): Tabbed Plan Switcher with 2-Column Comparison   */}
        {/* ==================================================================== */}
        <div className="block lg:hidden">
          {/* Mobile Plan Selector Tabs */}
          <div className="mb-6 flex rounded-lg border border-[#D8DDD9] bg-white p-1 shadow-xs">
            {activePlans.map((p) => {
              const isActive = activeMobilePlan === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveMobilePlan(p.id)}
                  className={cn(
                    "flex-1 py-2.5 px-2 text-xs font-medium rounded-md transition-all text-center cursor-pointer",
                    isActive
                      ? "bg-[#17324D] text-white font-semibold shadow-xs"
                      : "text-[#657078] hover:text-[#111820]"
                  )}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span>{p.name}</span>
                    {p.popular && (
                      <span className={cn(
                        "text-[9px] px-1 py-0.2 rounded font-bold uppercase",
                        isActive ? "bg-[#B48652] text-white" : "bg-[#B48652]/15 text-[#B48652]"
                      )}>
                        ★
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Mobile Plan Summary Card */}
          <div
            className={cn(
              "mb-8 rounded-lg border p-6 shadow-sm transition-all",
              selectedMobilePlan.popular
                ? "bg-[#17324D] text-white border-[#17324D]"
                : "bg-white text-[#111820] border-[#D8DDD9]"
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className={cn(
                  "text-xs font-semibold uppercase tracking-wider",
                  selectedMobilePlan.popular ? "text-[#B48652]" : "text-[#B48652]"
                )}>
                  Selected Plan
                </span>
                <h3 className={cn(
                  "font-serif text-2xl font-normal mt-0.5",
                  selectedMobilePlan.popular ? "!text-white" : "text-[#111820]"
                )}>
                  {selectedMobilePlan.name}
                </h3>
              </div>
              <div className="text-right">
                <div className={cn(
                  "font-serif text-2xl font-normal",
                  selectedMobilePlan.popular ? "!text-white" : "text-[#111820]"
                )}>
                  {selectedMobilePlan.price}
                </div>
                <div className={cn(
                  "text-[11px]",
                  selectedMobilePlan.popular ? "text-white/75" : "text-[#657078]"
                )}>
                  {selectedMobilePlan.period}
                </div>
              </div>
            </div>
            <p className={cn(
              "mt-2 text-xs leading-relaxed",
              selectedMobilePlan.popular ? "text-white/80" : "text-[#657078]"
            )}>
              {selectedMobilePlan.tagline}
            </p>
            <div className={cn("mt-4 pt-4 border-t", selectedMobilePlan.popular ? "border-white/15" : "border-[#D8DDD9]")}>
              <Link
                href={selectedMobilePlan.href}
                className={cn(
                  "w-full inline-flex items-center justify-center py-2.5 px-4 rounded-md text-xs font-semibold transition-all shadow-xs cursor-pointer",
                  selectedMobilePlan.popular
                    ? "bg-white text-[#17324D] hover:bg-[#F6F5F0]"
                    : "border border-[#111820] text-[#111820] hover:bg-[#E8EFF3]"
                )}
              >
                <span>{selectedMobilePlan.cta}</span>
                <ArrowRight className="ml-1.5 size-3.5 text-[#B48652]" />
              </Link>
            </div>
          </div>

          {/* Mobile Feature Accordion / Table */}
          <div className="space-y-4">
            {groups.map((group) => {
              const isExpanded = openGroups[group.name] ?? true;
              const panelId = `pricing-group-${group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <div
                  key={group.name}
                  className="rounded-lg border border-[#D8DDD9] bg-white shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleGroup(group.name)}
                    className="w-full border-b border-[#D8DDD9] bg-[#F6F5F0] px-4 py-3 font-medium text-xs text-[#17324D] uppercase tracking-wider flex items-center justify-between gap-2 cursor-pointer text-left"
                  >
                    <span>{group.name}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-[#17324D] shrink-0 transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                  {isExpanded && (
                    <div id={panelId} className="divide-y divide-[#D8DDD9]">
                  {group.features.map((feature) => {
                    const planVal = feature[activeMobilePlan];
                    return (
                      <div
                        key={feature.name}
                        className="p-4 flex items-center justify-between gap-4"
                      >
                        <div className="pr-2">
                          <span className="block text-xs font-medium text-[#111820]">
                            {feature.name}
                          </span>
                          {feature.description && (
                            <span className="block text-[11px] text-[#657078] mt-0.5 leading-tight">
                              {feature.description}
                            </span>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          {renderValue(planVal ?? feature.enterprise, activeMobilePlan === "pro")}
                        </div>
                      </div>
                    );
                  })}
                  </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* DESKTOP VIEW (lg+): Full Side-by-Side Comparison Matrix with Hover  */}
        {/* ==================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
          className="hidden lg:block rounded-lg border border-[#D8DDD9] bg-white shadow-sm overflow-hidden"
        >
          {/* Table Header: Plan Summaries & Actions */}
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] border-b border-[#D8DDD9] bg-white">
            {/* Feature Column Header */}
            <div className="p-6 flex flex-col justify-end bg-white">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                Platform Capabilities
              </span>
              <span className="font-serif text-2xl font-normal text-[#111820] mt-1">
                Full Plan Matrix
              </span>
              <span className="text-xs text-[#657078] mt-1">
                All features include Indian cloud residency and bank-grade data security.
              </span>
            </div>

            {/* Plans Columns Header */}
            {activePlans.map((p) => {
              const isHovered = hoveredPlan === p.id;
              const isPro = p.popular;

              return (
                <div
                  key={p.id}
                  onMouseEnter={() => setHoveredPlan(p.id)}
                  className={cn(
                    "flex-1 p-6 flex flex-col justify-between border-l border-[#D8DDD9] transition-colors relative",
                    isPro
                      ? "bg-[#17324D] text-white"
                      : "bg-white text-[#111820]",
                    !isPro && isHovered && "bg-[#F6F5F0]/60"
                  )}
                >
                  {isPro && (
                    <div className="absolute top-0 inset-x-0 h-1 bg-[#B48652]" />
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className={cn(
                        "font-serif text-xl font-normal",
                        isPro ? "!text-white" : "text-[#111820]"
                      )}>
                        {p.name}
                      </span>
                      {isPro && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#B48652] text-white">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-2">
                      <span className={cn(
                        "font-serif text-2xl font-normal",
                        isPro ? "!text-white" : "text-[#111820]"
                      )}>
                        {p.price}
                      </span>
                      <span className={cn(
                        "block text-[11px] mt-0.5",
                        isPro ? "text-white/75" : "text-[#657078]"
                      )}>
                        {p.period}
                      </span>
                    </div>
                    <p className={cn(
                      "mt-2 text-[11px] line-clamp-2",
                      isPro ? "text-white/80" : "text-[#657078]"
                    )}>
                      {p.tagline}
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      href={p.href}
                      className={cn(
                        "w-full inline-flex items-center justify-center py-2 px-3 rounded-md text-xs font-semibold transition-all shadow-xs cursor-pointer",
                        isPro
                          ? "bg-white text-[#17324D] hover:bg-[#F6F5F0]"
                          : "border border-[#111820] text-[#111820] hover:bg-[#E8EFF3]"
                      )}
                    >
                      <span>{p.cta}</span>
                      <ArrowRight className="ml-1 size-3 text-[#B48652]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feature Groups & Rows */}
          {groups.map((group) => {
            const isOpen = !!openGroups[group.name];
            return (
            <div key={group.name} className="border-b border-[#D8DDD9] last:border-b-0">
              {/* Category Header Row */}
              <button
                type="button"
                onClick={() => toggleGroup(group.name)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between bg-[#F6F5F0]/80 hover:bg-[#F6F5F0] border-b border-[#D8DDD9] px-6 py-3.5 text-left transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#17324D]">
                  {group.name}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 text-[#17324D] transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              {/* Rows */}
              {isOpen && (
              <div className="divide-y divide-[#D8DDD9]">
                {group.features.map((feature) => (
                  <div
                    key={feature.name}
                    className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] text-xs transition-colors hover:bg-[#F6F5F0]/40"
                  >
                    {/* Feature Label & Description */}
                    <div className="p-4 sm:px-6">
                      <span className="font-medium text-[#111820] block">
                        {feature.name}
                      </span>
                      {feature.description && (
                        <span className="text-[11px] text-[#657078] block mt-0.5 leading-snug">
                          {feature.description}
                        </span>
                      )}
                    </div>

                    {/* Starter */}
                    <div
                      onMouseEnter={() => setHoveredPlan("starter")}
                      className={cn(
                        "p-4 border-l border-[#D8DDD9] flex items-center justify-center text-center transition-colors",
                        hoveredPlan === "starter" && "bg-[#17324D]/[0.02]"
                      )}
                    >
                      {renderValue(feature.starter, false)}
                    </div>

                    {/* Professional (Popular Column) */}
                    <div
                      onMouseEnter={() => setHoveredPlan("pro")}
                      className={cn(
                        "p-4 border-l border-[#D8DDD9] flex items-center justify-center text-center transition-colors bg-[#B48652]/[0.02]",
                        hoveredPlan === "pro" && "bg-[#B48652]/[0.05]"
                      )}
                    >
                      {renderValue(feature.pro, true)}
                    </div>

                    {/* Enterprise */}
                    <div
                      onMouseEnter={() => setHoveredPlan("enterprise")}
                      className={cn(
                        "p-4 border-l border-[#D8DDD9] flex items-center justify-center text-center transition-colors",
                        hoveredPlan === "enterprise" && "bg-[#17324D]/[0.02]"
                      )}
                    >
                      {renderValue(feature.enterprise, false)}
                    </div>

                    {/* Custom */}
                    <div
                      onMouseEnter={() => setHoveredPlan("custom")}
                      className={cn(
                        "p-4 border-l border-[#D8DDD9] flex items-center justify-center text-center transition-colors",
                        hoveredPlan === "custom" && "bg-[#17324D]/[0.02]"
                      )}
                    >
                      {renderValue(feature.custom ?? feature.enterprise, false)}
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export function Example() {
  return <PricingCompare />;
}

export default PricingCompare;
