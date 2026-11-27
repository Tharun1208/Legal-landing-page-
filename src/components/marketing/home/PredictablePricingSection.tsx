"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function PredictablePricingSection() {
  const { pricing } = ELLERY_CONTENT;
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const framerEase = [0.22, 1, 0.36, 1] as const;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || isSubmitting) return;
    const selectedSlot = pricing.slots[selectedSlotIndex];
    setIsSubmitting(true);
    setErrorMessage(null);
    setIsSubmitted(false);

    try {
      const res = await fetch("/api/marketing-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "schedule-call",
          email,
          slotTime: selectedSlot?.time || "",
          partner: selectedSlot?.partner || "",
        }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.ok) {
        throw new Error(payload?.message || "Failed to request time slot. Please try again.");
      }
      setIsSubmitted(true);
      setEmail("");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to request time slot. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="schedule" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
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
            {pricing.kicker}
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            {pricing.title}
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            {pricing.desc}
          </p>
        </motion.div>

        {/* 2-Column Grid: Scheduler Card & Fixed Fees Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: First Call Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: framerEase }}
            className="lg:col-span-5 bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] p-6 sm:p-8 shadow-sm"
          >
            <div className="border-b border-slate-100 pb-5 mb-6">
              <h3 className="font-gambetta text-xl sm:text-2xl font-normal text-[#1c130c] mb-1.5">
                {pricing.schedulerTitle}
              </h3>
              <p className="font-general text-xs text-[#1c130c]/65">
                {pricing.schedulerSubtitle}
              </p>
            </div>

            <div className="mb-6 space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6a35]">
                Select Available Slot
              </div>

              {pricing.slots.map((slot, idx) => {
                const isActive = selectedSlotIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedSlotIndex(idx)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-[3px] border text-left transition-all ${
                      isActive
                        ? "border-[#1c130c] bg-slate-50 shadow-xs"
                        : "border-slate-200 hover:border-[#1c130c]/20 bg-[#ffffff]"
                    }`}
                  >
                    <span className="font-general text-[13.5px] font-medium text-[#1c130c]">
                      {slot.time}
                    </span>
                    <span className="font-general text-xs text-[#1c130c]/60">
                      {slot.partner}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your work email..."
                  required
                  className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/40 font-general bg-slate-50/50"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-3 bg-[#1d140e] text-white py-3 px-4 rounded-[3px] text-[13.5px] font-medium hover:bg-black transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Submitting..." : "Request this time"}</span>
                <span className="w-5 h-5 bg-[#ffffff] text-[#1d140e] flex items-center justify-center text-xs rounded-[2px] transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </button>

              {errorMessage && (
                <div className="p-3.5 bg-red-50 border border-red-200/80 rounded-[3px] text-xs text-red-800 leading-relaxed font-general">
                  {errorMessage}
                </div>
              )}

              {isSubmitted && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200/80 rounded-[3px] text-xs text-emerald-800 leading-relaxed font-general">
                  ✓ Your request has gone to the partner’s assistant, who will confirm the time by email.
                </div>
              )}
            </form>
          </motion.div>

          {/* Right: Schedule A Fixed Fees Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 1.1, ease: framerEase }}
            className="lg:col-span-7 bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] p-6 sm:p-8 shadow-sm"
          >
            <div className="border-b border-slate-100 pb-5 mb-5 flex items-baseline justify-between">
              <div>
                <h3 className="font-gambetta text-xl sm:text-2xl font-normal text-[#1c130c]">
                  Schedule A · Fixed Fees
                </h3>
                <p className="font-general text-xs text-[#1c130c]/55 mt-1">
                  Standard corporate &amp; advisory matters
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[#9a6a35] uppercase tracking-wider">
                Published Rates
              </span>
            </div>

            <div className="divide-y divide-slate-100 font-general">
              {pricing.fixedFees.map((row, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60 px-2 rounded transition-colors"
                >
                  <div className="text-[13.5px] text-[#1c130c]/85">
                    {row.service}
                  </div>
                  <div className="font-gambetta text-[16px] font-semibold text-[#1c130c] shrink-0">
                    {row.amount}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#1c130c]/50">
              <span>All fixed fee matters include an initial scoping memorandum.</span>
              <span></span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
