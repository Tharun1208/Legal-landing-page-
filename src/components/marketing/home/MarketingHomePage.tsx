"use client";

import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "./HeroSection";
import { ContentRevealSection } from "./ContentRevealSection";

const PracticesSection = dynamic(() => import("./PracticesSection").then((m) => m.PracticesSection));
const PlatformShowcaseSection = dynamic(() => import("./PlatformShowcaseSection").then((m) => m.PlatformShowcaseSection));
const HomeSolutionsSection = dynamic(() => import("./HomeSolutionsSection").then((m) => m.HomeSolutionsSection));
const PricingCardsSection = dynamic(() => import("../pricing/PricingCardsSection").then((m) => m.PricingCardsSection));
const HomeGetStartedSection = dynamic(() => import("./HomeGetStartedSection").then((m) => m.HomeGetStartedSection));
const TestimonialsSection = dynamic(() => import("./TestimonialsSection").then((m) => m.TestimonialsSection));
const InsightsSection = dynamic(() => import("./InsightsSection").then((m) => m.InsightsSection));
const TrustSecuritySection = dynamic(() => import("./TrustSecuritySection").then((m) => m.TrustSecuritySection));
const FaqShown = dynamic(() => import("@/components/prestigeui/faq-shown").then((m) => m.FaqShown));
const PreFooterCTA = dynamic(() => import("../layout/PreFooterCTA").then((m) => m.PreFooterCTA));

export function MarketingHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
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
    </div>
  );
}
