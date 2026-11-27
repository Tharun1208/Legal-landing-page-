"use client";

import React from "react";
import { CtaSectionWithFloatingBookingIcons } from "@/components/wensity/blocks/cta-section-with-floating-booking-icons";

export function PreFooterCTA() {
  return (
    <CtaSectionWithFloatingBookingIcons
      badgeText="⚡ Instant Chamber Onboarding & Scheduling"
      title="Bring the next matter into focus."
      description="Set up your firm in minutes. Invite your team when you're ready. Everything around a matter stays connected, from the first client record to the final hearing order."
      primaryAction={{
        label: "Start free workspace",
        href: "/login?mode=signup",
      }}
      secondaryAction={{
        label: "See the platform",
        href: "/platform",
      }}
      trustFeatures={[
        "No credit card required",
        "Automated eCourts CNR sync",
        "Chamber setup takes 2 minutes",
      ]}
    />
  );
}

export function Example() {
  return <PreFooterCTA />;
}

export default PreFooterCTA;
