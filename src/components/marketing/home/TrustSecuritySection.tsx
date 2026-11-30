"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const framerEase = [0.22, 1, 0.36, 1] as const;

const CERTIFICATIONS = [
  {
    id: "iso-27001",
    title: "ISO/IEC 27001",
    badge: "Certified ISMS",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    image: "/images/cert-iso27001.jpg",
    description:
      "Certified Information Security Management. Strict encryption, access boundaries, and zero cross-tenant leakage.",
  },
  {
    id: "iso-42001",
    title: "ISO/IEC 42001",
    badge: "AI Governance",
    badgeClass: "bg-[#F6F5F0] text-[#B48652] border-[#D8DDD9]",
    image: "/images/cert-iso42001.jpg",
    description:
      "The global benchmark for Artificial Intelligence Management. Responsible AI lifecycle, ethical guardrails, and auditability.",
  },
  {
    id: "soc-2",
    title: "SOC 2 Type II compliant",
    badge: "Audited & Verified",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    image: "/images/cert-soc2.jpg",
    description:
      "Audited operational security, system availability, and customer confidentiality under AICPA Trust Services Criteria.",
  },
];

export function TrustSecuritySection() {
  return (
    <section className="relative overflow-hidden bg-[#F6F5F0] text-[#111820] py-20 sm:py-24 lg:py-28 border-t border-[#D8DDD9]">
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: framerEase }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652] shadow-xs">
              <span className="size-1.5 rounded-full bg-[#B48652]" />
              <span>Trust and security</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight leading-[1.12] text-[#111820]">
              Your data stays in your business.{" "}
              <span className="text-[#657078]">Governed like infrastructure.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl">
              SOC 2 Type II audited, ISO 27001 certified, and ISO 42001 compliant. Zobay provides enterprise workspace isolation, encrypted infrastructure, and granular access controls so your case files, client records, and matter data never leave your secure perimeter.
            </p>
          </motion.div>

          {/* Right Column: 3 Certification Cards */}
          <div className="lg:col-span-6 space-y-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: framerEase }}
                className="rounded-xl border border-[#D8DDD9] bg-white p-5 sm:p-6 flex items-start gap-4 sm:gap-5 shadow-xs hover:shadow-sm transition-shadow"
              >
                <div className="size-14 sm:size-16 rounded-full border border-[#D8DDD9] bg-white overflow-hidden shrink-0">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-sm sm:text-base font-semibold text-[#111820]">
                      {cert.title}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${cert.badgeClass}`}
                    >
                      {cert.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#657078] leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustSecuritySection;
