"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export const COMPARISON_ROWS = [
  { category: "Matter Management", name: "Cases & matters records", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Matter Management", name: "Hierarchical matter tags & priority", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Matter Management", name: "Restricted matter confidentiality", starter: "—", pro: "Included", ent: "Included" },
  { category: "Client Management", name: "Client profiles & linked matters", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Client Management", name: "Interaction timeline & notes", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Hearings & Deadlines", name: "Court calendar & limitation alerts", starter: "Included", pro: "Included", ent: "Included" },
  { category: "Hearings & Deadlines", name: "Assigned tasks & daily docket", starter: "Basic", pro: "Included", ent: "Included" },
  { category: "Documents", name: "Encrypted matter repositories", starter: "10 GB", pro: "100 GB", ent: "Unlimited" },
  { category: "OCR & Intelligence", name: "Scanned document OCR & search", starter: "—", pro: "Included", ent: "Included" },
  { category: "OCR & Intelligence", name: "Entity & clause risk extraction", starter: "—", pro: "Included", ent: "Included" },
  { category: "eCourts", name: "Live CNR synchronization", starter: "—", pro: "Included", ent: "Included" },
  { category: "eCourts", name: "Daily cause list change detection", starter: "—", pro: "Included", ent: "Included" },
  { category: "Client Portal", name: "Branded client self-service portal", starter: "Basic", pro: "Included", ent: "Included" },
  { category: "Permissions", name: "Role-based access & audit trail", starter: "Standard", pro: "Custom roles", ent: "Full RBAC & audit" },
  { category: "Support", name: "Assistance & onboarding", starter: "Standard email", pro: "Priority advocate", ent: "Dedicated manager" },
];

export type PricingCompareProps = {
  className?: string;
};

export function PricingCompare({ className }: PricingCompareProps) {
  return (
    <section className={cn("border-b border-[#D8DDD9] bg-[#F6F5F0] py-20 lg:py-24 font-sans", className)}>
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="mx-auto mb-12 sm:mb-14 max-w-2xl space-y-3 text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            Complete Feature Breakdown
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111820]">
            Compare all features.
          </h2>
          <p className="text-sm sm:text-base text-[#657078] leading-relaxed">
            Detailed module breakdown across Starter, Professional, and Enterprise tiers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
          className="mx-auto max-w-5xl overflow-x-auto rounded-lg border border-[#D8DDD9] bg-white shadow-sm"
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#D8DDD9] bg-[#F6F5F0] font-semibold text-[#111820]">
                <th className="p-4">Feature &amp; Capability</th>
                <th className="p-4 text-center">Starter</th>
                <th className="p-4 text-center text-[#B48652]">Professional</th>
                <th className="p-4 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8DDD9]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.name} className="hover:bg-[#F6F5F0]/60 transition-colors">
                  <td className="p-3.5">
                    <span className="block font-medium text-[#111820]">{row.name}</span>
                    <span className="text-[10px] text-[#657078]">{row.category}</span>
                  </td>
                  <td className="p-3.5 text-center text-[#657078]">
                    {row.starter === "Included" ? (
                      <Check className="mx-auto size-4 text-[#B48652]" aria-label="Included" />
                    ) : (
                      row.starter
                    )}
                  </td>
                  <td className="bg-[#B48652]/5 p-3.5 text-center font-medium text-[#111820]">
                    {row.pro === "Included" ? (
                      <Check className="mx-auto size-4 text-[#B48652]" aria-label="Included" />
                    ) : (
                      row.pro
                    )}
                  </td>
                  <td className="p-3.5 text-center text-[#657078]">
                    {row.ent === "Included" ? (
                      <Check className="mx-auto size-4 text-[#B48652]" aria-label="Included" />
                    ) : (
                      row.ent
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

export function Example() {
  return <PricingCompare />;
}

export default PricingCompare;
