"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";
import { Container } from "@/components/marketing/common/Container";
import { PrestigeBannerBackdrop } from "@/components/marketing/common/PrestigeBannerBackdrop";
import { LegalXFeaturesShowcase } from "@/components/marketing/features/LegalXFeaturesShowcase";

const framerEase = [0.22, 1, 0.36, 1] as const;

export default function PlatformPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">

      <main className="flex-1">
        {/* 1. Platform Hero */}
        <section className="relative overflow-hidden py-18 sm:py-24 lg:py-28 border-b border-[#D8DDD9]">
          {/* Animated Editorial Backdrop (pass mode="photo" to revert to /images/hero/hero_laptop_scale_bg.jpg) */}
          <PrestigeBannerBackdrop
            mode="photo"
            variant="spotlight-beams"
            photoSrc="/images/hero/hero_laptop_scale_bg.jpg"
            photoAlt="Legal workspace background with scales of justice and laptop"
            photoClassName="object-[center_35%]"
            scrimClassName="bg-[#0F1E2E]/60"
          />

          <Container className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: framerEase }}
              className="max-w-3xl mx-auto space-y-4 text-center"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A76B]">
                Features / Everything in one workspace
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-white drop-shadow-sm">
                Everything your chamber needs, in one place.
              </h1>
              <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed drop-shadow-xs">
                Cases, hearings, scanned papers, live court updates, your team and your clients. One app, with AI doing the heavy reading.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* 2. LegalX Interactive Features Showcase (All 6 Features Displayed One by One) */}
        <LegalXFeaturesShowcase />
      </main>

    </div>
  );
}
