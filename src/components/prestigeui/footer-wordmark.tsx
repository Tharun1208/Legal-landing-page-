"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, ShieldCheck, Mail } from "lucide-react";
import { BrandMark } from "./prestige-brand";
import { cn } from "@/utils/cn";

/* Brand icons (lucide-react no longer ships social logos) */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4.5" width="20" height="15" rx="4.5" />
      <path d="M10 8.5v7l6-3.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.25h3.96V21H3V9.25Zm6.5 0h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-3.96v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.19 1.45-2.19 2.96V21H9.5V9.25Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.28-.04-1.24-.12-2.36-.12-2.34 0-3.94 1.43-3.94 4.05v2.26H7.7V13h2.7v8h3.1Z" />
    </svg>
  );
}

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

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: InstagramIcon },
  { label: "YouTube", href: "https://www.youtube.com/", icon: YoutubeIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: LinkedinIcon },
  { label: "Facebook", href: "https://www.facebook.com/", icon: FacebookIcon },
] as const;

export function FooterWordmark({
  wordmark = "ZOBAY LEGAL",
  brandName = "Zobay Legal",
  brandTagline = "The legal workspace built around your firm’s matters. Connecting clients, dockets, eCourts updates, and documents in one verified environment.",
  columns = DEFAULT_COLUMNS,
  copyrightText = "© 2026 Zobay Legal Technologies LLP. All rights reserved.",
  className,
}: FooterWordmarkProps) {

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
          {/* Brand Info (Left 5 Cols) */}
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

            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#D8DDD9] bg-white/60 text-[#111820]/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B48652]/50 hover:bg-[#111820] hover:text-[#F6F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B48652]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F0]"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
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
      <div className="relative w-full overflow-hidden select-none pointer-events-none pb-3 sm:pb-6 pt-4 flex items-center justify-center px-4">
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
