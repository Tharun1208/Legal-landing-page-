"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function ResultsSection() {
  const { results } = ELLERY_CONTENT;
  const [filter, setFilter] = useState<"all" | "disputes" | "transactions" | "investigations">("all");
  const framerEase = [0.22, 1, 0.36, 1] as const;

  const filteredItems = results.outcomes.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <section id="results" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: framerEase }}
          className="max-w-[620px] mb-8"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a6a35] font-general mb-2">
            {results.kicker}
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            {results.title}
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            {results.desc}
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-slate-200 pb-3 font-general">
          {(
            [
              { id: "all", label: "All Matters" },
              { id: "disputes", label: "Disputes" },
              { id: "transactions", label: "Transactions" },
              { id: "investigations", label: "Investigations" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-[3px] text-[13px] font-medium transition-all ${
                filter === tab.id
                  ? "bg-[#1c130c] text-white shadow-xs"
                  : "bg-slate-50 text-[#1c130c]/70 hover:bg-slate-100 hover:text-[#1c130c]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Results Cards Grid with Animated Presence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: framerEase }}
                className="bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#1c130c]/20 transition-all"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#9a6a35] uppercase tracking-wider mb-2 font-general">
                    {item.tag}
                  </div>
                  <h3 className="font-gambetta text-[22px] sm:text-[24px] font-normal text-[#1c130c] mb-3 leading-snug">
                    {item.heading}
                  </h3>
                  <p className="font-general text-[14px] leading-relaxed text-[#1c130c]/75 mb-6">
                    {item.body}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-[#1c130c]/55 font-general">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>{item.forumTag}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
