"use client";

import React from "react";
import { MarketingHeader } from "../layout/MarketingHeader";
import { MarketingFooter } from "../layout/MarketingFooter";
import { HeroSection } from "./HeroSection";
import { HomeFeatureProofSection } from "./HomeFeatureProofSection";
import { HomeMatterWorkspaceSection } from "./HomeMatterWorkspaceSection";
import { HomeHearingsEcourtsSection } from "./HomeHearingsEcourtsSection";
import { HomeDocumentsIntelligenceSection } from "./HomeDocumentsIntelligenceSection";
import { HomePortalsSection } from "./HomePortalsSection";
import { HomeWhySection } from "./HomeWhySection";
import { HomeSecuritySection } from "./HomeSecuritySection";
import { HomeResourcesSection } from "./HomeResourcesSection";
import { HomeFinalCTASection } from "./HomeFinalCTASection";

/**
 * Zobay Legal Homepage
 * Built strictly according to the designer's 12-section specification in Zobay Legal (1).md:
 * 1. Header
 * 2. Hero: what Zobay Legal does
 * 3. Feature proof: the work inside the application
 * 4. Matter workspace section
 * 5. Hearings, deadlines, and eCourts section
 * 6. Documents and legal intelligence section
 * 7. Firm Portal and Client Portal cards
 * 8. Why firms use Zobay Legal
 * 9. Security and permissions
 * 10. Blog/resource carousel
 * 11. Final CTA banner
 * 12. Footer
 */
export function MarketingHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans selection:bg-[#E8EFF3] selection:text-[#17324D]">
      {/* 1. Header */}
      <MarketingHeader />

      <main className="flex-1">
        {/* 2. Hero: what Zobay Legal does */}
        <HeroSection />

        {/* 3. Feature proof: the work inside the application */}
        <HomeFeatureProofSection />

        {/* 4. Matter workspace section (01 / Matter management) */}
        <HomeMatterWorkspaceSection />

        {/* 5. Hearings, deadlines, and eCourts section (02 / Court and time) */}
        <HomeHearingsEcourtsSection />

        {/* 6. Documents and legal intelligence section (03 / Documents and intelligence) */}
        <HomeDocumentsIntelligenceSection />

        {/* 7. Firm Portal and Client Portal cards (04 / Two portals) */}
        <HomePortalsSection />

        {/* 8. Why firms use Zobay Legal */}
        <HomeWhySection />

        {/* 9. Security and permissions (Built for professional control) */}
        <HomeSecuritySection />

        {/* 10. Blog/resource carousel (From the desk) */}
        <HomeResourcesSection />

        {/* 11. Final CTA banner (Get your firm into focus.) */}
        <HomeFinalCTASection />
      </main>

      {/* 12. Footer */}
      <MarketingFooter />
    </div>
  );
}
