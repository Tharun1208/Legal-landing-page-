"use client";

import React from "react";
import { MarketingHeader } from "../layout/MarketingHeader";
import { MarketingFooter } from "../layout/MarketingFooter";
import { PreFooterCTA } from "../layout/PreFooterCTA";
import { HeroSection } from "./HeroSection";
import { ContentRevealSection } from "./ContentRevealSection";
import { PracticesSection } from "./PracticesSection";
import { PlatformShowcaseSection } from "./PlatformShowcaseSection";
import { HomeSolutionsSection } from "./HomeSolutionsSection";
import { HomeGetStartedSection } from "./HomeGetStartedSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { InsightsSection } from "./InsightsSection";
import { TrustSection } from "./TrustSection";
import { FaqShown } from "@/components/prestigeui/faq-shown";

export function MarketingHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1c130c]">
      <MarketingHeader />
      <main className="flex-1">
        {/* 1. Hero Stage */}
        <HeroSection />

        {/* 1.5 Scroll Reveal Manifesto (LegalX Vision) */}
        <ContentRevealSection />

        {/* 2. One Workspace Overview */}
        <PracticesSection />

        {/* 3. One Platform for Legal Work (Firm Portal & Client Portal) */}
        <PlatformShowcaseSection />

        {/* 4. Solutions by Role (Managing Partners, Counsel, Associates, Clients) */}
        <HomeSolutionsSection />

        {/* 5. How to Get Started (Simple 4-Step Onboarding) */}
        <HomeGetStartedSection />

        {/* 6. Client & Firm Feedback */}
        <TestimonialsSection />

        {/* 7. Built for trust (Security & Access Control) - "Control is part of the product." */}
        <TrustSection />

        {/* 8. From the desk (Resources / Blog) - "Practical ideas for running a better firm." */}
        <InsightsSection />

        {/* 9. Questions, Answered (FAQ) */}
        <FaqShown />

        {/* 10. Pre-footer CTA */}
        <PreFooterCTA />
      </main>
      <MarketingFooter />
    </div>
  );
}
