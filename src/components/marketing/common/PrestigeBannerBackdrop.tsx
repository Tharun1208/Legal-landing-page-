"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export type BannerVariant =
  | "aurora-grid"
  | "spotlight-beams"
  | "horizon-mesh"
  | "editorial-stripes"
  | "concentric-seal";

export interface PrestigeBannerBackdropProps {
  /** Switch between the animated editorial backdrop and the original photo banner */
  mode?: "animated" | "photo";
  /** Visual & color-theory style per page */
  variant?: BannerVariant;
  /** Preserved original photo path so switching back to `mode="photo"` is instant */
  photoSrc?: string;
  photoAlt?: string;
  photoClassName?: string;
  scrimClassName?: string;
  className?: string;
}

export function PrestigeBannerBackdrop({
  mode = "animated",
  variant = "aurora-grid",
  photoSrc,
  photoAlt = "Zobay Legal workspace",
  photoClassName,
  scrimClassName,
  className,
}: PrestigeBannerBackdropProps) {
  if (mode === "photo" && photoSrc) {
    return (
      <div className={cn("absolute inset-0 z-0 pointer-events-none select-none", className)} aria-hidden="true">
        <img
          src={photoSrc}
          alt={photoAlt}
          className={cn("w-full h-full object-cover object-center", photoClassName)}
        />
        <div className={cn("absolute inset-0 bg-black/55", scrimClassName)} />
      </div>
    );
  }

  return (
    <div
      className={cn("absolute inset-0 z-0 overflow-hidden pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      {/* 1. AURORA GRID (PreFooterCTA) — Midnight Indigo-Navy bridging into the #0B1622 footer */}
      {variant === "aurora-grid" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_70%_at_50%_0%,#17324D_0%,#0E1E2E_58%,#0B1622_100%)]" />
          <motion.div
            animate={{
              x: [0, 36, -20, 0],
              y: [0, -24, 16, 0],
              scale: [1, 1.08, 0.96, 1],
              opacity: [0.6, 0.85, 0.65, 0.6],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[660px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(180,134,82,0.28)_0%,rgba(216,167,107,0.1)_45%,transparent_75%)] blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -30, 24, 0],
              y: [0, 20, -18, 0],
              scale: [1, 0.94, 1.06, 1],
              opacity: [0.5, 0.75, 0.55, 0.5],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-28 left-1/4 w-[580px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(43,91,132,0.45)_0%,rgba(23,50,77,0.18)_50%,transparent_75%)] blur-3xl"
          />
          <div
            className="absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_45%,black_25%,transparent_100%)]"
            style={{
              backgroundSize: "48px 48px",
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
            }}
          />
          <motion.div
            animate={{ x: ["-35%", "35%", "-35%"], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D8A76B]/55 to-transparent"
          />
        </>
      )}

      {/* 2. SPOTLIGHT BEAMS + DOT MATRIX (Features Page) — Cool Royal Slate-Navy + Crisp Brass */}
      {variant === "spotlight-beams" && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#102438_0%,#17324D_50%,#1E4266_100%)]" />
          {/* Crisp dot-matrix workspace grid */}
          <div
            className="absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_30%,transparent_100%)]"
            style={{
              backgroundSize: "24px 24px",
              backgroundImage: "radial-gradient(rgba(216,167,107,0.24) 1.2px, transparent 1.2px)",
            }}
          />
          {/* Sweeping diagonal warm-brass spotlight beam */}
          <motion.div
            animate={{ x: ["-18%", "18%", "-18%"], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-36 left-1/2 -translate-x-1/2 w-[560px] h-[540px] rotate-12 bg-[linear-gradient(180deg,rgba(216,167,107,0.28)_0%,rgba(59,115,168,0.16)_55%,transparent_100%)] blur-3xl"
          />
          {/* Cool cyan-slate accent glow */}
          <motion.div
            animate={{ x: ["14%", "-14%", "14%"], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-28 right-1/4 w-[500px] h-[360px] -rotate-12 bg-[radial-gradient(circle,rgba(96,165,250,0.22)_0%,transparent_70%)] blur-3xl"
          />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D8A76B]/50 to-transparent" />
        </>
      )}

      {/* 3. HORIZON MESH + ARCHITECTURAL COLUMNS (Pricing Page) — Warm Obsidian Charcoal + Gold */}
      {variant === "horizon-mesh" && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#141312_0%,#1D1915_55%,#261F17_100%)]" />
          {/* Vertical architectural column hairlines echoing the 4-plan pricing matrix */}
          <div
            className="absolute inset-0 opacity-75 [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%,black_85%,transparent_100%)]"
            style={{
              backgroundSize: "72px 100%",
              backgroundImage: "linear-gradient(to right, rgba(216,167,107,0.08) 1px, transparent 1px)",
            }}
          />
          {/* Rising warm gold horizon arch */}
          <motion.div
            animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.85, 0.55] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[860px] h-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(216,167,107,0.34)_0%,rgba(180,134,82,0.14)_45%,transparent_75%)] blur-3xl"
          />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D8A76B]/30 to-transparent" />
        </>
      )}

      {/* 4. EDITORIAL LEDGER LINES + READING LAMP (Resources Page) — Deep Library Forest Green + Brass */}
      {variant === "editorial-stripes" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_85%_at_50%_0%,#1B3D34_0%,#112922_58%,#0B1C17_100%)]" />
          {/* Fine horizontal ruled-ledger lines (legal library stationery) */}
          <div
            className="absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,black_25%,transparent_100%)]"
            style={{
              backgroundSize: "100% 34px",
              backgroundImage: "linear-gradient(to bottom, rgba(216,167,107,0.09) 1px, transparent 1px)",
            }}
          />
          {/* Warm overhead reading-lamp spotlight */}
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.82, 0.55] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[580px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,167,107,0.26)_0%,rgba(180,134,82,0.09)_50%,transparent_75%)] blur-3xl"
          />
          {/* Subtle brass framing corner hairlines */}
          <div className="absolute top-6 left-6 sm:left-10 w-10 h-10 border-t border-l border-[#D8A76B]/35" />
          <div className="absolute top-6 right-6 sm:right-10 w-10 h-10 border-t border-r border-[#D8A76B]/35" />
        </>
      )}

      {/* 5. CONCENTRIC JUDICIAL SEAL RINGS (About Page) — Heritage Oxblood / Burgundy + Brass */}
      {variant === "concentric-seal" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3A1B24_0%,#241118_55%,#160A0E_100%)]" />
          {/* Concentric rotating brass & parchment rings centered behind the hero copy */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[#D8A76B]/35"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-10 rounded-full border border-[#F6F5F0]/15"
            />
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.55, 0.8, 0.55] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-20 rounded-full border border-[#D8A76B]/40 bg-[radial-gradient(circle,rgba(216,167,107,0.2)_0%,transparent_70%)]"
            />
            <div className="absolute inset-32 rounded-full border border-[#F6F5F0]/10" />
          </div>
          {/* Left copy protection vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#160A0E]/85 via-[#241118]/45 to-transparent" />
        </>
      )}

      {/* Soft edge vignette for crisp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
    </div>
  );
}

export default PrestigeBannerBackdrop;
