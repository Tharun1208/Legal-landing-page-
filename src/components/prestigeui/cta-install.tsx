"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Building2 } from "lucide-react";
import { cn } from "@/utils/cn";

export interface CtaInstallProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  features?: string[];
  primaryActionLabel?: string;
  primaryActionHref?: string;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  className?: string;
}

const DEFAULT_FEATURES = [
  "Matter-centric workspace ready in 2 minutes",
  "Automated eCourts CNR hearing & cause-list sync",
  "Strict role-based access & dedicated client portal",
];

/**
 * Deterministic Risograph Halftone Screen
 * Fixed 1-decimal rounding completely avoids float precision hydration mismatches between SSR & client.
 */
function RisographHalftone() {
  const dots = useMemo(() => {
    const list: { cx: number; cy: number; r: number }[] = [];
    const cols = 48;
    const rows = 28;

    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1);
        const cx = Math.round(c * 14 + 8);
        const cy = Math.round(r * 14 + 8);

        const progress = Math.pow(u, 1.45);
        const verticalSpread = 1 - Math.pow(Math.abs(v - 0.5) * 1.25, 2) * 0.35;
        let radius = progress * 7.4 * Math.max(0.2, verticalSpread);

        if (u < 0.3) {
          const hash = ((c * 37 + r * 91) % 100) / 100;
          if (u > 0.08 && hash > 0.6) {
            radius = 1.1;
          } else {
            radius = 0;
          }
        }

        if (radius > 0.7) {
          list.push({ cx, cy, r: Math.round(Math.min(radius, 8.8) * 10) / 10 });
        }
      }
    }
    return list;
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 w-[62%] sm:w-[58%] lg:w-[52%] overflow-hidden select-none"
      suppressHydrationWarning
    >
      <svg
        viewBox="0 0 680 392"
        preserveAspectRatio="none"
        className="size-full"
        aria-hidden="true"
        suppressHydrationWarning
      >
        <defs>
          <linearGradient id="terracotta-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="68%" stopColor="#D8582B" stopOpacity="0" />
            <stop offset="92%" stopColor="#D8582B" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#D8582B" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Halftone Dot Array */}
        <g fill="#D8582B" suppressHydrationWarning>
          {dots.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} />
          ))}
        </g>

        {/* Solid Terracotta Bleed on Far Right */}
        <rect x="0" y="0" width="680" height="392" fill="url(#terracotta-fade)" />
      </svg>
    </div>
  );
}

export function CtaInstall({
  eyebrow = "Chambers Onboarding · Instant Setup",
  title = "Bring the next matter into focus.",
  subtitle = "Start free, add your first matter, and invite the people who need to see it. Everything around a matter stays connected, from the first client record to the final hearing order.",
  features = DEFAULT_FEATURES,
  primaryActionLabel = "Start free workspace",
  primaryActionHref = "/login?mode=signup",
  secondaryActionLabel = "See the platform",
  secondaryActionHref = "/platform",
  className,
}: CtaInstallProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#F6F3EC] p-8 sm:p-12 lg:p-16 border border-black/[0.06] shadow-[0_2px_16px_rgba(0,0,0,0.03)] selection:bg-[#D8582B]/20 selection:text-[#18181B]",
        className
      )}
    >
      {/* ── Terracotta Halftone Risograph Background on Right ── */}
      <RisographHalftone />

      {/* ── Left Content Area ── */}
      <div className="relative z-10 max-w-2xl space-y-7 sm:space-y-8">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] border border-black/[0.08] text-[11px] font-semibold text-[#18181B]/80 uppercase tracking-wider">
          <Sparkles className="size-3 text-[#D8582B]" />
          <span>{eyebrow}</span>
        </div>

        {/* Headings */}
        <div className="space-y-2 sm:space-y-3">
          <h2 className="font-gambetta text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight text-[#111111] leading-[1.12]">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#18181B]/75 leading-relaxed max-w-xl font-general">
            {subtitle}
          </p>
        </div>

        {/* ── Feature Highlights (Replacing the package-manager terminal) ── */}
        <div className="space-y-2.5 pt-1">
          {features.map((feat) => (
            <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#18181B]/85 font-medium">
              <CheckCircle2 className="size-4 text-[#D8582B] shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* ── Bottom Actions (Start Free + See Platform) ── */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
          {/* Primary Action Button */}
          <Link
            href={primaryActionHref}
            className="inline-flex items-center gap-2.5 bg-[#0B0D11] hover:bg-black text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-sm transition-all group active:scale-[0.98]"
          >
            <span>{primaryActionLabel}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Secondary Action Link */}
          <Link
            href={secondaryActionHref}
            className="inline-flex items-center gap-2 bg-white/70 hover:bg-white text-[#18181B] border border-black/[0.1] px-5 py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.98] shadow-xs"
          >
            <Building2 className="size-4 text-[#18181B]/70" />
            <span>{secondaryActionLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Example() {
  return <CtaInstall />;
}

export default CtaInstall;
