"use client";

import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "./HeroSection";
import { ContentRevealSection } from "./ContentRevealSection";

const HomeFeatureProofSection = dynamic(() => import("./HomeFeatureProofSection").then((m) => m.HomeFeatureProofSection));
const PlatformShowcaseSection = dynamic(() => import("./PlatformShowcaseSection").then((m) => m.PlatformShowcaseSection));
const HomeSolutionsSection = dynamic(() => import("./HomeSolutionsSection").then((m) => m.HomeSolutionsSection));
const PricingCardsSection = dynamic(() => import("../pricing/PricingCardsSection").then((m) => m.PricingCardsSection));
const HomeGetStartedSection = dynamic(() => import("./HomeGetStartedSection").then((m) => m.HomeGetStartedSection));
const TestimonialsSection = dynamic(() => import("./TestimonialsSection").then((m) => m.TestimonialsSection));
const TrustSecuritySection = dynamic(() => import("./TrustSecuritySection").then((m) => m.TrustSecuritySection));
const PreFooterCTA = dynamic(() => import("../layout/PreFooterCTA").then((m) => m.PreFooterCTA));

export function MarketingHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      <main className="flex-1">
        {/* 1. Hero Stage: Iconic Statue of Justice, Rotating Brass Seal & Designer Proof Card */}
        <HeroSection />

        {/* 1.5 Scroll Reveal Manifesto (Direct Designer Core Copy) */}
        <ContentRevealSection />

        {/* 2. What You Get: Core Features Showcase */}
        <HomeFeatureProofSection />

        {/* 3. AI that does the chasing */}
        <PlatformShowcaseSection />

        {/* 3.5 AI, with your data protected */}
        <TrustSecuritySection />

        {/* 4. Who it is made for */}
        <HomeSolutionsSection />

        {/* 4.5 In their words */}
        <TestimonialsSection />

        {/* 4.5 Transparent Pricing Cards (Immediately after 'Built for the way your firm works') */}
        <PricingCardsSection />

        {/* 5. How to Get Started: 4-Step Interactive Onboarding Rail */}
        <HomeGetStartedSection />

        {/* 6. Final CTA Banner: Start with your first case */}
        <PreFooterCTA />
      </main>
    </div>
  );
}
