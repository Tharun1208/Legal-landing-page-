"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

const GUARANTEES = [
  "No other firm can ever see your cases.",
  "Your client files are not used to train AI.",
  "You choose who sees which case, and every view and download is recorded.",
  "Your data is stored in India and encrypted.",
];

const CERTIFICATIONS = [
  {
    id: "iso-27001",
    title: "ISO/IEC 27001",
    badge: "Information security",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    image: "/images/cert-iso27001.jpg",
    description:
      "An international standard for how we protect your data, from encryption to who is allowed in. Each firm is kept completely apart from every other firm.",
  },
  {
    id: "iso-42001",
    title: "ISO/IEC 42001",
    badge: "Responsible AI",
    badgeClass: "bg-[#F6F5F0] text-[#B48652] border-[#D8DDD9]",
    image: "/images/cert-iso42001.jpg",
    description:
      "An international standard for using AI responsibly. Clear rules on what AI may do with your files, and a record of what it did.",
  },
  {
    id: "soc-2",
    title: "SOC 2 Type II",
    badge: "Audited",
    badgeClass: "bg-[#E8EFF3] text-[#17324D] border-[#D8DDD9]",
    image: "/images/cert-soc2.jpg",
    description:
      "Independent auditors have checked our security, uptime and confidentiality over a period of time, not just on one day.",
  },
];

export function TrustSecuritySection() {
  return (
    <section
      id="security"
      className="relative overflow-hidden bg-[#F6F5F0] text-[#111820] py-20 sm:py-24 lg:py-28 border-b border-[#D8DDD9] font-sans"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative + Guarantees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: framerEase }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
              AI, with your data protected
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight leading-[1.12] text-[#111820]">
              Your data stays yours.{" "}
              <span className="text-[#657078]">Even when AI reads it.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl">
              Client files are the most private thing a law firm holds. Every firm gets its own private space, and AI works only on your files, only for you.
            </p>

            <ul className="space-y-3 pt-1">
              {GUARANTEES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#111820] font-medium"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#B48652] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Certification Cards */}
          <div className="lg:col-span-6 space-y-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: framerEase }}
                className="rounded-xl border border-[#D8DDD9] bg-white p-5 sm:p-6 flex items-start gap-4 sm:gap-5 shadow-xs hover:shadow-sm transition-shadow"
              >
                <div className="size-14 sm:size-16 rounded-full border border-[#D8DDD9] bg-white overflow-hidden shrink-0">
                  <Image
                    alt={cert.title}
                    src={cert.image}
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
