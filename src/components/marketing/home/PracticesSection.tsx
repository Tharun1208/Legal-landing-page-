"use client";

import React from "react";
import { FeaturesGrid } from "@/components/prestigeui/features-grid";

export function Example() {
  return <FeaturesGrid />;
}

export function PracticesSection() {
  return (
    <FeaturesGrid
      title="Less switching. More legal work."
      subtitle="Everything around a matter stays connected, from the first client record to the next hearing."
    />
  );
}

export default PracticesSection;
