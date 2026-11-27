"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

const INSIGHT_CARDS = [
  {
    id: "card-1",
    tag: "Workflow",
    readTime: "4 min read",
    title: "Design the matter around the next action.",
    summary:
      "How Indian law firms eliminate lost context across partner, associate, and clerk transitions.",
    image: "/images/landing/insights/insight_employment.webp",
  },
  {
    id: "card-2",
    tag: "eCourts",
    readTime: "5 min read",
    title: "What a live court update should tell your team.",
    summary:
      "The essential difference between manual cause-list checking and automated CNR event alerts.",
    image: "/images/platform/hearings-preview.jpg",
  },
  {
    id: "card-3",
    tag: "Client experience",
    readTime: "4 min read",
    title: "Give clients visibility without giving them the whole system.",
    summary:
      "Maintaining attorney-client privilege while giving clients transparent hearing and filing updates.",
    image: "/images/landing/for-in-house-portal.jpg",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-80px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="max-w-[620px] space-y-3"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
              From the desk
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
              Practical guidance for the work between hearings.
            </h2>
            <p className="text-sm sm:text-base text-[#657078] leading-relaxed">
              Short reads about matters, eCourts, client communication, documents, and running a better firm.
            </p>
          </motion.div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111820] hover:text-[#B48652] transition-colors self-start md:self-end pb-1 border-b border-[#111820] group"
          >
            <span>View all resources</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Resource / Insight Cards with Standardized rounded-lg Radius */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {INSIGHT_CARDS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ delay: 0.1 * idx, duration: 0.75, ease: framerEase }}
              className="bg-white border border-[#D8DDD9] rounded-lg overflow-hidden shadow-sm hover:border-[#17324D] hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Featured Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 border-b border-[#D8DDD9]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-[#B48652] uppercase tracking-wider">
                    {item.tag} · {item.readTime}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug text-[#111820] group-hover:text-[#17324D] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#657078] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8DDD9]">
                  <Link
                    href="/resources"
                    className="text-xs font-semibold text-[#111820] group-hover:text-[#B48652] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Read article</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InsightsSection;
