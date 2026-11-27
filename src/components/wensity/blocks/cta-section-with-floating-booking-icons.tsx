"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Video,
  Users,
  Sparkles,
  ArrowRight,
  Shield,
  Scale,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/utils/cn";

export interface FloatingBookingIconItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  position: string; // Tailwind absolute position classes
  badgeColor?: string;
  delay?: number;
  duration?: number;
}

export interface CtaSectionWithFloatingBookingIconsProps {
  badgeText?: string;
  title?: string;
  description?: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  trustFeatures?: string[];
  floatingItems?: FloatingBookingIconItem[];
  className?: string;
}

const DEFAULT_FLOATING_ITEMS: FloatingBookingIconItem[] = [
  {
    id: "calendar-sync",
    icon: Calendar,
    title: "Court Calendar Sync",
    subtitle: "High Court Bench 04",
    position: "top-10 left-[4%] lg:left-[8%]",
    badgeColor: "text-blue-600 bg-blue-50 border-blue-200/80",
    delay: 0,
    duration: 5.2,
  },
  {
    id: "counsel-demo",
    icon: Video,
    title: "1-on-1 Counsel Advisory",
    subtitle: "Senior Partner Slot",
    position: "top-14 right-[4%] lg:right-[8%]",
    badgeColor: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    delay: 0.8,
    duration: 6.0,
  },
  {
    id: "chamber-slot",
    icon: Clock,
    title: "Instant Chamber Setup",
    subtitle: "Ready in 2 mins",
    position: "bottom-12 left-[6%] lg:left-[11%]",
    badgeColor: "text-amber-700 bg-amber-50 border-amber-200/80",
    delay: 1.4,
    duration: 5.6,
  },
  {
    id: "privilege-pass",
    icon: Shield,
    title: "Client Privilege Portal",
    subtitle: "End-to-End Encrypted",
    position: "bottom-14 right-[6%] lg:right-[11%]",
    badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
    delay: 0.4,
    duration: 5.8,
  },
];

export function CtaSectionWithFloatingBookingIcons({
  badgeText = "Instant Scheduling & Chamber Onboarding",
  title = "Bring the next matter into focus.",
  description = "Set up your firm in minutes. Invite your team when you're ready. Everything around a matter stays connected, from the first client record to the final hearing order.",
  primaryAction = {
    label: "Start free workspace",
    href: "/login?mode=signup",
  },
  secondaryAction = {
    label: "Explore platform & dockets",
    href: "/platform",
  },
  trustFeatures = [
    "No credit card required",
    "Automated eCourts CNR sync",
    "Setup takes under 2 minutes",
  ],
  floatingItems = DEFAULT_FLOATING_ITEMS,
  className,
}: CtaSectionWithFloatingBookingIconsProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-[#F0F5FA] via-[#EAF2F8]/70 to-white py-24 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 border-y border-blue-100/70 font-sans selection:bg-blue-600/15 selection:text-slate-900",
        className
      )}
    >
      {/* ── Soft Ambient Background Glow ── */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[400px] bg-blue-400/12 blur-[130px] rounded-full select-none"
        aria-hidden="true"
      />

      {/* ── Floating Booking Icons Layer ── */}
      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto hidden md:block select-none"
        aria-hidden="true"
      >
        {floatingItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ y: 0 }}
              animate={{
                y: [-6, 6, -6],
                rotate: [-0.8, 0.8, -0.8],
              }}
              transition={{
                duration: item.duration || 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay || 0,
              }}
              className={cn(
                "absolute flex items-center gap-3 p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)]",
                item.position
              )}
            >
              <div
                className={cn(
                  "size-10 rounded-xl border flex items-center justify-center shrink-0",
                  item.badgeColor || "text-blue-600 bg-blue-50 border-blue-100"
                )}
              >
                <Icon className="size-5" />
              </div>
              <div className="text-left pr-1.5">
                <div className="text-xs font-semibold text-slate-800 leading-tight">
                  {item.title}
                </div>
                {item.subtitle && (
                  <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                    {item.subtitle}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Center Content Column ── */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 sm:space-y-7">
        {/* Badge */}
        {badgeText && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200/80 text-blue-700 text-xs font-semibold tracking-wide shadow-xs">
            <Sparkles className="size-3.5 text-blue-600" />
            <span>{badgeText}</span>
          </div>
        )}

        {/* Heading */}
        <h2 className="font-gambetta text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal tracking-tight text-slate-900 leading-[1.12]">
          {title}
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          {description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] group cursor-pointer"
            >
              <span>{primaryAction.label}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm border border-slate-200 shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <Scale className="size-4 text-slate-500" />
              <span>{secondaryAction.label}</span>
            </Link>
          )}
        </div>

        {/* Micro Trust Text / Guarantees */}
        {trustFeatures && trustFeatures.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-4 text-xs text-slate-500">
            {trustFeatures.map((feat, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-blue-600" />
                <span>{feat}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Example() {
  return <CtaSectionWithFloatingBookingIcons />;
}

export default CtaSectionWithFloatingBookingIcons;
