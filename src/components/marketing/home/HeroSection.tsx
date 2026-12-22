"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SilkRibbonWebGL } from "./SilkRibbonWebGL";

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
    <section className="relative overflow-hidden bg-[#FDFCFA] lg:h-[840px] flex flex-col justify-between pt-8 pb-24 sm:pb-28 lg:pb-10 border-b border-[#D8DDD9]">
      {/* ── Layer 1 (Completely Still): Pillar, Gold Ring & Wall on Right Half ── */}
      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
        aria-hidden="true"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.45) 54%, black 68%, black 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.45) 54%, black 68%, black 100%)",
        }}
      >
        <div
          className="relative w-full h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.5) 16%, black 32%, black 100%), radial-gradient(ellipse 14% 24% at 94% 90%, transparent 0%, transparent 65%, black 100%)",
            maskImage:
              "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.5) 16%, black 32%, black 100%), radial-gradient(ellipse 14% 24% at 94% 90%, transparent 0%, transparent 65%, black 100%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        >
          {/* Sharp Gold Ring & Base */}
          <Image
            src="/images/landing/hero/hero-pillar-bg.jpg"
            alt="Classical marble column and gold ring"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.08] origin-top-left brightness-[1.12] contrast-[0.94] saturate-[0.78]"
          />

          {/* Soft Depth-of-Field Blur Over the Marble Pillar Capital & Top-Right */}
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 17% 26% at 88% 12%, black 0%, black 55%, rgba(0,0,0,0.6) 78%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 17% 26% at 88% 12%, black 0%, black 55%, rgba(0,0,0,0.6) 78%, transparent 100%)",
            }}
          >
            <Image
              src="/images/landing/hero/hero-pillar-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center scale-[1.08] origin-top-left blur-[2px] brightness-[1.14] contrast-[0.9] saturate-[0.72]"
            />
          </div>

          {/* Subtle Blur Over the Fluted Pillar Shaft Lines */}
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 28%, black 38%, black 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, transparent 28%, black 38%, black 100%)",
            }}
          >
            <div
              className="relative w-full h-full"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, transparent 78%, black 82%, black 93%, transparent 98%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, transparent 78%, black 82%, black 93%, transparent 98%, transparent 100%)",
              }}
            >
              <Image
                src="/images/landing/hero/hero-pillar-bg.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center scale-[1.08] origin-top-left blur-[3px] brightness-[1.12] contrast-[0.94] saturate-[0.78]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Layer 2 (Realistic Cloth Waving): Transparent Silk Ribbon PNG ── */}
      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-10"
        aria-hidden="true"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.55) 54%, black 66%, black 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.55) 54%, black 66%, black 100%)",
        }}
      >
        <div
          className="absolute right-[-4%] top-[-3%] w-[880px] sm:w-[1120px] lg:w-[1440px] xl:w-[1560px] h-auto"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 96% 94%, transparent 0%, transparent 7%, black 14%)",
            maskImage:
              "radial-gradient(circle at 96% 94%, transparent 0%, transparent 7%, black 14%)",
          }}
        >
          <SilkRibbonWebGL
            src="/images/landing/hero/ribbon.png"
            className="w-full h-auto block scale-[1.03] brightness-[1.12] contrast-[0.94] saturate-[0.78]"
          />
        </div>
      </div>

      {/* ── Layer 3: Statue of Justice Anchor System (In Front of Curtain) ── */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
        {/* Anchor point at 50% on mobile, 72% on desktop */}
        <div className="absolute top-0 bottom-0 left-1/2 lg:left-[75%] xl:left-[72%] w-px">
          {/* Contact Shadow at statue base */}
          <div className="hidden lg:block absolute bottom-0 -translate-x-1/2 w-[194px] h-[16px] rounded-[50%] z-15 bg-[radial-gradient(50%_50%,rgba(48,30,12,0.32)_0%,rgba(48,30,12,0.12)_55%,rgba(48,30,12,0)_100%)]" />

          {/* Statue of Justice: centered on anchor, 90% height on desktop, aspect ratio 0.5 */}
          <div className="hidden lg:flex absolute bottom-0 -translate-x-1/2 h-[76%] sm:h-[84%] lg:h-[90%] aspect-[0.5] z-20 pb-0 items-end justify-center">
            <motion.div
              initial={{ y: 70, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: framerEase }}
              className="relative w-full h-full"
            >
              <Image
                src="/images/landing/hero/statue-indian-v3.png"
                alt="Statue of Justice silhouette"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-bottom brightness-[1.16] contrast-[0.88] saturate-[0.72] sepia-[0.15] opacity-100 drop-shadow-[0_16px_32px_rgba(140,115,82,0.12)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Layer 4: Content Grid Overlay ── */}
      <div className="relative z-30 max-w-[1360px] mx-auto px-6 sm:px-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Left Headline & Product Positioning (Designer Copy) */}
        <div className="max-w-[600px] lg:max-w-[500px] xl:max-w-[700px] 2xl:max-w-[740px] pt-10 sm:pt-14 md:pt-20 lg:pt-24 text-left">
          {/* Main Headline */}
          <h1 className="font-serif text-[30px] sm:text-[32px] md:text-[34px] lg:text-[36px] xl:text-[38px] 2xl:text-[42px] font-normal leading-[1.08] tracking-[-0.03em] text-[#111820]">
            <motion.span
              custom={1}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block xl:inline"
            >
              India’s best AI-powered{" "}
              <br className="hidden sm:inline xl:hidden" />
              Law firm management platform{" "}
            </motion.span>
            <motion.span
              custom={2}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block xl:inline text-[#17324D]"
            >
              for Indian law firms.
            </motion.span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 font-sans text-[15px] sm:text-[16.5px] leading-relaxed text-[#4E5961] max-w-[520px]">
          Zobay Legal brings cases, clients, hearings, deadlines, documents, eCourts updates, team tasks, and client communication into one connected workspace.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 max-w-[480px] text-left">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/auth/signup"
                className="inline-flex h-11 items-center gap-2 bg-[#17324D] text-white px-6 rounded-md text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm group cursor-pointer"
              >
                <span>Start free</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-11 items-center px-5 rounded-md text-sm font-medium text-[#111820] bg-white/90 border border-[#D8DDD9] hover:bg-[#E8EFF3] hover:border-[#111820] transition-all cursor-pointer"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}