"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  const framerEase = [0.22, 1, 0.36, 1] as const;

  const wordVariants = {
    hidden: { opacity: 0.001, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.08 * i,
        duration: 1.2,
        ease: framerEase,
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-white min-h-[720px] lg:h-[840px] flex flex-col justify-between pt-8 pb-10 border-b border-stone-200">
      {/* ── Giant Background Watermark at bottom across the screen ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 2, ease: framerEase }}
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full text-center font-serif font-normal text-[18vw] leading-[0.76] tracking-[-0.04em] text-stone-900/[0.035] uppercase z-0 whitespace-nowrap overflow-hidden pb-4"
        aria-hidden="true"
      >
        WORKSPACE
      </motion.div>

      {/* ── Exact Framer Anchor System: Shared Center Anchor at 64% ── */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        {/* Anchor point at 50% on mobile, 64% on desktop */}
        <div className="absolute top-0 bottom-0 left-1/2 lg:left-[64%] w-px">
          {/* Rotating Seal Halo: centered on anchor, 102px from top, 522px wide on desktop */}
          <div className="absolute top-[80px] sm:top-[90px] lg:top-[102px] -translate-x-1/2 w-[340px] sm:w-[420px] lg:w-[522px] aspect-square z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1.8, ease: framerEase }}
              className="w-full h-full"
            >
              <svg viewBox="0 0 400 400" aria-hidden="true" className="w-full h-full block overflow-visible">
                <defs>
                  <path id="seal-path" d="M200,200 m-168,0 a168,168 0 1,1 336,0 a168,168 0 1,1 -336,0" />
                </defs>
                <style>{`
                  @keyframes seal-spin { to { transform: rotate(360deg); } }
                `}</style>
                <circle cx="200" cy="200" r="196" fill="none" stroke="rgb(154, 106, 53)" strokeWidth="1" opacity="0.38" />
                <circle cx="200" cy="200" r="142" fill="none" stroke="rgb(154, 106, 53)" strokeWidth="1" strokeDasharray="2 6" opacity="0.45" />
                <g style={{ transformOrigin: "200px 200px", animation: "seal-spin 90s linear infinite" }}>
                  <text style={{ fontFamily: "var(--font-sans), sans-serif", fontWeight: 500, fontSize: "13px", letterSpacing: "0.34em", fill: "rgb(124, 82, 38)" }} opacity="0.55">
                    <textPath href="#seal-path" textLength="1040">
                      ZOBAY LEGAL · PRACTICE MANAGEMENT · MATTER-CENTRIC WORKSPACE · ESTABLISHED 2024 ·
                    </textPath>
                  </text>
                </g>
              </svg>
            </motion.div>
          </div>

          {/* Contact Shadow at statue base: 194px × 16px at bottom 25px */}
          <div className="absolute bottom-[25px] -translate-x-1/2 w-[194px] h-[16px] rounded-[50%] z-15 bg-[radial-gradient(50%_50%,rgba(48,30,12,0.32)_0%,rgba(48,30,12,0.12)_55%,rgba(48,30,12,0)_100%)]" />

          {/* Statue: centered on anchor, 90% height on desktop, aspect ratio 0.5, touching bottom with 32px padding */}
          <div className="absolute bottom-0 -translate-x-1/2 h-[76%] sm:h-[84%] lg:h-[90%] aspect-[0.5] z-20 pb-8 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0, y: 70, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 1.6, ease: framerEase }}
              className="relative w-full h-full"
            >
              <img
                src="/images/landing/hero/statue.webp"
                alt="Statue of Justice silhouette"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.14)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Content Grid Overlay ── */}
      <div className="relative z-30 max-w-[1360px] mx-auto px-6 sm:px-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Left Headline & Product Positioning */}
        <div className="max-w-[620px] pt-4 md:pt-8">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: framerEase }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-medium tracking-wide mb-6 border border-stone-200"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#9a6a35]" />
            <span>Legal practice management / Zobay</span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-serif text-[48px] sm:text-[64px] lg:text-[76px] font-normal leading-[0.98] tracking-[-0.035em] text-[#1c130c]">
            <motion.span
              custom={1}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block"
            >
              The legal workspace
            </motion.span>
            <motion.span
              custom={2}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block text-[#9a6a35]"
            >
              built around your firm’s matters.
            </motion.span>
          </h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.45, duration: 1.2, ease: framerEase }}
            style={{ transformOrigin: "left" }}
            className="w-full max-w-[340px] h-px bg-stone-200 my-6"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 1, ease: framerEase }}
            className="font-sans text-[15.5px] sm:text-[17px] leading-relaxed text-[#1c130c]/80 max-w-[520px]"
          >
            Manage cases, clients, hearings, documents, eCourts updates, and collaboration in one connected workspace for Indian law firms.
          </motion.p>
        </div>

        {/* Bottom Area: Actions & Right Visual Proof Card */}
        <div className="pt-12 sm:pt-16 lg:pt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Action Buttons & Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: framerEase }}
            className="max-w-[480px] space-y-3"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-3.5 bg-[#1d140e] text-white pl-5 pr-3 py-3 rounded-[3px] text-[13.5px] font-medium hover:bg-black transition-all hover:-translate-y-0.5 shadow-sm group"
              >
                <span>Start free</span>
                <span className="w-6 h-6 bg-white text-[#1d140e] flex items-center justify-center text-xs rounded-[2px] transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>

              <Link
                href="/platform"
                className="inline-flex items-center px-5 py-3 rounded-[3px] text-[13.5px] font-medium text-[#1c130c] bg-white border border-stone-300 hover:border-[#1c130c] transition-all"
              >
                See the platform
              </Link>
            </div>
            <p className="text-xs text-[#1c130c]/60">
              Set up your firm in minutes. Invite your team when you’re ready.
            </p>
          </motion.div>

          {/* Bottom Right: Visual Proof Snippet Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85, duration: 1, ease: framerEase }}
            className="w-full max-w-[320px] self-start lg:self-end"
          >
            <div className="p-4 bg-white/95 backdrop-blur-md border border-stone-200 rounded-[4px] shadow-[0_4px_16px_rgba(0,0,0,0.06)] space-y-3 text-xs">
              <div className="flex items-center justify-between text-[#1c130c] font-semibold border-b border-stone-100 pb-2">
                <span>Today in the firm</span>
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              </div>
              <div className="space-y-1.5 text-stone-600">
                <div className="flex justify-between">
                  <span>06 hearings</span>
                  <span className="font-medium text-[#1c130c]">This week</span>
                </div>
                <div className="flex justify-between">
                  <span>03 deadlines</span>
                  <span className="font-medium text-amber-700">Critical</span>
                </div>
                <div className="flex justify-between">
                  <span>eCourts</span>
                  <span className="font-medium text-[#9a6a35]">Synced 4 min ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
