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
import { PricingCardsSection } from "../pricing/PricingCardsSection";
import { HomeGetStartedSection } from "./HomeGetStartedSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { InsightsSection } from "./InsightsSection";
import { TrustSecuritySection } from "./TrustSecuritySection";
import { FaqShown } from "@/components/prestigeui/faq-shown";

export function MarketingHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      {/* Header */}
      <MarketingHeader />

      <main className="flex-1">
        {/* 1. Hero Stage: Iconic Statue of Justice, Rotating Brass Seal & Designer Proof Card */}
        <HeroSection />

        {/* 1.5 Scroll Reveal Manifesto (Direct Designer Core Copy) */}
        <ContentRevealSection />

        {/* 2. One Workspace Overview: Prestige FeaturesGrid */}
        <PracticesSection />

        {/* 3. One Platform for Legal Work: Firm Portal & Client Portal Showcase */}
        <PlatformShowcaseSection />

        {/* 4. Solutions by Role: Managing Partners, Advocates, Associates, Clients */}
        <HomeSolutionsSection />

        {/* 4.5 Transparent Pricing Cards (Immediately after 'Built for the way your firm works') */}
        <PricingCardsSection />

        {/* 5. How to Get Started: 4-Step Interactive Onboarding Rail */}
        <HomeGetStartedSection />

        {/* 6. Client & Firm Feedback */}
        <TestimonialsSection />

        
        {/* 8. From the Desk: Practical Guidance Resources & Blog */}
        <InsightsSection />

        {/* 8.5 Trust & Security */}
        <TrustSecuritySection />

        {/* 9. Questions, Answered: FAQ Accordion */}
        <FaqShown />

        {/* 10. Final CTA Banner: Get your firm into focus */}
        <PreFooterCTA />
      </main>

      {/* Footer */}
      <MarketingFooter />
    </div>
  );
}
