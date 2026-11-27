"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function FaqSection() {
  const { faq } = ELLERY_CONTENT;
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]);
  const framerEase = [0.22, 1, 0.36, 1] as const;

  function toggleFaq(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: framerEase }}
          className="max-w-[620px] mb-12 sm:mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a6a35] font-general mb-2">
            Frequently Asked
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            Questions, answered.
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            Still unsure? Call (312) 555-0147 and a lawyer will talk it through.
          </p>
        </motion.div>

        {/* Accordion List */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.1, ease: framerEase }}
          className="max-w-4xl divide-y divide-slate-200 border-y border-slate-200"
        >
          {faq.items.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-gambetta text-[19px] sm:text-[22px] font-normal text-[#1c130c] group-hover:text-[#9a6a35] transition-colors">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: framerEase }}
                    className={`w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-sm font-light text-[#1c130c] shrink-0 ${
                      isOpen ? "bg-slate-50 border-[#1c130c]/20" : ""
                    }`}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: framerEase }}
                      className="overflow-hidden"
                    >
                      <p className="font-general text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#1c130c]/75 max-w-3xl pt-3.5">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
