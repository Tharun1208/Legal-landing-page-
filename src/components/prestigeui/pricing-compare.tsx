"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

const COMPARISON_ROWS = [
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

type PricingCompareProps = {
  className?: string;
};

export function PricingCompare({ className }: PricingCompareProps) {
  return (
    <section className={className ?? "border-b border-[#1C130C]/10 bg-[#FAF9F7] py-20"}>
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="mx-auto mb-14 max-w-2xl space-y-4 text-center"
        >
          <h2 className="font-gambetta text-3xl font-normal text-[#1C130C] sm:text-4xl">
            Compare all features.
          </h2>
          <p className="text-sm text-[#1C130C]/70 sm:text-base">
            Detailed module breakdown across Starter, Professional, and Enterprise tiers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
          className="mx-auto max-w-5xl overflow-x-auto rounded-md border border-[#1C130C]/15 bg-white shadow-sm"
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1C130C]/10 bg-stone-50 font-semibold text-[#1C130C]">
                <th className="p-4">Feature & Capability</th>
                <th className="p-4 text-center">Starter</th>
                <th className="p-4 text-center text-[#9A6A35]">Professional</th>
                <th className="p-4 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.name} className="hover:bg-stone-50/50">
                  <td className="p-3.5 text-stone-700">
                    <span className="block font-medium text-[#1C130C]">{row.name}</span>
                    <span className="text-[10px] text-stone-500">{row.category}</span>
                  </td>
                  <td className="p-3.5 text-center text-stone-600">
                    {row.starter === "Included" ? (
                      <Check className="mx-auto size-4 text-[#9A6A35]" aria-label="Included" />
                    ) : (
                      row.starter
                    )}
                  </td>
                  <td className="bg-[#9A6A35]/5 p-3.5 text-center font-medium text-[#1C130C]">
                    {row.pro === "Included" ? (
                      <Check className="mx-auto size-4 text-[#9A6A35]" aria-label="Included" />
                    ) : (
                      row.pro
                    )}
                  </td>
                  <td className="p-3.5 text-center text-stone-600">
                    {row.ent === "Included" ? (
                      <Check className="mx-auto size-4 text-[#9A6A35]" aria-label="Included" />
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

export default PricingCompare;
