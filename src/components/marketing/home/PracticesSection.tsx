"use client";

import React from "react";
import { FeaturesGrid } from "@/components/prestigeui/features-grid";

export function PracticesSection() {
  return (
    <FeaturesGrid
      title="The tools your firm uses every day, connected in one workspace."
      subtitle="Stop switching between case lists, calendars, folders, messages, and spreadsheets. Zobay Legal keeps the work connected to the matter."
    />
  );
}

export function Example() {
  return <PracticesSection />;
}

export default PracticesSection;
