"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, ShieldCheck, Mail } from "lucide-react";
import { BrandMark } from "./prestige-brand";
import { cn } from "@/utils/cn";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterWordmarkProps {
  wordmark?: string;
  brandName?: string;
  brandTagline?: string;
  columns?: FooterColumn[];
  newsletterTitle?: string;
  newsletterDescription?: string;
  statusText?: string;
  copyrightText?: string;
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Matter Workspace", href: "/platform" },
      { label: "eCourts CNR Sync", href: "/platform" },
      { label: "Hearing Docket", href: "/platform" },
      { label: "Document OCR & AI", href: "/platform" },
      { label: "Client Portal", href: "/solutions#client" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Managing Partners", href: "/solutions#partner" },
      { label: "Trial Advocates", href: "/solutions#advocate" },
      { label: "Associates & Interns", href: "/solutions#associate" },
      { label: "In-House Legal", href: "/solutions#client" },
      { label: "Independent Chambers", href: "/solutions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Firm Setup Guide", href: "/resources" },
      { label: "Cause List Tracking", href: "/resources" },
      { label: "Privilege Boundaries", href: "/resources" },
      { label: "Security Whitepaper", href: "/resources" },
      { label: "Autumn 2026 Release", href: "/resources" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Zobay", href: "/company" },
      { label: "Leadership & Counsel", href: "/company" },
      { label: "Practice Areas", href: "/practices" },
      { label: "support.legal@zobay.in", href: "mailto:support.legal@zobay.in" },
      { label: "+91 98450 66216", href: "tel:+919845066216" },
    ],
  },
];

export function FooterWordmark({
  wordmark = "ZOBAY LEGAL",
  brandName = "Zobay Legal",
  brandTagline = "The legal workspace built around your firm’s matters. Connecting clients, dockets, eCourts updates, and documents in one verified environment.",
  columns = DEFAULT_COLUMNS,
  newsletterTitle = "From the Chamber Desk",
  newsletterDescription = "Practical insights on legal operations, court registries, and digital matter governance. Sent twice monthly.",
  statusText = "All Court Integrations Operational · High Court Sync Active",
  copyrightText = "© 2026 Zobay Legal Technologies LLP. All rights reserved.",
  className,
}: FooterWordmarkProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3500);
      setEmail("");
    }
  };

  return (
    <footer
      className={cn(
        "relative overflow-hidden bg-[#F6F5F0] text-[#111820] border-t border-[#D8DDD9] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]",
        className
      )}
    >
      {/* ── Top Main Footer Area ── */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-16 sm:pt-20 lg:pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#D8DDD9]">
          {/* Brand Info & Newsletter (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-7">
            {/* Logo */}
            <div className="space-y-3.5">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <BrandMark className="size-6 text-[#111820] transition-transform group-hover:scale-105" />
                <span className="font-gambetta text-2xl font-bold tracking-tight text-[#111820]">
                  {brandName}
                </span>
              </Link>
              <p className="text-sm text-[#111820]/70 leading-relaxed max-w-sm">
                {brandTagline}
              </p>
            </div>

            {/* Newsletter Subscription Card */}
            <div className="p-5 rounded-lg bg-white border border-[#D8DDD9] shadow-xs space-y-3 max-w-md">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                  <Sparkles className="size-3 text-[#B48652]" />
                  <span>{newsletterTitle}</span>
                </div>
                <p className="text-xs text-[#657078] leading-relaxed">
                  {newsletterDescription}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                <div className="relative flex-1">
                  <Mail className="size-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter advocate or chamber email..."
                    required
                    className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-[#D8DDD9] rounded-md text-xs text-[#111820] placeholder:text-stone-400 focus:outline-none focus:border-[#17324D] focus:bg-white transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 px-4 py-2 bg-[#17324D] hover:bg-[#10263B] text-white text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                >
                  {subscribed ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" />
                      <span>Joined</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="size-3" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Live Operational System Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#D8DDD9] shadow-2xs text-xs text-[#111820]/75 font-mono">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11.5px]">{statusText}</span>
            </div>
          </div>

          {/* Navigation Links Columns (Right 7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title} className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-[#111820]/70 hover:text-[#111820] transition-colors hover:underline decoration-stone-300 underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mid Bottom Sub-bar: Legal, Security & Copyright ── */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#111820]/60">
          <div>{copyrightText}</div>
          <div className="flex items-center gap-5 text-xs text-[#111820]/70">
            <Link href="/privacy" className="hover:text-[#111820] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-stone-300">·</span>
            <Link href="/terms" className="hover:text-[#111820] transition-colors">
              Terms of Engagement
            </Link>
            <span className="text-stone-300">·</span>
            <Link href="/platform" className="hover:text-[#111820] transition-colors flex items-center gap-1">
              <ShieldCheck className="size-3.5 text-[#B48652]" />
              <span>SOC 2 Type II</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Signature Giant Prestige Wordmark ── */}
      <div className="relative w-full overflow-hidden select-none pointer-events-none pb-3 sm:pb-6 pt-4 border-t border-[#D8DDD9]/50 flex items-center justify-center px-4">
        <div className="w-full text-center font-serif font-normal text-[11vw] sm:text-[11.8vw] md:text-[12.2vw] lg:text-[12.5vw] leading-[0.84] tracking-tight text-[#111820]/[0.055] uppercase whitespace-nowrap [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]">
          {wordmark}
        </div>
      </div>
    </footer>
  );
}

export function Example() {
  return <FooterWordmark />;
}

export default FooterWordmark;
