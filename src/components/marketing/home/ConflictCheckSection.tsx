"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function ConflictCheckSection() {
  const { conflictCheck } = ELLERY_CONTENT;
  const framerEase = [0.22, 1, 0.36, 1] as const;

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    opposing: "",
    summary: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.opposing || isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage(null);
    setIsSubmitted(false);

    try {
      const res = await fetch("/api/marketing-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "conflict-check", ...formData }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.ok) {
        throw new Error(payload?.message || "Failed to submit conflict check. Please try again.");
      }
      setIsSubmitted(true);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        opposing: "",
        summary: "",
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to submit conflict check. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="conflict-check" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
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
            {conflictCheck.kicker}
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            {conflictCheck.title}
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            {conflictCheck.desc}
          </p>
        </motion.div>

        {/* 2-Column Grid: What Happens Next & Intake Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: What Happens Next Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: framerEase }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-gambetta text-[22px] font-medium text-[#1c130c]">
              What happens next
            </h3>

            <div className="space-y-6 border-l-2 border-slate-200 pl-6 ml-2 font-general">
              {conflictCheck.steps.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#ffffff] border-2 border-[#1c130c]" />
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9a6a35] mb-1">
                    {step.time}
                  </div>
                  <div className="font-gambetta text-[17px] font-medium text-[#1c130c] mb-1">
                    {step.title}
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#1c130c]/70">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Intake Form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 1.1, ease: framerEase }}
            className="lg:col-span-7 bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] p-6 sm:p-10 shadow-sm font-general"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Sarah Jenkins"
                    className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                  >
                    Your Company / Firm
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Jenkins Holdings LLC"
                    className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="sarah@jenkinsholdings.com"
                    className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(312) 555-0199"
                    className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="opposing"
                  className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                >
                  Opposing Party Name(s) *
                </label>
                <input
                  id="opposing"
                  name="opposing"
                  type="text"
                  required
                  value={formData.opposing}
                  onChange={handleChange}
                  placeholder="Name of individual or company on the other side"
                  className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50"
                />
              </div>

              <div>
                <label
                  htmlFor="summary"
                  className="block text-xs font-semibold text-[#1c130c]/75 uppercase tracking-wider mb-2"
                >
                  Brief Description (Non-Confidential) *
                </label>
                <textarea
                  id="summary"
                  name="summary"
                  rows={3}
                  required
                  value={formData.summary}
                  onChange={handleChange}
                  placeholder="One or two sentences about the transaction, dispute, or advisory requirement..."
                  className="w-full px-4 py-3 rounded-[3px] border border-slate-200 focus:border-[#1c130c] focus:outline-none text-[13.5px] text-[#1c130c] placeholder-[#1c130c]/35 bg-slate-50/50 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-3 bg-[#1d140e] text-white py-3.5 px-6 rounded-[3px] text-[14px] font-medium hover:bg-black transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Submitting..." : "Submit Conflict Check"}</span>
                <span className="w-5 h-5 bg-[#ffffff] text-[#1d140e] flex items-center justify-center text-xs rounded-[2px] transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </button>

              {errorMessage && (
                <div className="p-4 bg-red-50 border border-red-200/80 rounded-[3px] text-xs text-red-800 leading-relaxed text-center">
                  {errorMessage}
                </div>
              )}

              {isSubmitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-200/80 rounded-[3px] text-xs text-emerald-800 leading-relaxed text-center">
                  ✓ Conflict check submitted. Our intake partner will verify the parties and contact you within 2 business hours.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
