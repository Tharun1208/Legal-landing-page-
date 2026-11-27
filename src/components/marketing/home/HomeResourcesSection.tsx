"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeResourcesSection() {
  const articles = [
    {
      category: "Workflow",
      title: "Design the matter around the next action.",
      desc: "Practical strategies for structuring Indian litigation files so every advocate knows what needs filing before court roll-call.",
      readTime: "4 min read",
    },
    {
      category: "eCourts",
      title: "What a live court update should tell your team.",
      desc: "Why automated cause list change detection and live bench updates save litigation teams hundreds of anxious phone calls.",
      readTime: "5 min read",
    },
    {
      category: "Client experience",
      title: "Give clients visibility without giving them the whole system.",
      desc: "How clean, privileged portals create client confidence while protecting internal advocate billing and workload deliberations.",
      readTime: "4 min read",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>From the desk</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-[1.12] text-[#111820] tracking-tight">
            Practical guidance for the work between hearings.
          </h2>

          <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Short reads about matters, eCourts, client communication, documents, and running a better firm.
          </p>
        </div>

        {/* 3 Suggested Cards Specified by Designer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-5xl mx-auto">
          {articles.map((art, idx) => (
            <motion.div
              key={art.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: framerEase }}
              className="rounded-lg border border-[#D8DDD9] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[#17324D] transition-all group"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#B48652]">
                    {art.category}
                  </span>
                  <span className="text-[#657078] text-[11px]">{art.readTime}</span>
                </div>

                <h3 className="font-serif text-xl font-normal text-[#111820] leading-snug group-hover:text-[#17324D] transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                  {art.desc}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-[#D8DDD9]/60">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17324D] hover:underline cursor-pointer"
                >
                  <span>Read guide</span>
                  <ArrowRight className="size-3 text-[#B48652] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Bottom Link */}
        <div className="pt-12 text-center">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#17324D] hover:text-[#10263B] cursor-pointer"
          >
            <span>View all resources</span>
            <span className="text-[#B48652]">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
