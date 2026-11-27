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
    summary: "How Indian law firms eliminate lost context across partner, associate, and clerk transitions.",
    image: "/images/landing/insights/insight_employment.webp",
  },
  {
    id: "card-2",
    tag: "eCourts",
    readTime: "5 min read",
    title: "What a live court update should tell your team.",
    summary: "The essential difference between manual cause-list checking and automated CNR event alerts.",
    image: "/images/platform/hearings-preview.jpg",
  },
  {
    id: "card-3",
    tag: "Client Portal",
    readTime: "4 min read",
    title: "Give clients visibility without giving them the whole system.",
    summary: "Maintaining attorney-client privilege while giving clients transparent hearing and filing updates.",
    image: "/images/landing/for-in-house-portal.jpg",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-stone-200 font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-80px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="max-w-[620px] space-y-3"
          >
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1c130c]">
              Practical ideas for running a better firm.
            </h2>
            <p className="text-sm sm:text-base text-[#1c130c]/70 leading-relaxed">
              Short reads on matters, client visibility, eCourts, and the work between hearings.
            </p>
          </motion.div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1c130c] hover:text-[#9a6a35] transition-colors self-start md:self-end pb-1 border-b border-[#1c130c] group"
          >
            <span>View all resources</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Resource / Insight Cards with Visual Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHT_CARDS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-60px" }}
              transition={{ delay: 0.1 * idx, duration: 0.75, ease: framerEase }}
              className="bg-[#FAF9F7] border border-stone-200/90 rounded-lg overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:border-stone-400 hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Featured Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 border-b border-stone-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="text-[11px] font-semibold text-[#9a6a35] uppercase tracking-wider">
                    {item.tag} · {item.readTime}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug text-[#1c130c] group-hover:text-[#9a6a35] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#1c130c]/70 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/80">
                  <Link
                    href="/resources"
                    className="text-xs font-semibold text-[#1c130c] group-hover:text-[#9a6a35] transition-colors inline-flex items-center gap-1.5"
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
